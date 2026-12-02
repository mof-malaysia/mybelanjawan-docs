---
format: 1
id: docs-look
title: Borang look for the user guide
status: approved
covers: [Site shell, Header, Sidebar, "Di halaman ini", Search dialog, 404, /docs/* content styling, /start/* content styling]
refs: []
base: 44207fc
superseded_by: -
---

# Borang look for the user guide

## How to use this design

Build what this design specifies. Don't redesign it. If the code makes
something here impossible or wrong, stop and ask rather than deviating.

## Summary

A restyle of the whole MyBelanjawan user guide (the Starlight site on `v2`) so it is calm to read for long sessions. It is for ministry and agency officers following procedures with the app open beside it. The site's look is now "Borang, the filed form": a slate desk under one white rounded sheet, no border lines, and each procedure set as a section of a filled-in form. Every token and visual rule is in the root `DESIGN.md`, which this design builds on. Content, routes and sidebar order don't change.

## Screens

Tokens below are `DESIGN.md` frontmatter names (`{colors.desk}` and so on). Starlight components are named as in `@astrojs/starlight`; project overrides are in `src/components/`; the theme is `src/styles/myds.css`.

### Site shell (every page)

![Step guide at desktop width](screens/guide-default.png)

Three columns centred in the window on `{colors.desk}`: sidebar 288px, the sheet up to 800px, "Di halaman ini" 208px, 24px gaps and 24px outer padding. Only the sheet is white (`{colors.sheet}`, `{rounded.xl}`, the sheet shadow in `DESIGN.md`). Header, sidebar and contents have no borders.

- **Header** (Starlight `Header`, with `SiteTitle.astro`, `Search`, `ThemeSelect.astro`): uses the same three-column grid. Lockup over the sidebar (crest 36px, `{typography.wordmark}`, "Panduan Pengguna" in `{colors.ink-muted}`); the search field (`search-field`) over the sheet; "Buka MyBelanjawan" (`button-primary`, from `ThemeSelect.astro`) right-aligned over the contents. The header background is the desk; it gets the "header on scroll" shadow once the page has scrolled.
- **Sheet header** (Starlight `PageTitle`, overridden): a new breadcrumb of the page's sidebar section and group (13px, `{colors.ink-muted}`, joined by " · "), then the title in `{typography.display}`. The section label comes from the same sidebar lookup `Head.astro` already does; the breadcrumb lists the top-level section and then each group down to the page.
- **Prev / next** (Starlight `Pagination`): two `pager-link` fields side by side at the foot of the sheet, 64px below the content.

### Sidebar

![Sidebar with every group open](screens/guide-long-nav.png)

Starlight `Sidebar` (overridden, or styled through `SidebarSublist` markup) on the desk, scrolling on its own.

- **Section** (top-level group: Panduan Permulaan, Urusan Admin, Perancangan Belanjawan, Penjanaan Dokumen, Pelaporan dan Pemantauan): a 24px white icon tile (8px radius, ring shadow, 15px stroke icon) and a 14px 600 `{colors.ink}` title. Icons in order: book, user with check, clipboard, document, bar chart (inline SVG, Lucide-style 2px stroke). Not collapsible.
- **Items** indented 28px under the section title. Pages 400, groups 500 with a chevron (rotates 90° when open), both `{colors.ink-body}`, `nav-item` padding.
- **Pages inside a group**: a 4px `{colors.bullet}` bullet at the left, aligned to the first line; text `{colors.ink-muted}`.
- **Current page** (`aria-current="page"`): `nav-item-current` (white, raised shadow), `{colors.primary-deep}` 600; inside a group the bullet becomes a 6px `{colors.primary}` dot; at section level a 6px dot sits just left of the pill. The group holding the current page is open.

### Procedure content (/docs/* and /start/* pages)

![Semakan Ketua Aktiviti with the Pra-syarat callout](screens/semakan-default.png)

Inside the sheet, text blocks stop at 72ch.

- **h2**: `{typography.headline}`, preceded by a `section-tag` with its letter (A, B, C… by order on the page; a CSS counter). 56px above, 16px below. The letter is decorative (`aria-hidden` or generated content) and is not in the contents list or search.
- **"Peranan: X" paragraph** → `role-field`: caption "Peranan" (`{typography.caption}`, `{colors.ink-muted}`) over X (`{colors.ink}` 500). Min 240px wide; full width below 800px.
- **"Langkah:" paragraph** → the label "Langkah" (`{typography.label}`, `{colors.ink-muted}`).
- **Ordered lists**: no native markers; each number in a `step-number` tile in a 40px margin column (36px on phones).
- **UI term**: a bold term inside a step that is not the step's opening words becomes a `ui-term` chip. A bold phrase that opens a list item (as in Rumusan) stays plain bold.
- **Screenshots** inside a step: block, the full content width minus the step column, max 1000px, `{rounded.lg}`, ring shadow.
- **`---`** between procedures renders as nothing (space only).
- **Outcome** (`Outcome.astro`): `callout-outcome`, check-circle icon, "Outcome" and the text on one line; indented to the step column when it follows a list.
- **Asides** (Starlight `Aside`): full tinted border and ground in their status colours (`DESIGN.md` › Callouts), 20px stroke icon, 600 title. `caution` is the "Pra-syarat" callout; its numbered list keeps plain decimals.

The Peranan field, the Langkah label and the UI-term chip need a build-time hast plugin (like the existing `src/plugins/search-ignore-headings.mjs`): match a paragraph starting "Peranan:" / equal to "Langkah:", and `strong` inside an `li` that isn't the first content of the item.

### Overview (/docs/rumusan)

![Rumusan](screens/rumusan-default.png)

The same content rules: lettered h2s, intro paragraph, numbered lists whose items open with a bold lead and a line break.

### "Di halaman ini"

Desktop (≥1152px): Starlight `TableOfContents` on the desk beside the sheet, 13px. A 12px 600 `{colors.ink}` heading "Di halaman ini", then "Gambaran keseluruhan" and the h2s (h3s indented) in `{colors.ink-muted}`, each with a 6px mark slot; the current section is `{colors.primary-deep}` 600 with a `{colors.primary}` dot.

Below 1152px: Starlight `MobileTableOfContents` as a white bar (12px radius, ring and raised shadows, 44px tall) at the top of the sheet, sticky under the header: "Di halaman ini" (600) and the current section's name, truncated, with a chevron. Open, it lists the sections with the same marks.

![Contents bar open on a phone](screens/guide-toc-open-phone.png)

### Search dialog

![Search results](screens/search-results.png)

Starlight `Search` (Pagefind), styled in `myds.css`. White, `{rounded.xl}`, 720px wide, about 10vh from the top, over a `rgb(15 23 42 / 0.32)` backdrop; full screen below 800px. The input sits in a `{colors.field}` well (12px radius) with a search icon and "Kosongkan"; "Batal" sits outside it. Each result is a `{colors.field}` group (12px radius): page title (600), its "Bahagian: …" tag (12px, `{colors.ink-muted}`), then each matching heading (14px 600) with its excerpt (14px). Matches use `{colors.primary-tint}` with `{colors.ink}` 600. "Papar lebih banyak hasil" is a `{colors.field}` button.

### 404

![404](screens/notfound-default.png)

The shell with the sidebar, no contents column: the title "404" and the existing not-found text.

### Phone (below 800px)

![Step guide on a phone](screens/guide-default-phone.png)

Header: the lockup (crest 32px) and two 40px white icon buttons (search, menu). The sheet keeps 12px of desk around it, 14px corners, 24px/18px padding. h2 drops to 20px.

![Menu open](screens/guide-menu-open-phone.png)

Menu open: the sidebar fills the screen below the header on the desk; the menu button becomes a close button; "Buka MyBelanjawan" is a full-width 44px `button-primary` pinned at the foot of the menu.

## States

- **Default page:** `screens/guide-default.png`, `screens/guide-default-phone.png`.
- **Long content:** a page with several procedures and many screenshots scrolls inside the sheet; the sidebar and contents stay sticky. Long Malay titles and headings wrap with balanced lines and break long words rather than overflow (`screens/guide-default-phone.png`, `screens/semakan-default-phone.png`).
- **Long sidebar:** every group open, long page names wrapping with the bullet on the first line: `screens/guide-long-nav.png`.
- **Callouts present:** `screens/semakan-default.png`.
- **Contents bar open (below 1152px):** `screens/guide-toc-open-phone.png`.
- **Menu open (below 800px):** `screens/guide-menu-open-phone.png`.
- **Search, just opened:** the input only, focused, no results area. `screens/search-empty.png`.
- **Search, searching:** "Mencari semakan bro..." in the status line. `screens/search-searching.png`.
- **Search, results:** `screens/search-results.png`, `screens/search-results-phone.png`.
- **Search, no results:** "Tiada hasil untuk perolehan". `screens/search-zero.png`.
- **Not found:** `screens/notfound-default.png`.
- **Loading / error / no permission:** not applicable; the site is static and public.

## Copy

Existing strings are kept (`src/content/i18n/ms.json`, page content). New or changed strings:

| Where | Text |
| --- | --- |
| Peranan field label | Peranan |
| Peranan field value | the text after "Peranan:" in the page, unchanged |
| Steps label | Langkah |
| Breadcrumb | {section} · {group} … (sidebar labels, unchanged) |
| Outcome title | Outcome |
| Header search field | Cari |
| Header search hint | Ctrl K |
| Contents heading | Di halaman ini |
| Contents first item | Gambaran keseluruhan |
| Search input placeholder | Cari dalam panduan |
| Search clear | Kosongkan |
| Search cancel | Batal |
| Search status | [COUNT] hasil untuk [SEARCH_TERM] / Mencari [SEARCH_TERM]... / Tiada hasil untuk [SEARCH_TERM] |
| Search result tag | Bahagian: {section} |
| Search more | Papar lebih banyak hasil |
| Pagination | Sebelumnya / Seterusnya |
| App button | Buka MyBelanjawan |
| Menu button (closed / open) | Menu / Tutup menu |
| Skip link | Langkau ke kandungan |
| 404 title | 404 |
| 404 text | Halaman tidak dijumpai. Semak URL atau cuba gunakan bar carian. |

## Interactions

- **Keyboard:** the skip link is first in tab order. Then lockup, search field, app button, the sidebar in order (group summaries toggle with Enter/Space), the content, contents, pagination. Every focusable element shows the focus ring from `DESIGN.md` (no browser outline).
- **Search:** opens from the header field, the phone search button, or Ctrl/Cmd+K; focus goes to the input; Escape or "Batal" or a backdrop click closes it and returns focus to what opened it.
- **Contents:** the current-section mark follows scrolling (the heading nearest the top of the viewport, below the header). Clicking an entry scrolls to it with the header offset; on the bar, choosing an entry closes the bar.
- **Phone menu:** the menu button toggles it and its label (Menu / Tutup menu); Escape closes it; the page behind doesn't scroll while it's open.
- **Header shadow:** appears once the page has scrolled at all.
- **Motion:** only colour, shadow and chevron rotation transitions (150–200ms); all off under `prefers-reduced-motion`.
- **Sizes:** three columns at 1152px and up; sidebar and sheet with the contents bar from 800px to 1151px; one column with the menu below 800px. Over about 1400px the three columns stay centred and the outer margins grow.

## Acceptance criteria

1. The page ground is `#f1f5f9`; only the reading sheet is white, with 16px corners and a soft shadow; no border lines between header, sidebar, sheet and contents.
2. At 1440px the sheet is 800px wide, the three columns are centred, and "Di halaman ini" sits 24px from the sheet.
3. Headings and body are Inter; only the "MyBelanjawan" wordmark is Poppins.
4. Body text is 16px with 1.65 line height and stops at 72ch; paragraphs are 20px apart and steps 16px apart.
5. Each h2 shows a letter tag (A, B, C…) that doesn't appear in the contents list or in search results.
6. "Peranan: X" renders as the Peranan field and "Langkah:" as the Langkah label on every procedure page; the page's markdown is unchanged.
7. Step numbers sit in tiles in a margin column, and each step's text starts on one vertical line.
8. In a step, the term to act on (e.g. **Kemaskini**) shows as a grey chip; a bold opening phrase (Rumusan) does not.
9. Screenshots in steps span the content width (max 1000px) with 12px corners.
10. `---` between procedures shows no line.
11. Outcome, Pra-syarat and other callouts match `DESIGN.md` › Callouts.
12. The sidebar shows the five sections with icons and bold titles, items indented under them, bullets on pages inside groups, and the current page as a white pill with blue text and a blue dot.
13. The breadcrumb shows the page's sidebar section and group above the title.
14. "Di halaman ini" marks the current section with a blue dot while scrolling; below 1152px it is the collapsible bar at the top of the sheet.
15. Below 800px the menu button opens the full-screen sidebar with "Buka MyBelanjawan" at its foot.
16. Search matches `screens/search-*.png` in all four states, keeps the "Bahagian" tag, and opens with Ctrl/Cmd+K.
17. Every page works by keyboard alone, with a visible focus ring on each focusable element.
18. Text contrast passes WCAG 2.2 AA everywhere.
19. `/start/*` pages use the same shell and content styles with their own short sidebar.

## Out of scope

- Content, sidebar order, routes and i18n strings other than those in Copy.
- A dark theme.
- New MDX components (Steps, Tabs).
- Real Pagefind excerpts: the prototype's are sample text.

## Open questions

None.
