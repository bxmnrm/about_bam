---
title: Keep portfolio interactions silent
author: Bxmnrm
date: 2026-12-22
branch: draft3
id: l-982c63cd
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
  - frontend/app/projects/projects.ts
  - frontend/app/skills/page.tsx
---

## Decided
Keep the portfolio silent in `frontend/main_page/site-layout.tsx` because the user explicitly asked to undo the sound effects experiment. Remove its control and implementation rather than merely muting it.

## Tried and ruled out
The original synthesized click implementation in `frontend/main_page/interaction-sound.tsx` added a Sound toggle and was rejected by the user. No sound assets or audio dependency were needed or retained.

## Watch out
Do not reintroduce click or hover sounds unless the user requests them again. Preserve earlier About, Skills, Experience, Contact and project index changes.
