import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

/** Pinned Studio agent output (wave build); not yet in published @kyndryl-design-system/shidoka-studio. */
const PINNED_STUDIO_AGENT_DIR = path.resolve(
  '/Users/will.barbee/Developer/.worktrees/kds-shidoka-studio-wave1/agent'
);

const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..'
);
const destDir = path.join(repoRoot, 'dist', 'agent');

if (!fs.existsSync(PINNED_STUDIO_AGENT_DIR)) {
  console.error(
    `copy-shidoka-agent-bundle: missing pin at ${PINNED_STUDIO_AGENT_DIR}`
  );
  process.exit(1);
}

fs.rmSync(destDir, { recursive: true, force: true });
fs.cpSync(PINNED_STUDIO_AGENT_DIR, destDir, { recursive: true });

console.log(
  `copy-shidoka-agent-bundle: ${PINNED_STUDIO_AGENT_DIR} -> ${destDir}`
);
