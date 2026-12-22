---
title: Remove Information and keep Contact as a standalone page
author: Bxmnrm
date: 2026-12-22
branch: draft3
id: l-04eb4f71
scope: repo
status: active
replaces: l-b83afa25
src: agent
touches:
  - frontend/app/about/page.tsx
  - frontend/app/contact/page.tsx
  - frontend/app/experience/page.tsx
  - frontend/app/globals.css
  - frontend/app/inner-page.module.css
  - "frontend/app/projects/[slug]/page.tsx"
  - "frontend/app/projects/[slug]/project.module.css"
  - frontend/app/projects/page.tsx
  - frontend/app/skills/page.tsx
  - frontend/main_page/home.module.css
---

## Decided
Keep `frontend/main_page/site-layout.tsx` limited to Skills, Experience, and Contact plus the Bam home link, because the user explicitly asked to remove Information. `frontend/app/contact/page.tsx` is a standalone page, and `frontend/app/about/page.tsx` redirects there to keep old URLs usable. Skills and Experience remain separate.

## Tried and ruled out
The previous Information page repeated contact navigation because Contact linked to its anchor; that combined format was rejected.

## Watch out
Keep the shared dark theme and mobile poster carousel. Do not invent an email or social URL because the user has not supplied contact details.
