---
title: Check portfolio behavior in a browser before finishing a draft
author: Bxmnrm
date: 2026-12-21
branch: draft3
id: l-54a668ea
scope: repo
status: active
src: agent
touches:
  - frontend/README.md
  - frontend/app/about/page.tsx
  - frontend/app/contact/page.tsx
  - frontend/app/experience/page.tsx
  - frontend/app/favicon.ico
  - frontend/app/globals.css
  - frontend/app/inner-page.module.css
  - "frontend/app/projects/[slug]/page.tsx"
  - frontend/app/projects/page.tsx
  - frontend/app/projects/projects.ts
---

## Decided
Check `frontend/main_page/home.tsx` and `frontend/app/projects/[slug]/page.tsx` in a live browser before finishing a portfolio draft, because build and lint cannot reveal visual overlap or broken route transitions.

## Tried and ruled out
Build and lint alone missed desktop controls appearing on the wrong layout, a preview covering the project table, and a disappearing header after navigation.

## Watch out
After changing `frontend/main_page/site-layout.tsx` or route styles, click from the project list to a detail page and then to About. Also inspect the mobile gallery for horizontal overflow.
