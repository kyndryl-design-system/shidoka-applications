#!/usr/bin/env bash
# Remediates GitHub issue → Azure DevOps work item sync gaps the upstream
# action does not cover reliably (create classification paths + close/reopen).
#
# Usage: remediate | reconcile-parents
#
# Env:
#   ADO_TOKEN, ADO_ORG, ADO_PROJECT
#   ISSUE_NUMBER, REPO_NAME, ISSUE_ACTION
#   ISSUE_CLOSER (closed), ASSIGNEE_LOGIN + ASSIGNEE_MAP (assigned)
#   AREA_PATH, ITERATION_PATH  (applied only on opened — later edits leave Iteration alone
#                               so a developer can move it to the release path)
#   reconcile-parents: REPO_NAME, ITERATION_PATH (landing path), PARENT_TITLE_PREFIX (optional)
#   WORK_ITEM_ID               (optional; looked up by title/tags when empty)
set -euo pipefail

ORG="${ADO_ORG:-Kyndryl}"
PROJECT="${ADO_PROJECT:-Shidoka - Bridge Design System}"
API_VERSION="${ADO_API_VERSION:-7.1}"
# Title prefix of the release story; the work item's iteration leaf is appended.
PARENT_TITLE_PREFIX="${PARENT_TITLE_PREFIX:-UI: Fixes for }"

require_token() {
  if [[ -z "${ADO_TOKEN:-}" ]]; then
    echo "ADO_TOKEN is required" >&2
    exit 1
  fi
}

project_enc() {
  python3 -c "import urllib.parse,sys; print(urllib.parse.quote(sys.argv[1], safe=''))" "$PROJECT"
}

auth_header() {
  printf 'Authorization: Basic %s' "$(printf ':%s' "$ADO_TOKEN" | base64 | tr -d '\n')"
}

# PATCH a work item. Prints response body on success. On failure prints HTTP
# status + body to stderr and returns 1. bypass=true|false.
ado_patch() {
  local id="$1"
  local body="$2"
  local bypass="$3"
  local proj url tmp http
  proj="$(project_enc)"
  url="https://dev.azure.com/${ORG}/${proj}/_apis/wit/workitems/${id}?bypassRules=${bypass}&api-version=${API_VERSION}"
  tmp="$(mktemp)"
  http="$(curl -sS -w '%{http_code}' -o "$tmp" -X PATCH \
    -H "$(auth_header)" \
    -H "Content-Type: application/json-patch+json" \
    -H "Accept: application/json" \
    -d "$body" \
    "$url" || true)"
  local resp
  resp="$(cat "$tmp")"
  rm -f "$tmp"
  if [[ "$http" != 2* ]]; then
    echo "ADO PATCH HTTP ${http} bypassRules=${bypass} id=${id}: ${resp}" >&2
    return 1
  fi
  printf '%s' "$resp"
  return 0
}

find_work_item_id() {
  local issue_number="$1"
  local repo_name="$2"
  local proj
  proj="$(project_enc)"
  local wiql
  wiql="$(python3 - "$issue_number" "$repo_name" <<'PY'
import json, sys
issue, repo = sys.argv[1], sys.argv[2]
query = (
    "SELECT [System.Id] FROM workitems WHERE "
    "[System.TeamProject] = @project AND "
    f"[System.Title] CONTAINS '(GitHub Issue #{issue})' AND "
    "[System.Tags] CONTAINS 'GitHub Issue' AND "
    f"[System.Tags] CONTAINS '{repo}'"
)
print(json.dumps({"query": query}))
PY
)"
  local result
  result="$(curl -sS -f -X POST \
    -H "$(auth_header)" \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d "$wiql" \
    "https://dev.azure.com/${ORG}/${proj}/_apis/wit/wiql?api-version=${API_VERSION}")"

  python3 -c 'import json,sys; d=json.load(sys.stdin); w=d.get("workItems") or []; print(w[0]["id"] if w else "")' <<<"$result"
}

lookup_with_retry() {
  local issue_number="$1"
  local repo_name="$2"
  local id=""
  local attempt
  for attempt in 1 2 3 4 5; do
    id="$(find_work_item_id "$issue_number" "$repo_name" || true)"
    if [[ -n "$id" ]]; then
      echo "$id"
      return 0
    fi
    echo "Work item lookup miss (attempt ${attempt}/5); retrying..." >&2
    sleep 2
  done
  echo ""
}

# Try a patch with bypass first (covers required Closed fields), then without
# (covers TF401322 when the bot cannot bypass). Stops on first 2xx.
patch_with_fallback() {
  local id="$1"
  local body="$2"
  if ado_patch "$id" "$body" true >/dev/null; then
    echo "Updated work item ${id} (bypassRules=true)."
    return 0
  fi
  echo "Bypass PATCH failed; retrying without bypassRules..." >&2
  if ado_patch "$id" "$body" false >/dev/null; then
    echo "Updated work item ${id} (bypassRules=false)."
    return 0
  fi
  return 1
}

# Best-effort: never fails the job over an assignee. GitHub logins are not ADO identities, so use
# ASSIGNEE_MAP (JSON login -> ADO email/display name) as an override, else derive the email from
# the EMU login convention: first-last-kyndryl -> first.last@kyndryl.com.
set_assignee() {
  local work_item_id="$1" login="$2" ado_identity patch
  [[ -n "$login" ]] || return 0
  ado_identity="$(python3 - "$login" <<'PY'
import json, os, re, sys
login = sys.argv[1].lower()
try:
    m = json.loads(os.environ.get("ASSIGNEE_MAP") or "{}")
except ValueError:
    m = {}
m = {k.lower(): v for k, v in m.items()}
if login in m:
    print(m[login])
else:
    g = re.fullmatch(r"([a-z0-9]+(?:-[a-z0-9]+)*)-kyndryl", login)
    print(g.group(1).replace("-", ".") + "@kyndryl.com" if g else "")
PY
)"
  if [[ -z "$ado_identity" ]]; then
    echo "::warning::Cannot derive an ADO identity for GitHub user '${login}'; Assignee not synced. Add it to the ADO_ASSIGNEE_MAP repository variable."
    return 1
  fi
  patch="$(python3 - "$ado_identity" <<'PY'
import json, sys
print(json.dumps([{"op": "add", "path": "/fields/System.AssignedTo", "value": sys.argv[1]}]))
PY
)"
  if patch_with_fallback "$work_item_id" "$patch"; then
    echo "Work item ${work_item_id} assigned to ${ado_identity}."
  else
    echo "::warning::Could not set Assignee '${ado_identity}' on work item ${work_item_id}."
    return 1
  fi
}

# Parents synced work items under the release story matching their Iteration. A developer moving
# an item from the landing iteration to a release iteration ("...\R 2.20 Wasabi") is an ADO-side
# edit GitHub cannot report, so this runs on a schedule. The story is the one titled
# "<PARENT_TITLE_PREFIX><iteration leaf>", e.g. "UI: Fixes for R 2.20 Wasabi". Items that already
# have a parent are left alone unless that parent is another "UI: Fixes for R..." story (a move
# between releases), which is replaced. Best-effort per item; never fails the job over one item.
reconcile_parents() {
  require_token
  local repo_name="${REPO_NAME:?}" landing="${ITERATION_PATH:?}" pairs line wid parent patch
  pairs="$(python3 - "$ORG" "$PROJECT" "$API_VERSION" "$repo_name" "$landing" "$PARENT_TITLE_PREFIX" <<'PY'
import base64, json, os, re, sys, urllib.error, urllib.parse, urllib.request

org, project, api, repo, landing, prefix = sys.argv[1:7]
base = f"https://dev.azure.com/{org}/{urllib.parse.quote(project, safe='')}/_apis"
auth = "Basic " + base64.b64encode((":" + os.environ["ADO_TOKEN"]).encode()).decode()


def call(url, body=None):
    req = urllib.request.Request(url, data=json.dumps(body).encode() if body else None,
                                 headers={"Authorization": auth, "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        sys.exit(f"ADO HTTP {e.code} for {url.split('?')[0]}: {e.read().decode()[:500]}")


def wiql(query):
    return [w["id"] for w in call(f"{base}/wit/wiql?$top=200&api-version={api}", {"query": query}).get("workItems") or []]


def esc(v):
    return v.replace("'", "''")


def fetch(ids, fields="", expand=""):
    out = []
    for i in range(0, len(ids), 100):
        chunk = ",".join(map(str, ids[i:i + 100]))
        extra = (f"&fields={fields}" if fields else "") + (f"&$expand={expand}" if expand else "")
        out += call(f"{base}/wit/workitems?ids={chunk}{extra}&api-version={api}").get("value") or []
    return out


issues = wiql("SELECT [System.Id] FROM workitems WHERE [System.TeamProject] = @project AND "
              "[System.Tags] CONTAINS 'GitHub Issue' AND "
              f"[System.Tags] CONTAINS '{esc(repo)}' AND [System.State] <> 'Closed'")
cands = {}
for w in fetch(issues, expand="relations"):
    # Removed state and landing path are checked here, not in WIQL: WIQL returns 400 when a state
    # value or iteration node does not exist in the project.
    if w["fields"].get("System.State") in ("Closed", "Removed") or w["fields"].get("System.IterationPath") == landing:
        continue
    leaf = w["fields"].get("System.IterationPath", "").split("\\")[-1]
    if not re.match(r"R \d", leaf):
        continue
    rels = w.get("relations") or []
    parent_idx = next((i for i, r in enumerate(rels) if r.get("rel") == "System.LinkTypes.Hierarchy-Reverse"), None)
    old_parent = int(rels[parent_idx]["url"].rsplit("/", 1)[-1]) if parent_idx is not None else None
    cands[w["id"]] = (leaf, parent_idx, old_parent)
if not cands:
    sys.exit(0)

story_ids = wiql("SELECT [System.Id] FROM workitems WHERE [System.TeamProject] = @project AND "
                 "[System.Title] CONTAINS 'Fixes for'")
stories = {r["fields"].get("System.Title", ""): r["id"] for r in fetch(story_ids, fields="System.Title")}
titles = {i: t for t, i in stories.items()}
old_ids = sorted({c[2] for c in cands.values() if c[2] and c[2] not in titles})
titles.update({r["id"]: r["fields"].get("System.Title", "") for r in fetch(old_ids, fields="System.Title")})

for wid, (leaf, parent_idx, old_parent) in cands.items():
    target = stories.get(prefix + leaf)
    if parent_idx is not None:
        # Only replace a parent this sync could have made; any other parent was a deliberate choice.
        if not titles.get(old_parent, "").startswith(prefix) or old_parent == target:
            continue
    if target:
        print(wid, target, "" if parent_idx is None else parent_idx)
    else:
        print(f"::warning::No story titled '{prefix}{leaf}' for work item {wid}; parent not linked.", file=sys.stderr)
PY
)" || { echo "::warning::Parent reconciliation failed to query ADO."; return 0; }
  [[ -n "$pairs" ]] || { echo "No work items need a parent link."; return 0; }
  while read -r wid parent idx; do
    patch="$(python3 - "$ORG" "$parent" "${idx:-}" <<'PY'
import json, sys
org, parent, idx = sys.argv[1:4]
ops = []
if idx:
    ops.append({"op": "remove", "path": f"/relations/{idx}"})
ops.append({"op": "add", "path": "/relations/-", "value": {
    "rel": "System.LinkTypes.Hierarchy-Reverse",
    "url": f"https://dev.azure.com/{org}/_apis/wit/workItems/{parent}"}})
print(json.dumps(ops))
PY
)"
    if patch_with_fallback "$wid" "$patch"; then
      echo "Linked work item ${wid} under story ${parent}${idx:+ (replaced previous release story)}."
    else
      echo "::warning::Could not link work item ${wid} under story ${parent}."
    fi
  done <<<"$pairs"
}

remediate() {
  require_token
  local issue_number="${ISSUE_NUMBER:?}"
  local repo_name="${REPO_NAME:?}"
  local action="${ISSUE_ACTION:-}"
  local area_path="${AREA_PATH:?}"
  local iteration_path="${ITERATION_PATH:?}"
  local work_item_id="${WORK_ITEM_ID:-}"
  local closer="${ISSUE_CLOSER:-unknown}"

  case "$action" in
    opened|closed|reopened|assigned) ;;
    *)
      echo "No remediation for action '${action}'."
      return 0
      ;;
  esac

  if [[ -z "$work_item_id" ]]; then
    echo "No work item id from sync action; looking up by GitHub issue #${issue_number}..."
    work_item_id="$(lookup_with_retry "$issue_number" "$repo_name")"
  fi

  if [[ -z "$work_item_id" ]]; then
    echo "Unable to find ADO work item for GitHub issue #${issue_number}" >&2
    exit 1
  fi

  echo "Remediating work item ${work_item_id} (action=${action})"

  local patch
  case "$action" in
    assigned)
      # Best-effort: never fail the job over an assignee. Needs ASSIGNEE_MAP (JSON login -> ADO
      # email/display name) because GitHub logins are not resolvable ADO identities.
      set_assignee "$work_item_id" "${ASSIGNEE_LOGIN:-}" || true
      return 0
      ;;
    opened)
      # Only on create: land under GitHub Issues. Do not re-apply on later events —
      # developers move Iteration to the monthly release path after triage.
      echo "  area: ${area_path}"
      echo "  iteration: ${iteration_path}"
      patch="$(python3 - "$area_path" <<'PY'
import json, sys
print(json.dumps([{"op": "add", "path": "/fields/System.AreaPath", "value": sys.argv[1]}]))
PY
)"
      patch_with_fallback "$work_item_id" "$patch"
      # Iteration is best-effort: the node must exist under Project Settings > Iterations.
      patch="$(python3 - "$iteration_path" <<'PY'
import json, sys
print(json.dumps([{"op": "add", "path": "/fields/System.IterationPath", "value": sys.argv[1]}]))
PY
)"
      if patch_with_fallback "$work_item_id" "$patch"; then
        echo "Set landing area/iteration paths."
      else
        echo "::warning::Could not set IterationPath '${iteration_path}'. Create that node under Iterations in ADO project settings."
      fi
      ;;
    closed)
      # Process requires Resolution, Resolved Comments, Cause Code and Close Code on Closed
      # (the bot cannot bypass rules).
      # 1) State + Resolution with bypass, then without.
      # 2) State-only with bypass, then without (if Resolution refname is wrong).
      echo "Closing work item ${work_item_id}..."
      patch="$(python3 - "$closer" <<'PY'
import json, sys
note = "Closed via GitHub issue sync by " + sys.argv[1] + "."
print(json.dumps([
    {"op": "add", "path": "/fields/System.State", "value": "Closed"},
    {"op": "add", "path": "/fields/Microsoft.VSTS.Common.Resolution", "value": "Fixed"},
    {"op": "add", "path": "/fields/Custom.ResolvedComments", "value": note},
    {"op": "add", "path": "/fields/Custom.CauseCode", "value": "Component issue"},
    {"op": "add", "path": "/fields/Custom.CloseCode", "value": "Solved (Permanently)"},
    {"op": "add", "path": "/fields/System.History", "value": note},
]))
PY
)"
      if patch_with_fallback "$work_item_id" "$patch"; then
        echo "Work item ${work_item_id} set to Closed."
      else
        echo "Close with Resolution failed; retrying State-only..." >&2
        patch="$(python3 - "$closer" <<'PY'
import json, sys
print(json.dumps([
    {"op": "add", "path": "/fields/System.State", "value": "Closed"},
    {"op": "add", "path": "/fields/System.History", "value": "Closed via GitHub issue sync by " + sys.argv[1] + "."},
]))
PY
)"
        if ! patch_with_fallback "$work_item_id" "$patch"; then
          echo "Failed to close work item ${work_item_id}." >&2
          echo "If logs show TF401322, grant FID_shidoka-bot 'Bypass rules on work item updates'." >&2
          echo "If logs show TF401320, the process still requires fields this script does not set." >&2
          exit 1
        fi
        echo "Work item ${work_item_id} set to Closed (state only)."
      fi
      # Closing can reset Assigned To under process rules, so re-apply it: the issue's current
      # assignee if mapped, otherwise the person who closed it.
      set_assignee "$work_item_id" "${ASSIGNEE_LOGIN:-$closer}" ||
        { [[ "${ASSIGNEE_LOGIN:-$closer}" == "$closer" ]] || set_assignee "$work_item_id" "$closer" || true; }
      ;;
    reopened)
      echo "Reopening work item ${work_item_id}..."
      patch='[{"op":"add","path":"/fields/System.State","value":"Active"},{"op":"add","path":"/fields/System.History","value":"Reopened via GitHub issue sync."}]'
      if ! patch_with_fallback "$work_item_id" "$patch"; then
        echo "Failed to reopen work item ${work_item_id}." >&2
        exit 1
      fi
      echo "Work item ${work_item_id} set to Active."
      ;;
  esac

  if [[ -n "${GITHUB_OUTPUT:-}" ]]; then
    echo "work_item_id=${work_item_id}" >>"$GITHUB_OUTPUT"
  fi
}

main() {
  local cmd="${1:-}"
  case "$cmd" in
    remediate) remediate ;;
    reconcile-parents) reconcile_parents ;;
    *)
      echo "Usage: $0 remediate|reconcile-parents" >&2
      exit 2
      ;;
  esac
}

main "$@"
