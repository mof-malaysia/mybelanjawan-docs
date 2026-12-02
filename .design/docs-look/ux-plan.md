# UX plan: docs-look (direction)

## Goal

Make the MyBelanjawan user guide calm and easy to read through long sessions, with a Fumadocs-style softness. It must still read as an official MYDS / MyBelanjawan tool. Only the look changes: no content, IA or routes change.

## Audience

Officers in ministries and agencies (Penyedia, Ketua Aktiviti, reviewers at program, ministry, BRO and PBN level, and admins) with the app open in another tab. They jump in from search or the sidebar, follow numbered steps against screenshots, and check the "Outcome". Most are on desktop at work, some on phones. The text is Bahasa Melayu, which runs to long words and long headings.

## Personality

**Calm, clear, official.** It should be soft on the eyes without being playful. The crest and MYDS blue carry the authority, and the softness comes from fewer lines, tinted surfaces and rounder shapes, not from extra colour.

## What must stay

- The Jata Negara crest and the "MyBelanjawan / Panduan Pengguna" lockup in the header.
- MYDS primary blue #2563eb; Inter for body text, Poppins for display headings.
- The "Buka MyBelanjawan" primary button in the header.
- Light theme only.
- Starlight's structure: header, left sidebar, content, "Di halaman ini", prev/next, Pagefind search, and the phone menu. The concepts restyle these; they don't replace them.

## References

- **Like:** Fumadocs: a borderless tinted sidebar, a wide content column, a slim table of contents close to the text with a thin active indicator, rounded cards and callouts, and a soft header.
- **Borrow from budgetmaster:** slate surfaces (background #F8FAFC, washed #F1F5F9, outline #E2E8F0), the floating shadow `0 6px 24px rgb(0 0 0 / .1)`, and rounded-lg nav items.
- **Dislike:** today's Starlight look: hairlines on every edge (header, sidebar, TOC), a narrow 45rem column with a wide gutter before the TOC, loose 1.75 line height, and hard `---` rules between procedures.

## The PM's suggestions, and my take

| Suggestion | Take |
| --- | --- |
| Widen the middle section | **Accept.** Content around 50–54rem instead of 45rem, but keep the line length readable (about 75–85 characters). Screenshots get the extra width. |
| Reduce vertical and horizontal lines | **Accept.** Drop the sidebar's right border and the TOC's left border, and soften or drop the header line. Turn `---` between procedures into space or a very faint divider. |
| Use curved edges | **Accept.** One radius scale (about 8/12/16px) across nav items, callouts, images, cards, search and code. |
| Reduce the right margin of "Di halaman ini" | **Accept.** A narrower TOC column that sits closer to the content, with less dead space on wide screens. |
| Reduce line spacing | **Partly.** Body 1.75 → about 1.6–1.65, with tighter gaps between list steps. Not lower, because long Malay sentences need the air. |

## Showcase screens

1. **Step guide:** `/docs/oe/dipohon` (Permohonan Peruntukan OE): h2 procedures, the "Peranan:" line, numbered steps with inline screenshots, Outcome callouts, dividers between procedures, "Di halaman ini", and prev/next.
2. **Overview:** `/docs/rumusan`: intro prose, numbered feature lists with bold leads, and phases.
3. **Search dialog:** Pagefind results with the "Bahagian" tag, highlighted matches, and the empty state.
4. **Phone (390px):** the header, the open menu with the sidebar, and the collapsed "Di halaman ini" bar.

## What the concepts should vary

All of them keep the identity above. They differ in:

- **Surface model:** a white page with a tinted sidebar (Fumadocs), an all-white page with lines only where needed, or a slate page with white "sheet" content.
- **How the active page and section show:** a tinted pill, a left indicator, or a weight change.
- **Density:** how far the line spacing and width go.

## Out of scope

- Content edits, IA and sidebar order, routes.
- A dark theme.
- New components, such as Steps or Tabs, that would mean rewriting the MDX. Styling the existing markdown is in.
- Writing the app's theme files: whoever builds it does that from `DESIGN.md`.
