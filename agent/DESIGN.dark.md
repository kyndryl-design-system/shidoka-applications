---
name: Shidoka (Dark)
version: alpha
description: 'Kyndryl Shidoka Design System - portable, standalone dark-theme brand snapshot (DESIGN.dark.md). The dark-theme projection of the same brand color, typography, spacing, shape, elevation, and core component primitives as DESIGN.md. Not a replacement for the Shidoka Studio MCP payloads, which remain the authority for page composition and kyn-* component contracts.'
colors:
  primary: '#29707a'
  primary-hover: '#215763'
  primary-pressed: '#193d4b'
  on-primary: '#ffffff'
  secondary: '#193d4b'
  destructive: '#891000'
  page: '#1d2125'
  surface: '#2c3236'
  surface-subtle: '#15191d'
  border: '#41484d'
  focus: '#3797a4'
  text: '#f9f9f9'
  text-secondary: '#dcdad8'
  text-tertiary: '#3fadbd'
  link: '#8ecfd9'
  link-hover: '#2f808c'
  icon-destructive: '#ff6b57'
typography:
  display:
    fontFamily: 'TWK Everett, Helvetica, Arial, sans-serif'
    fontSize: 3.5rem
    fontWeight: 700
    lineHeight: 4rem
    letterSpacing: '-0.16px'
  h1:
    fontFamily: 'TWK Everett, Helvetica, Arial, sans-serif'
    fontSize: 3rem
    fontWeight: 700
    lineHeight: 3.5rem
    letterSpacing: '-0.16px'
  h2:
    fontFamily: 'TWK Everett, Helvetica, Arial, sans-serif'
    fontSize: 2.25rem
    fontWeight: 700
    lineHeight: 2.75rem
  h3:
    fontFamily: 'TWK Everett, Helvetica, Arial, sans-serif'
    fontSize: 1.75rem
    fontWeight: 700
    lineHeight: 2.25rem
  title:
    fontFamily: 'TWK Everett, Helvetica, Arial, sans-serif'
    fontSize: 1.25rem
    fontWeight: 500
    lineHeight: 1.75rem
  body-lg:
    fontFamily: 'TWK Everett, Helvetica, Arial, sans-serif'
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.625rem
  body:
    fontFamily: 'TWK Everett, Helvetica, Arial, sans-serif'
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.5rem
  body-sm:
    fontFamily: 'TWK Everett, Helvetica, Arial, sans-serif'
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.125rem
  label:
    fontFamily: 'TWK Everett, Helvetica, Arial, sans-serif'
    fontSize: 0.875rem
    fontWeight: 500
    lineHeight: 1.125rem
  caption:
    fontFamily: 'TWK Everett, Helvetica, Arial, sans-serif'
    fontSize: 0.75rem
    fontWeight: 400
    lineHeight: 1rem
  code:
    fontFamily: 'Roboto Mono, monospace'
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.125rem
rounded:
  none: 0
  sm: 4px
  md: 8px
  lg: 12px
  pill: 9999px
spacing:
  3xs: 2px
  2xs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
components:
  button-primary:
    backgroundColor: '{colors.primary}'
    textColor: '{colors.on-primary}'
    typography: '{typography.label}'
    rounded: '{rounded.sm}'
    padding: 12px
  button-primary-hover:
    backgroundColor: '{colors.primary-hover}'
    textColor: '{colors.on-primary}'
    rounded: '{rounded.sm}'
    padding: 12px
  button-secondary:
    backgroundColor: '{colors.secondary}'
    textColor: '{colors.text}'
    typography: '{typography.label}'
    rounded: '{rounded.sm}'
    padding: 12px
  button-destructive:
    backgroundColor: '{colors.destructive}'
    textColor: '{colors.on-primary}'
    rounded: '{rounded.sm}'
    padding: 12px
  input:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.text}'
    typography: '{typography.body}'
    rounded: '{rounded.sm}'
    padding: 12px
  card:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.text}'
    rounded: '{rounded.md}'
    padding: 24px
---

## Overview

Shidoka is Kyndryl's enterprise design system: calm, high-contrast, and structured, with a confident teal (Spruce) brand color, the TWK Everett typeface, generous spacing, and restrained corner rounding. This is the dark-theme companion to DESIGN.md: the same brand foundations and core component primitives resolved to Shidoka's dark surfaces and on-dark text. It exists so AI tools can produce on-brand Shidoka dark-mode UI where the Shidoka Studio MCP server is not available, and as a single shareable file for dark-theme prototyping and customer theming. Pair it with the light DESIGN.md when supporting both themes.

DESIGN.md accepts a single sRGB value per token, so this snapshot resolves Shidoka's theme-conditional tokens to their dark-theme values (the dark side of Shidoka Foundation's light-dark() tokens). It is the dark counterpart to the light DESIGN.md. For structural composition and kyn-\* component contracts use the Shidoka Studio MCP payloads and Foundation sources rather than this file.

## Colors

On dark surfaces the palette keeps Spruce as the brand color but shifts interactive fills, links, and tertiary text to lighter Spruce steps for legibility. Neutrals invert to a deep page background, slightly elevated card surfaces, a recessed subtle container, and a light three-level text hierarchy. Use on-primary white for foreground on strong brand or destructive surfaces.

- **primary** `#29707a` (light `#2f808c`): Primary brand and interactive color for primary actions and emphasis (Spruce).
- **primary-hover** `#215763` (light `#215763`): Primary interactive hover state.
- **primary-pressed** `#193d4b` (light `#193d4b`): Primary interactive pressed state.
- **on-primary** `#ffffff` (light `#ffffff`): Foreground color used on primary, destructive, and other strong surfaces.
- **secondary** `#193d4b` (light `#ddf0f3`): Soft brand tint used for secondary button and subtle brand surfaces.
- **destructive** `#891000` (light `#891000`): Destructive and danger action color.
- **page** `#1d2125` (light `#fcfcfc`): Default application page background.
- **surface** `#2c3236` (light `#ffffff`): Card, panel, and dashboard surface color.
- **surface-subtle** `#15191d` (light `#f6f7f9`): Subtle container surface for nested or secondary panels.
- **border** `#41484d` (light `#dcdad8`): Default divider and border color.
- **focus** `#3797a4` (light `#3797a4`): Focus ring color for keyboard focus (Spruce 40).
- **text** `#f9f9f9` (light `#3d3c3c`): Primary body-text color.
- **text-secondary** `#dcdad8` (light `#6d6d6d`): Secondary and supporting text.
- **text-tertiary** `#3fadbd` (light `#4f555b`): Tertiary and muted text.
- **link** `#8ecfd9` (light `#29707a`): Default link text color.
- **link-hover** `#2f808c` (light `#215763`): Link hover text color.
- **icon-destructive** `#ff6b57` (light `#cc1800`): Destructive and error icon color.

## Typography

Typography is anchored on TWK Everett for product UI, with Roboto Mono for code. The scale runs from a large display heading down through headings, a section title, body sizes, labels, captions, and code. Weights are regular (400), medium (500) for labels and emphasis, and bold (700) for headings.

- **display**: font `TWK Everett, Helvetica, Arial, sans-serif`, size `3.5rem`, weight `700`, line height `4rem`.
- **h1**: font `TWK Everett, Helvetica, Arial, sans-serif`, size `3rem`, weight `700`, line height `3.5rem`.
- **h2**: font `TWK Everett, Helvetica, Arial, sans-serif`, size `2.25rem`, weight `700`, line height `2.75rem`.
- **h3**: font `TWK Everett, Helvetica, Arial, sans-serif`, size `1.75rem`, weight `700`, line height `2.25rem`.
- **title**: font `TWK Everett, Helvetica, Arial, sans-serif`, size `1.25rem`, weight `500`, line height `1.75rem`.
- **body-lg**: font `TWK Everett, Helvetica, Arial, sans-serif`, size `1.125rem`, weight `400`, line height `1.625rem`.
- **body**: font `TWK Everett, Helvetica, Arial, sans-serif`, size `1rem`, weight `400`, line height `1.5rem`.
- **body-sm**: font `TWK Everett, Helvetica, Arial, sans-serif`, size `0.875rem`, weight `400`, line height `1.125rem`.
- **label**: font `TWK Everett, Helvetica, Arial, sans-serif`, size `0.875rem`, weight `500`, line height `1.125rem`.
- **caption**: font `TWK Everett, Helvetica, Arial, sans-serif`, size `0.75rem`, weight `400`, line height `1rem`.
- **code**: font `Roboto Mono, monospace`, size `0.875rem`, weight `400`, line height `1.125rem`.

## Layout

Spacing follows a small, predictable scale from 2px to 64px for component padding and layout rhythm. The page gutter is 16px on small screens and 32px from the medium breakpoint up. Use the larger steps to separate major sections and the smaller steps for dense, control-level spacing.

Spacing scale:

- **3xs**: `2px`
- **2xs**: `4px`
- **xs**: `8px`
- **sm**: `12px`
- **md**: `16px`
- **lg**: `24px`
- **xl**: `32px`
- **2xl**: `48px`
- **3xl**: `64px`

## Elevation & Depth

Shidoka uses four soft, low-opacity shadow levels to signal depth without heavy drop shadows:

- **level 1** (`0 1px 2px`): subtle separation for resting surfaces and dividers.
- **level 2** (`0 2px 8px`): cards, widgets, and menus.
- **level 3** (`0 2px 12px`): popovers and dropdowns layered above content.
- **level 4** (`0 12px 16px`): modals and side drawers.

Keep elevation purposeful: raise a surface one level at a time and reserve the highest levels for true overlays.

## Shapes

Corner rounding stays restrained: small radii for buttons and inputs, a medium radius for cards and surfaces, and a pill radius reserved for tags, badges, and avatars. Avoid heavy rounding; Shidoka reads as precise and enterprise-grade.

Rounded scale:

- **none**: `0`
- **sm**: `4px`
- **md**: `8px`
- **lg**: `12px`
- **pill**: `9999px`

## Components

- **button-primary**: Primary Shidoka button (resting state). Uses `backgroundColor` `{colors.primary}`, `textColor` `{colors.on-primary}`, `typography` `{typography.label}`, `rounded` `{rounded.sm}`, `padding` `12px`.
- **button-primary-hover**: Primary Shidoka button hover state. Uses `backgroundColor` `{colors.primary-hover}`, `textColor` `{colors.on-primary}`, `rounded` `{rounded.sm}`, `padding` `12px`.
- **button-secondary**: Secondary Shidoka button on a soft brand tint. Uses `backgroundColor` `{colors.secondary}`, `textColor` `{colors.text}`, `typography` `{typography.label}`, `rounded` `{rounded.sm}`, `padding` `12px`.
- **button-destructive**: Destructive Shidoka button for dangerous actions. Uses `backgroundColor` `{colors.destructive}`, `textColor` `{colors.on-primary}`, `rounded` `{rounded.sm}`, `padding` `12px`.
- **input**: Text input surface and resting border treatment. Uses `backgroundColor` `{colors.surface}`, `textColor` `{colors.text}`, `typography` `{typography.body}`, `rounded` `{rounded.sm}`, `padding` `12px`.
- **card**: Card and widget surface container. Uses `backgroundColor` `{colors.surface}`, `textColor` `{colors.text}`, `rounded` `{rounded.md}`, `padding` `24px`.

## Usage

- For production work in a repo that has Shidoka installed, prefer the Shidoka Studio MCP payloads and the real @kyndryl-design-system component library over this snapshot.
- Use DESIGN.md for blue-sky prototyping, unfamiliar vibe-coding tools, brand grounding, and customer or brand theming where the full design system is not wired up.
- Reference tokens by their role (for example primary, surface, text) rather than hardcoding hex values, so output stays aligned if the palette evolves.

## Do's and Don'ts

Do use this file for brand grounding: the primary color and its states, the type scale, spacing and radius primitives, elevation, and core button/input/card token values. Do keep generated UI on the Spruce brand color and TWK Everett type. Do not treat this file as authority for page composition, app-shell structure, header/navigation, workspace switching, charts, or any kyn-\* component contract, and do not re-implement Shidoka components from these primitives when the real component library is available - import and use the existing components instead.

## Common mistakes

- Generic AI slop: gradient buttons, all-caps headings, and decorative hover animations are off-brand. Shidoka is flat, calm, and high-contrast.
- Wrong brand color: the primary is Spruce (`#29707a` on dark surfaces), not a generic blue. Keep interactive emphasis on Spruce.
- Re-creating components: do not rebuild buttons, inputs, tables, or shells from these primitives when the Shidoka component library is present; import the real components.
- Low-contrast text: keep body text on the defined text colors against dark surfaces; do not place mid-gray text on tinted surfaces.
- Over-rounding and heavy shadows: use the restrained radius and elevation scales; avoid large border-radius or dark drop shadows.
