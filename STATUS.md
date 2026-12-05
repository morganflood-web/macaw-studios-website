# Macaw Studios website — Status

**Started:** 2026-12-04  
**Goal:** Leave Squarespace. Replica of https://www.macawstudios.com/ on Next.js + Vercel, with admin for releases/projects.

## Decision
- 1:1 replica of public pages
- Drop orphan `/videos` and `/mike-rita` (not in nav, last updated 2020)
- Admin panel required (releases, projects, contacts)
- Visual identity stays Macaw (white catalogue, Dosis/Roboto) — **not** the comedian-site template look
- Stack/process from comedian-website-builder skill: Next.js 15, Neon, Vercel, Cursor
- Preview on `*.vercel.app` first. Do not touch macawstudios.com DNS until Morgan signs off
- Do not cancel Squarespace until DNS cutover is done

## Current
- Content inventory + 33 images staged in this folder
- Cursor prompt written: `CURSOR-BUILD-PROMPT.md`
- **Blocked on:** Morgan opening Cursor on the Mac (code is not generated via API)

## Next
1. Open this folder in Cursor
2. Paste / follow `CURSOR-BUILD-PROMPT.md`
3. Share Vercel preview URL
4. Morgan reviews vs live Squarespace site
5. Only then: DNS + cancel Squarespace
