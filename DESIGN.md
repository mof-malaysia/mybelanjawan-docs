---
name: MyBelanjawan Panduan Pengguna
description: The official MyBelanjawan user guide, set as a calm filed form on a slate desk.
colors:
  primary: "#2563eb"
  primary-deep: "#1d4ed8"
  primary-wash: "#eff6ff"
  primary-tint: "#dbeafe"
  desk: "#f1f5f9"
  sheet: "#ffffff"
  field: "#f8fafc"
  field-hover: "#eef2f6"
  ink: "#18181b"
  ink-body: "#3f3f46"
  ink-muted: "#52525b"
  bullet: "#94a3b8"
  divider-soft: "#cbd5e1"
  success-wash: "#f0fdf4"
  success-line: "#bbf7d0"
  success-ink: "#15803d"
  caution-wash: "#fefce8"
  caution-line: "#fde68a"
  caution-ink: "#a16207"
  note-wash: "#eff6ff"
  note-line: "#c2d5ff"
  note-ink: "#1d4ed8"
  danger-wash: "#fef2f2"
  danger-line: "#fecaca"
  danger-ink: "#b91c1c"
typography:
  wordmark:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: "22px"
    letterSpacing: "-0.01em"
  display:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 1.4rem + 1.2vw, 2.25rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.022em"
  headline:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 650
    lineHeight: 1.3
    letterSpacing: "-0.017em"
  title:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
    fontFeature: "'cv11'"
  nav:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "20px"
  label:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: "20px"
  caption:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: "16px"
rounded:
  sm: "6px"
  md: "10px"
  lg: "12px"
  xl: "16px"
spacing:
  2xs: "4px"
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "28px"
  2xl: "56px"
components:
  sheet:
    backgroundColor: "{colors.sheet}"
    rounded: "{rounded.xl}"
    padding: "clamp(28px, 3vw, 44px) clamp(20px, 3.5vw, 56px) clamp(32px, 4vw, 56px)"
    width: "800px"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.sheet}"
    rounded: "{rounded.md}"
    padding: "0 14px"
    height: "36px"
  button-primary-hover:
    backgroundColor: "{colors.primary-deep}"
  search-field:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.lg}"
    height: "40px"
    width: "440px"
  nav-item:
    textColor: "{colors.ink-body}"
    typography: "{typography.nav}"
    rounded: "{rounded.md}"
    padding: "6px 12px"
  nav-item-current:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.primary-deep}"
  section-tag:
    backgroundColor: "{colors.primary-wash}"
    textColor: "{colors.primary-deep}"
    rounded: "8px"
    height: "26px"
  role-field:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "8px 14px 9px"
  step-number:
    backgroundColor: "{colors.desk}"
    textColor: "{colors.ink}"
    rounded: "8px"
    size: "26px x 24px"
  ui-term:
    backgroundColor: "{colors.desk}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "1px 6px"
  callout-outcome:
    backgroundColor: "{colors.success-wash}"
    textColor: "{colors.success-ink}"
    rounded: "{rounded.lg}"
    padding: "14px 16px"
  callout-caution:
    backgroundColor: "{colors.caution-wash}"
    textColor: "{colors.caution-ink}"
    rounded: "{rounded.lg}"
    padding: "14px 16px"
  pager-link:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "12px 16px"
  pager-link-hover:
    backgroundColor: "{colors.primary-wash}"
    textColor: "{colors.primary-deep}"
---

# Design System: MyBelanjawan Panduan Pengguna

> **Status: approved direction, not built yet.** This file describes the look agreed for the docs ("Borang"). `src/styles/myds.css` and the Starlight overrides in `src/components/` still carry the previous look; whoever builds this updates them from this file. The approved prototype and its screenshots are linked from the pull request that added this file.

## Overview

**Creative North Star: "Borang, the filed form"**

The guide reads like a well-kept government form that has already been filled in for you. Everything sits on a soft slate desk. The page is one white sheet with generous rounded corners, and each procedure on it is a section of that form: a lettered heading (A, B, C), the role it is for as a filled-in field, numbered steps in a margin column, and the Outcome as the green confirmation box at its foot. Structure comes from tinted fields, space and a few soft shadows, never from hairlines.

It is calm, clear and official. The crest, the Poppins wordmark and MYDS blue carry the government identity; the softness comes from fewer lines, tinted surfaces and rounder shapes, not from extra colour. It was chosen against the previous Starlight look, which boxed every column in lines, set text in a narrow column with loose 1.75 line height, and divided procedures with hard rules.

**Key Characteristics:**
- Slate desk under one white rounded sheet; header, sidebar and contents sit on the desk with no borders.
- Inter everywhere except the "MyBelanjawan" wordmark, which stays Poppins.
- A fixed reading measure (72ch); screenshots take the sheet's full width.
- Steps numbered in a strict margin column; the UI term to act on is set as a filled value.
- Blue means "act here" or "you are here", nothing else.
- State is shown by a mark (a dot, a raised pill) as well as colour.

## Colors

A restrained palette: tinted slate neutrals, one MYDS blue, and the standard MYDS status colours for callouts.

### Primary
- **MYDS Blue** (primary): the "Buka MyBelanjawan" button, the skip link, and the dot that marks the current page and section.
- **Deep MYDS Blue** (primary-deep): blue text: the current page in the sidebar and contents, links in the content, the section letter tag, hover on the primary button.
- **Blue Wash** (primary-wash): the section letter tag's ground and the hover on prev/next links.
- **Blue Tint** (primary-tint): text selection and search-match highlight.

### Neutral
- **Slate Desk** (desk): the page ground under everything, the header background, step-number tiles, the UI-term chip, keyboard hints.
- **White Sheet** (sheet): the reading sheet, the current page's pill, the search field, icon tiles, the search dialog.
- **Field Tint** (field): the Peranan field, prev/next links, search result groups, the search input. Field Hover (field-hover) is its hover state.
- **Ink** (ink): headings, the wordmark, strong text, field values.
- **Body Ink** (ink-body): running text and sidebar items.
- **Muted Ink** (ink-muted): breadcrumb, field labels, "Langkah", the contents list, the "Panduan Pengguna" subtitle. 7.0:1 on the desk, so it passes AA everywhere it sits.
- **Bullet Grey** (bullet): the small bullets beside pages inside a sidebar group.
- **Soft Divider** (divider-soft): the one hairline left in the system, between the crest and the wordmark, and the sidebar scrollbar thumb.

### Status
- **Success** (success-wash / success-line / success-ink): the Outcome callout (Starlight `tip`).
- **Caution** (caution-wash / caution-line / caution-ink): the "Pra-syarat" callout and other `caution` asides.
- **Note** (note-wash / note-line / note-ink): `note` asides.
- **Danger** (danger-wash / danger-line / danger-ink): `danger` asides.

### Named Rules
**The One-Job Blue Rule.** Blue marks an action or the reader's current location. Bold text, labels and decoration never borrow it; the UI-term chip is slate, not blue, so it never reads as a link.

**The No-Line Rule.** No borders between header, sidebar, sheet and contents, and no rule between procedures. Separate with the desk/sheet contrast, tinted fields and space. The only lines are the 7% ring around screenshots (so white app screenshots don't melt into the white sheet), the callouts' own tinted borders, and the crest divider.

## Typography

**Display Font:** Inter (ui-sans-serif, system-ui fallback)
**Body Font:** Inter
**Wordmark:** Poppins 600, for "MyBelanjawan" in the header lockup only.

**Character:** one workhorse face for everything the reader reads, so hierarchy comes from size and weight alone; Poppins survives only in the wordmark, where it ties the guide to the app.

### Hierarchy
- **Display** (700, clamp 30–36px, 1.2, -0.022em): the page title. Balanced wrapping; it breaks long Malay words rather than overflowing.
- **Headline** (650, 24px, 1.3, -0.017em; 20px on phones): each h2 section, preceded by its letter tag.
- **Title** (600, 18px, 1.4): h3.
- **Body** (400, 16px, 1.65, measure 72ch): running text and steps. Inter's `cv11` (single-storey a) is on.
- **Nav** (14px, 20px line): sidebar items. Section titles are 600 and 14px; groups 500; pages 400.
- **Label** (600, 13px): "Langkah" and the contents heading. **Caption** (600, 12px): the Peranan field label.

### Named Rules
**The Tight-Lines, Clear-Breaks Rule.** Lines within a block stay at 1.65, but blocks are clearly separated: 20px between paragraphs, 16px between steps, 24px after a list, a callout or a field, 56px above each section heading.

## Layout

- **Three columns, centred.** Sidebar 288px, sheet up to 800px, contents 208px, 24px gaps, 24px outer padding. The block is centred in the window, so on wide screens the extra space goes to the outer margins and the contents column stays beside the sheet. The header uses the same grid: lockup over the sidebar, search over the sheet, the button right-aligned over the contents.
- **Sheet padding:** clamp(28px, 3vw, 44px) top, clamp(20px, 3.5vw, 56px) sides, clamp(32px, 4vw, 56px) bottom; about 56px a side at 1440px, giving a content block of about 690px.
- **Measure.** Text blocks (paragraphs, headings, step text, callouts, the breadcrumb) stop at 72ch. Screenshots inside a step take the content block's full width minus the step column, up to 1000px; never upscaled past that.
- **Below 1152px:** the contents column goes; "Di halaman ini" becomes a bar at the top of the sheet (white, 12px radius, 44px tall) showing the current section, which expands into the list.
- **Below 800px:** the sidebar moves into a full-screen menu on the desk behind a menu button; the header shows the lockup with icon buttons for search and menu (40px, white, 12px radius); "Buka MyBelanjawan" moves to a full-width button at the foot of the menu. The sheet keeps 12px of desk around it, 14px corners, and 24px/18px padding. Gaps drop to 12px; the step column to 36px.
- **Rhythm:** an 8px module. Step numbers, fields, screenshots and callouts align to the step column (40px).

## Elevation & Depth

Tonal layering first, shadows second. Depth is three planes: the slate desk, white surfaces on it (sheet, search field, current-page pill, icon tiles), and floating layers (the search dialog). Shadows are soft, low and offset downward; nothing glows.

### Shadow Vocabulary
- **Sheet** (`0 1px 2px rgb(15 23 42 / 0.04), 0 8px 32px rgb(15 23 42 / 0.05)`): the reading sheet.
- **Raised** (`0 1px 3px rgb(15 23 42 / 0.08)`): the current page's pill in the sidebar, the contents bar.
- **Ring** (`0 0 0 1px rgb(15 23 42 / 0.07)`): the search field, icon buttons and tiles, the edge of screenshots (with `0 4px 16px rgb(15 23 42 / 0.06)`).
- **Header on scroll** (`0 1px 0 rgb(15 23 42 / 0.04), 0 4px 16px rgb(15 23 42 / 0.04)`): only once the page has scrolled.
- **Dialog** (`0 2px 6px rgb(0 0 0 / 0.05), 0 12px 50px rgb(0 0 0 / 0.12)`) over a `rgb(15 23 42 / 0.32)` backdrop.
- **Focus** (`0 0 0 3px rgb(150 183 255 / 0.6)`): every focusable element, replacing the browser outline.

## Shapes

Gently curved throughout, on one scale: 6px for chips (UI term, keyboard hints, inline code), 8px for small tiles (step numbers, the section letter tag, sidebar icon tiles), 10px for buttons, sidebar items and fields, 12px for screenshots, callouts, the search field and prev/next links, 16px for the sheet and the search dialog (14px on phones). Dots are true circles: 6px for the current-page and current-section marks, 4px for sidebar page bullets.

## Components

### Header
- **Lockup:** the Jata Negara crest (36px tall; 32px on phones), a soft 1px divider, then "MyBelanjawan" (wordmark) over "Panduan Pengguna" (12px 500, muted ink; deep blue on hover).
- **Search field:** white, 40px, 12px radius, ring shadow, a search icon, "Cari", and `Ctrl` `K` hints. Opens the search dialog.
- **Primary button** ("Buka MyBelanjawan"): MYDS blue, white 14px 500 text, 36px tall, 10px radius, an external-link icon; Deep MYDS Blue on hover.

### Sidebar (navigation)
The sidebar sits on the desk with no border and scrolls on its own.
- **Section** (Panduan Permulaan, Urusan Admin, Perancangan Belanjawan, Penjanaan Dokumen, Pelaporan dan Pemantauan): a 24px white icon tile (8px radius, ring shadow, 15px stroke icon: book, user-check, clipboard, file, bar chart) and a 14px 600 ink title. 24px above each section, 4px below.
- **Items in a section** are indented 28px so they hang under the section title. Pages are 400 and groups 500, both in body ink; groups carry a chevron that rotates when open.
- **Pages inside a group** carry a 4px bullet (bullet grey) aligned to their first line, text in muted ink.
- **Current page:** a white raised pill, deep blue 600 text; inside a group, its bullet becomes a 6px MYDS Blue dot; at section level, a 6px dot sits just left of the pill.
- **Hover:** a 60% white wash and ink text.

### Sheet header
- **Breadcrumb:** the page's sidebar section and group, 13px muted ink, separated by a grey middle dot (e.g. "Perancangan Belanjawan · Perbelanjaan Mengurus (OE)"). New: needs a PageTitle override.
- **Title:** Display.

### Procedure section (the signature component)
- **Section heading:** each h2 is lettered A, B, C… with a blue-wash tag (26px tall, 8px radius, deep blue 600 13px) before the heading text. The letters are decorative: they're not in the contents list or search.
- **Peranan field:** "Peranan: X" renders as a field: caption "Peranan", value X in ink 500, on Field Tint, 10px radius, min 240px wide (full width on phones).
- **Langkah label:** "Langkah:" renders as the label "Langkah", muted ink.
- **Steps:** an ordered list with no native markers; each number sits in a 26×24 slate tile in the 40px margin column, so every step's text starts on one line.
- **UI term:** the bold term the reader must act on within a step (Aktiviti, Kemaskini, Perbelanjaan Mengurus (OE)) is a slate chip (6px radius, ink 600). A bold phrase that opens a list item (as in Rumusan) stays plain bold.
- **Screenshot:** block, 12px radius, ring plus `0 4px 16px` shadow, 16px above and 28px below.
- **Between procedures:** the markdown `---` renders as space only.
- The Peranan field, the Langkah label and the UI-term chip need a build-time markdown step (a hast plugin like the existing `search-ignore-headings`), since CSS alone can't tell them apart.

### Callouts
- **Shape:** a full 1px tinted border, a tinted ground, 12px radius, 14px/16px padding, a 20px stroke icon, a 600 title in the status ink, body in body ink.
- **Outcome:** success colours with a check-circle icon; title and text on one line; indented to the step column when it follows the steps.
- **Pra-syarat (caution):** caution colours with a warning-triangle icon; its numbered list keeps plain decimals.
- **Note / danger:** same shape in their colours.

### Prev / next
Two Field Tint links side by side (stacking on phones), 12px radius, a 12px muted label ("Sebelumnya" / "Seterusnya") over a 15px ink 600 title, an arrow icon; Blue Wash with deep blue text on hover.

### Contents ("Di halaman ini")
On the desk, 13px: a 12px ink 600 heading, then the sections (starting with "Gambaran keseluruhan") in muted ink, each with a mark slot; the current section is deep blue 600 with a 6px blue dot. The phone/tablet bar is described under Layout.

### Search dialog
White, 16px radius, 720px wide at about 10vh from the top (full screen on phones). The input sits in a Field Tint well with a search icon, "Kosongkan" and "Batal" beside it. Results are Field Tint groups (12px radius): the page title (600), its "Bahagian: …" tag (12px muted), then each matching heading with its excerpt; matches are highlighted in Blue Tint with ink 600. Hovered or focused rows take Blue Wash; focus adds a 2px inset ring. "Papar lebih banyak hasil" is a Field Tint button. The status line ("3 hasil untuk …", "Mencari …", "Tiada hasil untuk …") is 14px muted.

## Do's and Don'ts

### Do:
- **Do** keep every column on the desk and only the reading page on the white sheet.
- **Do** cap running text at 72ch and let screenshots take the extra width.
- **Do** put the current page, current section and focus in MYDS Blue with a mark, not colour alone.
- **Do** separate blocks with space (20/16/24/56px), and keep line height at 1.65.
- **Do** keep the crest, the Poppins wordmark and the "Buka MyBelanjawan" button in the header.

### Don't:
- **Don't** add borders between header, sidebar, sheet and contents, or rules between procedures.
- **Don't** use Poppins anywhere but the wordmark.
- **Don't** colour the UI-term chip blue or any other non-action text blue.
- **Don't** put a coloured bar down one side of a callout; callouts use a full tinted border.
- **Don't** add a dark theme; the guide is light only.
