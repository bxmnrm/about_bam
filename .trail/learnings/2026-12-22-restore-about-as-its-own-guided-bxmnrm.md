---
title: Restore About as its own guided introduction page
author: Bxmnrm
date: 2026-12-22
branch: draft3
id: l-1068c475
scope: repo
status: active
replaces: l-04eb4f71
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
Restore an independent About route at `frontend/app/about/page.tsx` with a link in `frontend/main_page/site-layout.tsx`, because the user wants a dedicated place to introduce herself and explicit Thai writing guides for filling it in later. Skills, Experience, and Contact remain standalone pages.

## Tried and ruled out
Removing About left no dedicated introduction page. Combining Contact into About previously duplicated navigation.

## Watch out
Keep About focused on background, interests, work approach, and career goals rather than repeating the Skills and Experience lists. The Thai text is a drafting guide, not a finished biography. Maintain the shared dark theme.
