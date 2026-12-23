# DECK SCHOOL — DJ Learning App

**Open the app: https://punithbasavaraju-tech.github.io/deck-school/**

A step-by-step learning companion for the **Hercules DJControl Inpulse 300 MK2** and **DJUCED Free Edition**.

## Product goal

Teach a complete beginner to understand DJ fundamentals and confidently perform a coherent two-deck mix, using no more than **four practice tracks** at a time.

The app was built in milestones. The foundation, the learning dashboard, all 79 lessons with pictures, mixing examples you can hear and on-screen exercises, the controller guide, the glossary, a practice library for your own tracks, guided practice sessions, settings and offline use are in place.

## Read these files first

1. `CLAUDE.md` — mandatory build instructions and working method.
2. `docs/PRD.md` — product requirements and scope.
3. `docs/CURRICULUM.md` — the 12-module learning programme.
4. `docs/ARCHITECTURE.md` — recommended technical design.
5. `docs/DESIGN_SYSTEM.md` — visual language and components.
6. `docs/ACCEPTANCE_CRITERIA.md` — definition of done.
7. `docs/CONTENT_SOURCES.md` — authoritative controller/software references.

## Non-negotiable product constraints

- Target hardware: Hercules DJControl Inpulse 300 MK2.
- Target software: DJUCED Free Edition. Verify lesson details against the current DJUCED version and official documentation.
- Practice library: **maximum four active tracks**. Enforce this in the UI and data layer.
- Beginner-first: explain jargon before using it.
- Lessons are separate, ordered topics with clear prerequisites.
- Teach manual skills. Do not make Sync the default answer to beatmatching.
- Do not bundle copyrighted music. Users import their own legally obtained files or use official royalty-free DJReady Tracks.
- The app is a learning companion. Do not claim it controls DJUCED or reads controller state unless a separately tested integration is implemented.
- Desktop-first responsive web app; usable on tablet and mobile.
- GitHub-ready, typed, tested, accessible, documented.

## Quick start

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

| Command                 | What it does                                      |
| ----------------------- | ------------------------------------------------- |
| `npm run dev`           | Start the app for development                     |
| `npm run check`         | Run formatting, lint, type, test and build checks |
| `npm run build`         | Create the release build in `dist/`               |
| `npm run preview`       | Serve the release build locally                   |
| `npm run build:preview` | Create a hosted review copy in `preview-dist/`    |

Progress and decisions are recorded in `docs/MILESTONES.md`. To put the app online, follow `docs/DEPLOYMENT.md`.
