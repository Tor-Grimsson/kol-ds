---
title: Button props
type: reference
status: active
created: 2026-12-13
updated: 2026-12-13
description: How other systems set a button's look
aliases:
  - button research
  - button best practice
  - tone and variant research
tags:
  - domain/research
  - domain/components
related:
  - "[[INDEX|research]]"
  - "[[../00-overview/06-one-system|one system]]"
  - "[[../03-components/05-control-chrome|control chrome]]"
---

# Button props

What eleven design systems do about a button's colour, its fill, its default look and the word "primary". Read on 2026-12-13 from each system's own docs. Read this before changing what `tone` or `variant` mean on a KOL control.

## Findings

| Question | What the systems do | Count |
|---|---|---|
| Colour and fill: one prop or two? | Two separate props | 7 of 11 (Ant, MUI, Polaris, Spectrum, Radix, Chakra, Mantine) |
| | One combined prop | 4 of 11 (Atlassian, Carbon, Primer, shadcn) |
| Where does "danger" live? | In the colour prop, next to the brand colour | Ant `color`, Polaris `tone`, MUI `color`, Spectrum `variant` |
| What does a button with no props look like? | Neutral, not the brand colour | Ant, Atlassian, Primer, Chakra |
| | The brand colour | Carbon, Radix, shadcn, MUI |
| What is the brand button called? | `primary` | Ant, Atlassian, Carbon, Primer, Polaris |
| | `accent` | Spectrum; Radix's theme `accentColor` |
| How many brand buttons in one place? | One per page or section | Ant, Atlassian, Carbon, Primer; Polaris "use sparingly" |
| Does a split button take the colour? | Yes, the same values as a button | Atlassian SplitButton `appearance` |

## Systems

| System | Colour prop | Fill prop | No props | Brand button |
|---|---|---|---|---|
| Ant Design 5.21+ | `color`: default, primary, danger, presets | `variant`: outlined, dashed, solid, filled, text, link | white, grey line | `color="primary"`; old `type="primary"` kept as sugar |
| Atlassian | `appearance`: default, primary, subtle, warning, danger, discovery (one prop) | none | `default`, less prominent | `primary` |
| MUI | `color`: primary, secondary, error and more | `variant`: contained, outlined, text | brand-coloured text | `variant="contained"` |
| Carbon | `kind`: primary, secondary, tertiary, ghost, danger and danger mixes (one prop) | none | `primary`, filled brand | `primary` |
| Polaris | `tone`: auto, neutral, critical | `variant`: auto, primary, secondary, tertiary | by context | `variant="primary"` |
| Spectrum | `variant`: accent, primary, secondary, negative | `fillStyle`: fill, outline | `primary` (React), `accent` (web components) | `accent` |
| Primer | `variant`: default, primary, danger, invisible, link (one prop) | none | `default`, neutral | `primary` |
| Radix Themes | `color`, defaults to the theme accent | `variant`: classic, solid, soft, surface, outline, ghost | solid, theme accent | the default |
| shadcn/ui | `variant`: default, outline, ghost, destructive, secondary, link (one prop) | none | `default`, the `--primary` token | the default |
| Chakra v3 | `colorPalette`, default gray | `variant`: solid, subtle, surface, outline, ghost, plain | solid gray | `colorPalette="blue"` |
| Mantine | `color`, defaults to `theme.primaryColor` | `variant`: default, filled, light, outline, subtle and more | not stated | filled, theme colour |

## For KOL

| KOL question | Answer from the reading |
|---|---|
| Is a neutral default button normal? | Yes. Ant, Atlassian, Primer and Chakra do the same. |
| Is "`primary` is neutral, `accent` is the colour" a known scheme? | Yes, it is Spectrum's, value for value. |
| Should the colour sit in the same prop as the other grounds? | Yes. Every system reads the brand colour and danger from one prop; none splits them across two. |
| Should a split button take the colour? | Yes, as Atlassian's does. |
| One brand button per surface? | Yes, the common rule. KOL's 2026-12-13 sort followed it. |

**Decision, built 2026-12-13:** on a Button and a ButtonSplit, `tone` is the colour prop and holds `accent` and `danger` beside the neutral grounds. `variant` holds a job only (`nav`, `tab`, `field`). `variant="accent"` and `variant="danger"` still draw the same button, as the old spelling. Other controls (Dropdown, Input) take no `accent` tone; add it when one needs it.

**Where KOL differs, knowingly:** the big systems keep fill (solid, outline, ghost) apart from colour. KOL's `tone` carries both, because its grounds are neutral surfaces and only two of them are colours. Splitting fill from colour would be a new prop on every control and is not proposed.

## Not verified

- Material 3's own guidelines page would not load; its row is left out, MUI stands in for it.
- Spectrum's "accent is strong emphasis, primary is medium" and "at most three accent buttons" came from a search summary, not the page.
- Mantine's and Atlassian's default looks were not described on the pages read.

## Sources

- Ant Design: `ant.design/components/button`, changelog 5.21.0
- Atlassian: `atlassian.design/components/button/code`, `/usage`, `/examples`, `/split-button/code`
- MUI: `mui.com/material-ui/api/button`, `mui.com/material-ui/react-button`
- Carbon: `carbondesignsystem.com/components/button/usage`, the React `Button.tsx` source
- Polaris: `shopify.dev/docs/api/app-home/polaris-web-components/actions/button`
- Spectrum: `react-spectrum.adobe.com/Button`, `opensource.adobe.com/spectrum-web-components/components/button`
- Primer: `primer.style/components/button/react/latest`
- Radix Themes: `radix-ui.com/themes/docs/components/button`, `/theme/color`
- shadcn/ui: `ui.shadcn.com/docs/components/button`, the `button.tsx` source
- Chakra: `chakra-ui.com/docs/components/button`
- Mantine: `mantine.dev/core/button`, `mantine.dev/theming/theme-object`
