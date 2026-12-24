# Tactile • Design system

Draft 0.1 · 23 December 2026 · Public website and staff CMS

This file governs visual decisions for every page in [the component index](spec.md). The supplied artwork is the brand reference. The interface colours, typefaces and sizes below are proposed implementation defaults, pending visual review.

## Identity

![Tactile logo on a transparent background](assets/logo1-removebg.webp)

- Use the original transparent WebP at its intrinsic 283 × 92 ratio. The black subtitle disappears on dark backgrounds. Always place the whole image on white with at least 12px of clear space on each side. On a dark footer use a white inset.
- Render at 200px wide in the desktop masthead and 168px on compact screens, with automatic height. Use 168px as the proposed minimum. At narrower widths reflow surrounding controls. Do not enlarge beyond 283px, redraw the fingerprint, recolour, stretch or crop the subtitle.
- Reserve intrinsic dimensions to prevent layout shift. Use “Tactile home” as the accessible name of a linked logo and “Tactile” for a standalone mark. On failure, show a text link.
- Artwork reads “Software & Solution Pvt. Ltd.” The profile uses “Software & Solutions Pvt. Ltd.” Keep artwork intact and use the profile spelling in copy. Confirm the legal spelling and final artwork before launch. Request a vector master or higher-resolution original for high-density displays. Use a separate approved favicon when available.

## Visual direction

Use calm white surfaces, ink headings and slate-indigo controls. The fingerprint suggests a fine contour motif for illustrations, confined to one edge of a hero. Keep text and product names on solid surfaces. Reserve the logo’s red accent for small details. The CMS uses the same type and colours with tighter spacing and fewer decorative elements.

## Colour tokens

| CSS variable | Value | Application |
| --- | --- | --- |
| --white | #FFFFFF | Default canvas, form controls, button text |
| --wash | #F5F6FB | Alternating sections and admin canvas |
| --tint | #E9ECF8 | Selected navigation and quiet actions |
| --ink | #17203A | Headings, body and footer background |
| --muted | #48536C | Secondary text, help and metadata |
| --brand | #676E9B | Sampled wordmark tone for illustration and decorative rules |
| --action | #414B80 | Primary buttons, text links and active navigation |
| --hover | #303962 | Hover and pressed surface |
| --accent | #BD372B | Small directional detail, never a status by itself |
| --line | #D9DDE9 | Decorative dividers |
| --control | #737D95 | Field outlines on white |
| --focus | #244FC4 | Outer focus ring on light surfaces |
| --success | #146344 | Published or accepted |
| --warning | #814A06 | Pending review or unsaved |
| --danger | #AA2439 | Error, withdrawal and destructive actions |

Use ink or muted text on white, wash and tint. Use white on action, hover and ink. Use status colours as text on white with an icon and explicit label. Underline prose links. Test normal text at 4.5:1, large text and meaningful boundaries at 3:1. Recheck all custom combinations.

## Typography

Use Manrope for public display and headings and Inter for reading, controls and the entire CMS. Fall back to system-ui, Arial, sans-serif. Use licensed, locally hosted WOFF2 variable files with swap. Load only the families required by the surface. Sizes below are CSS px at a 16px root. Implement in rem and allow browser scaling.

| Style | Compact size / line | Wide size / line | Weight and tracking |
| --- | --- | --- | --- |
| Home display | 36 / 42 | 60 / 68 | 700, −0.035em |
| Page H1 | 32 / 38 | 48 / 56 | 700, −0.025em |
| Section H2 | 26 / 34 | 36 / 44 | 700, −0.02em |
| Card H3 | 20 / 28 | 22 / 30 | 650, −0.01em |
| Intro | 18 / 28 | 20 / 32 | 400, normal |
| Body and fields | 16 / 26 | 16 / 26 | 400, normal |
| CMS title | 24 / 32 | 28 / 36 | 650, −0.01em |
| Actions | 16 / 22 | 16 / 22 | 600, normal |
| Labels and table text | 14 / 20 | 14 / 20 | 500, normal |
| Metadata | 13 / 20 | 13 / 20 | 400, normal |

Interpolate heading sizes between 360px and 1200px. Use sentence case, one H1 and a logical heading order. Limit prose to 68ch. Allow long brand names to wrap. Use tabular figures for dates and counts.

## Layout and rhythm

| Width | Columns | Side padding / gap | Section padding |
| --- | --- | --- | --- |
| Below 768px | 4 | 16 / 16 | 40 |
| 768–1023px | 8 | 32 / 20 | 64 |
| 1024px and above | 12 | 48 / 24 | 88 |

Public content max width 1200px, centred. Collapse the navigation below 1024px or whenever links collide. Admin uses a 240px sidebar on wide screens, a drawer below 1024px and a maximum 800px form column. Use the spacing scale 4, 8, 12, 16, 24, 32, 40, 48, 64, 88px. Group a label and input with 8px. Leave 20–24px between fields.

## Component rules

| Component | Anatomy and behaviour |
| --- | --- |
| Masthead | White surface, wordmark left, inline navigation, one quote action. Mark current link with underline and aria-current. Reserve at least 90px desktop and 80px compact. |
| Buttons | Minimum 44px target, primary height 48px, 20px horizontal padding, 8px radius. Primary uses action → hover → ink. Secondary has an action outline. Disabled uses wash and muted text. A pending action retains its label with progress feedback. |
| Cards | 12px radius, 1px line, 24px padding or 16px compact. Use one linked heading, 8px to summary and 16px to metadata. Hover changes border and underlines title. No nested links. |
| Fields | Persistent labels, 48px minimum height, white background, 1px control outline, 8px radius. Place field help and error below. Preserve input after failure. |
| Tables | Header on wash, left-aligned text and right-aligned counts. Minimum 48px rows. Switch to labelled rows if columns collide. Maintain sort state and accessible headers. |
| Dialogs | Maximum 520px, 24px padding. State consequence, object and action. Cancel receives initial focus for destructive actions. Trap focus, support Escape, restore focus on close. |
| Alerts | Announce success politely. Announce submission failures immediately. Keep actionable errors visible until resolved. Never rely on a disappearing toast for a receipt. |
| Icons | Consistent outline set, 20px or 24px, 1.75px stroke. Hide decorative icons from assistive technology. Give icon-only actions explicit accessible names. |

## Public surfaces • 24 December 2026

For the public shell use Inter at 500 for body text and 600–700 for navigation, categories and controls. Set Manrope headings at 750–800. Use ink and indigo gradients with restrained line illustrations above cool grey catalogue surfaces. Show distinct selected states and a visible keyboard outline. Fit marks proportionally against white. Use a multi-column navy footer with the full logo on a white inset.

The three public hero illustrations start on render and loop continuously without buttons, user input or a JavaScript playback gate. A soft glow follows every fingerprint ridge in sync. Use the original stroke colour for each glow, including the red accent. Keep the badges, dots and underlying lines unchanged. The server carries bright currents from the outer connections to the hub and back. Light the chip and endpoints in time with the current. On About, birds and the boat move independently while the bridge stays still. Keep the artwork decorative and separate from page loading.

## Motion, media and QA

Use 140ms colour transitions and 200ms drawers with ease-out. Honour reduced motion for interface transitions. The three decorative hero loops continue with either motion preference. Avoid autoplaying media, carousels and scroll-dependent reveals. Reserve image dimensions, use responsive sources, load the primary visual eagerly and defer offscreen media. Never crop a vendor logo or use an unapproved badge.

At 360, 768 and 1440px test long content, blank optional media, error messages, keyboard flow and 200% zoom. Use a 3px focus ring with 2px white separation and a white outer ring on dark surfaces. Keep focus visible above sticky controls. Test keyboard-only completion and screen-reader announcements against the page checklist.
