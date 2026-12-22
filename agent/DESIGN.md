---
name: Shidoka
version: alpha
description: 'Kyndryl Shidoka Design System - portable, standalone brand snapshot (DESIGN.md). A light-theme projection of brand color, typography, spacing, shape, elevation, and core component primitives for portability, prototyping, and theming. Not a replacement for the Shidoka Studio MCP payloads, which remain the authority for page composition and kyn-* component contracts.'
colors:
  primary: '#2f808c'
  primary-hover: '#215763'
  primary-pressed: '#193d4b'
  on-primary: '#ffffff'
  secondary: '#ddf0f3'
  destructive: '#891000'
  page: '#fcfcfc'
  surface: '#ffffff'
  surface-subtle: '#f6f7f9'
  border: '#dcdad8'
  focus: '#3797a4'
  text: '#3d3c3c'
  text-secondary: '#6d6d6d'
  text-tertiary: '#4f555b'
  link: '#29707a'
  link-hover: '#215763'
  icon-destructive: '#cc1800'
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

Shidoka is Kyndryl's enterprise design system: calm, high-contrast, and structured, with a confident teal (Spruce) brand color, the TWK Everett typeface, generous spacing, and restrained corner rounding. This DESIGN.md is a portable, light-theme snapshot of those brand foundations plus a few core component primitives. It exists so AI tools can produce on-brand Shidoka UI in environments where the Shidoka Studio MCP server is not available, and as a single shareable file for prototyping and customer theming.

DESIGN.md accepts a single sRGB value per token, so this snapshot resolves Shidoka's theme-conditional tokens to their light-theme values. Shidoka Foundation defines full dark-theme values via CSS light-dark(); for dark mode, structural composition, and kyn-\* component contracts use the Shidoka Studio MCP payloads and Foundation sources rather than this file.

## Colors

The palette centers on Spruce, the primary interactive color, with hover and pressed steps, a soft Spruce tint for secondary surfaces, and a dedicated destructive red. Neutrals cover the page background, card surfaces, borders, the focus ring, and a three-level text hierarchy. Use on-primary white for foreground on strong brand or destructive surfaces.

- **primary** `#2f808c` from `--kd-color-spruce-50`: Primary brand and interactive color for primary actions and emphasis (Spruce).
- **primary-hover** `#215763` from `--kd-color-background-button-primary-state-hover`: Primary interactive hover state.
- **primary-pressed** `#193d4b` from `--kd-color-background-button-primary-state-pressed`: Primary interactive pressed state.
- **on-primary** `#ffffff` from `--kd-color-neutral-white`: Foreground color used on primary, destructive, and other strong surfaces.
- **secondary** `#ddf0f3` from `--kd-color-spruce-10`: Soft brand tint used for secondary button and subtle brand surfaces.
- **destructive** `#891000` from `--kd-color-background-button-primary-destructive-default`: Destructive and danger action color.
- **page** `#fcfcfc` from `--kd-color-background-page-default`: Default application page background.
- **surface** `#ffffff` from `--kd-color-neutral-white`: Card, panel, and dashboard surface color.
- **surface-subtle** `#f6f7f9` from `--kd-color-background-container-default`: Subtle container surface for nested or secondary panels.
- **border** `#dcdad8` from `--kd-color-border-variants-light`: Default divider and border color.
- **focus** `#3797a4` from `--kd-color-border-variants-focus`: Focus ring color for keyboard focus (Spruce 40).
- **text** `#3d3c3c` from `--kd-color-text-level-primary`: Primary body-text color.
- **text-secondary** `#6d6d6d` from `--kd-color-text-level-secondary`: Secondary and supporting text.
- **text-tertiary** `#4f555b` from `--kd-color-text-level-tertiary`: Tertiary and muted text.
- **link** `#29707a` from `--kd-color-text-link-level-default`: Default link text color.
- **link-hover** `#215763` from `--kd-color-text-link-level-hover`: Link hover text color.
- **icon-destructive** `#cc1800` from `--kd-color-icon-destructive`: Destructive and error icon color.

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
- Wrong brand color: the primary is Spruce `#2f808c`, not a generic blue. Keep interactive emphasis on Spruce.
- Re-creating components: do not rebuild buttons, inputs, tables, or shells from these primitives when the Shidoka component library is present; import the real components.
- Low-contrast text: keep body text on the defined text colors against light surfaces; do not place mid-gray text on tinted surfaces.
- Over-rounding and heavy shadows: use the restrained radius and elevation scales; avoid large border-radius or dark drop shadows.
