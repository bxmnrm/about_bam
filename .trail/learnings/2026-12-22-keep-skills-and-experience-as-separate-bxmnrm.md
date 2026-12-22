---
title: Keep Skills and Experience as separate portfolio pages
author: Bxmnrm
date: 2026-12-22
branch: draft3
id: l-b83afa25
scope: repo
status: active
replaces: l-581daa58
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
Keep the shared dark header in `frontend/main_page/site-layout.tsx` and the home work index, but give `frontend/app/skills/page.tsx` and `frontend/app/experience/page.tsx` their own pages, because the user explicitly prefers keeping Skills and Experience separate. `frontend/app/about/page.tsx` retains the biography and Contact; the separate Projects overview and Contact route still redirect.

## Tried and ruled out
Merging Skills and Experience inside Information was too condensed for the user's preferred portfolio structure. Do not reintroduce duplicate desktop bottom links or the mobile dock from `frontend/main_page/home.tsx`.

## Watch out
Preserve the shared dark palette, intentional light covers, and mobile poster carousel. No actual contact address has been supplied.
