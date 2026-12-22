---
title: Keep the portfolio navigation minimal and use one dark theme
author: Bxmnrm
date: 2026-12-22
branch: draft3
id: l-581daa58
scope: repo
status: active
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
Use one dark header in `frontend/main_page/site-layout.tsx` and only the work index, case studies, and `frontend/app/about/page.tsx`, because the separate Projects, Skills, Experience and Contact screens duplicated either the homepage navigation or bio sections. Old URLs redirect to the consolidated pages.

## Tried and ruled out
Separate mobile dock and desktop bottom links in `frontend/main_page/home.tsx` repeated header links, so they were removed.

## Watch out
Preserve the intentional light covers and mobile poster carousel. Contact details are not yet provided, so do not invent an email address.
