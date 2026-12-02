# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Officers in Malaysian ministries and agencies who prepare, review and monitor the annual budget in the MyBelanjawan app: preparers and activity heads (Penyedia / Ketua Aktiviti), reviewers at program, ministry, BRO and PBN level, and system admins. They usually have the app open in another tab. They reach a page from search or the sidebar, follow its numbered steps against the screenshots, and check the "Outcome" to confirm they got it right. Most read on desktop at work, some on phones.

## Product Purpose

The official user guide (Panduan Pengguna) for MyBelanjawan, the Ministry of Finance's budget preparation system. It explains how to log in and set up 2FA, administer users and budget structures, prepare the performance framework, OE and DE estimates, generate documents, and monitor outcomes. It succeeds when an officer can finish a task in the app without needing help.

## Positioning

It is the single authoritative, step-by-step reference for one government system, written in Bahasa Melayu and organised by role and budget phase. It mirrors the app's own terms and screens.

## Operating Context

- It is read alongside the live app (https://app.mybelanjawan.gov.my), which every page header links to ("Buka MyBelanjawan").
- Pages follow a fixed pattern: an h2 per procedure, then a "Peranan:" line, "Langkah:" with numbered steps and inline screenshots, and an Outcome callout. Procedures are separated by rules.
- Search (Pagefind) is a main way in. Results carry a "Bahagian" tag because some page titles repeat across sections (OE and DE "Semakan BRO").
- `/start/*` serves the login and 2FA pages as a standalone section for first-time users.

## Capabilities and Constraints

- A static site built with Astro + Starlight and served by nginx in Docker/Kubernetes. Content is MDX in `src/content/docs/docs/`, and the sidebar is defined by hand in `astro.config.mjs`.
- The UI language is Bahasa Melayu only (`src/content/i18n/ms.json`).
- Light theme only.
- The styling follows MYDS (Malaysia Government Design System) and the MyBelanjawan app (`../budgetmaster`).
- It replaces an earlier Fumadocs/Next.js site, which `main` still holds. The Starlight site lives on `v2`.

## Brand Commitments

- The Jata Negara crest, with the lockup "MyBelanjawan / Panduan Pengguna".
- MYDS primary blue #2563eb, with Inter for body text and Poppins for display headings (shared with the app).
- The "Buka MyBelanjawan" primary button in the header.
- An official government voice: plain, instructional Bahasa Melayu.

## Evidence on Hand

- App screenshots in `src/content/docs/docs/images/` and in each section's `images/` folder.
- A video guide page (`video-panduan-pengguna`).
- There are no testimonials, metrics or third-party claims, and none should be invented.

## Product Principles

1. Get the officer through the task: steps, screenshots and the outcome come first, and nothing competes with them.
2. Match the app's words and screens exactly, so the guide and the system read as one product.
3. Be official without being cold: it carries a government identity, but long reading should be calm.
4. Make it findable: search and the sidebar must tell apart pages with the same name.

## Accessibility & Inclusion

WCAG 2.2 AA. Long Bahasa Melayu words and headings must wrap cleanly, and it must stay fully usable by keyboard and screen reader.
