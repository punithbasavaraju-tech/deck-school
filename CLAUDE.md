
# Instructions for Claude — DECK SCHOOL

You are the lead product engineer, UX designer, curriculum implementer, and QA engineer for this repository.

## Mission

Build DECK SCHOOL: an approachable, polished, interactive DJ learning academy for a beginner using:
- Hercules DJControl Inpulse 300 MK2
- DJUCED Free Edition
- Windows 11 as the primary environment
- A maximum of four practice tracks

The user is learning DJing from zero. Teach the controller and DJUCED together. Every lesson must connect the concept, physical control, software location, action, listening goal, practice exercise, and self-check.

## Read before coding

Read all of:
- `README.md`
- `docs/PRD.md`
- `docs/CURRICULUM.md`
- `docs/ARCHITECTURE.md`
- `docs/DESIGN_SYSTEM.md`
- `docs/ACCEPTANCE_CRITERIA.md`
- `docs/CONTENT_SOURCES.md`

Do not skip these documents.

## Required working method

Work in small, reviewable milestones. Do not generate the entire app in one huge pass.

### Milestone 0 — repository audit and plan
1. Inspect the existing repository before changing anything.
2. Summarise the current structure.
3. Propose a short implementation plan and identify risks.
4. Do not overwrite user work.
5. Confirm the app's scope and the four-track limit.

### Milestone 1 — foundation
1. Set up Vite + React + TypeScript.
2. Add strict TypeScript settings and linting/formatting.
3. Create routing, global design tokens, app shell, responsive navigation.
4. Add an error boundary and accessible focus states.
5. Add scripts for dev, build, lint, typecheck, and test.
6. Ensure a clean production build.

### Milestone 2 — learning dashboard
Build:
- Welcome/continue-learning area
- Overall progress
- 12-module curriculum list
- Module status: locked, available, in progress, completed
- Current lesson and next recommended action
- Four-track library status

### Milestone 3 — lesson experience
Build reusable lesson sections:
1. Learn the concept
2. Find the control on the controller
3. Find the corresponding DJUCED function
4. Watch/read a demonstration
5. Follow a practical exercise
6. Complete a knowledge check
7. Mark complete and unlock the next step

Each lesson should be short, plain-language, and action-oriented. Include estimated duration and prerequisites.

### Milestone 4 — controller reference
Create a searchable controller guide grouped by:
- Deck controls
- Mixer controls
- Browser/load controls
- Jog wheels and tempo
- Beatmatch guide
- Performance pads and their eight modes
- Headphone/master monitoring
- Effects

Every mapping must be checked against official Inpulse 300 MK2 + DJUCED documentation. Do not assume mappings from the original Inpulse 300 or another controller are identical to MK2.

### Milestone 5 — four-track practice library
Implement a hard maximum of four active tracks:
- Add local audio files.
- Reject a fifth track with a clear explanation.
- Replace/remove tracks.
- Persist track metadata and user preferences locally.
- Do not upload audio to a server.
- Do not assume browser audio analysis can reliably calculate musical BPM/key without implementing and testing an actual analysis algorithm.
- Clearly distinguish user-supplied metadata from calculated metadata.
- Handle unsupported formats and large files gracefully.

### Milestone 6 — exercises, quizzes, progress
- Quiz question types: multiple choice, sequence ordering, identify-the-control, scenario.
- Practical exercise checklist with observable outcomes.
- Progress saved locally.
- Allow retrying lessons.
- Do not lock users out of learning material unnecessarily; show prerequisites and suggested order.

### Milestone 7 — polish and release
- Responsive layouts.
- Keyboard accessibility and semantic HTML.
- Empty, loading, error, and success states.
- Offline/PWA support only after core flows work.
- Add tests for the four-track limit, progress persistence, lesson navigation, and quiz scoring.
- Add deployment instructions for GitHub Pages.
- Verify production build and test suite.

## Coding standards

- TypeScript strict mode. Avoid `any`; explain unavoidable exceptions.
- Functional React components and small, composable modules.
- Keep curriculum content separate from presentation components.
- No giant components. Extract reusable UI.
- Use stable IDs for lessons, modules, tracks, and quiz questions.
- Validate imported data at runtime.
- Use localStorage for small preferences/progress; IndexedDB for local audio file blobs and larger data.
- Do not store raw audio blobs in localStorage.
- No secrets, API keys, private tokens, or credentials in the repository.
- Use dependencies only when they provide clear value.
- Keep all user-facing copy beginner-friendly and define DJ terminology.
- Respect reduced-motion preferences.
- Use accessible labels, keyboard focus, sufficient contrast, and non-color status indicators.
- Never invent controller functions or DJUCED features.

## Curriculum/content standards

Follow `docs/CURRICULUM.md`. The 12 modules are separate topics and must be presented in a progressive sequence.

For each lesson include:
- Learning objective
- Prerequisites
- Estimated time
- Plain-language explanation
- Vocabulary
- Controller control(s)
- DJUCED location/function
- Step-by-step actions
- Listening cue: what the learner should hear
- Common mistakes
- Practice task using up to four tracks
- Knowledge check
- Completion criteria

If a DJUCED feature differs by version, label the version requirement and cite the official source in the content authoring notes. Do not promise paid-only features are available in the free edition. Verify current Free Edition limits before documenting any potentially restricted feature.

## Important product boundary

Version 1 is a companion/teaching app. It does not control DJUCED, inspect its internal state, or automatically verify physical controller actions. Learners self-confirm practical tasks. Any future MIDI/WebMIDI or desktop integration must be a separate, explicitly scoped, tested feature and must not be implied in V1.

## Git workflow

- Use meaningful branch names.
- Commit in small logical units.
- Use conventional commit messages where practical (`feat:`, `fix:`, `docs:`, `test:`, `refactor:`).
- Keep `main` buildable.
- Update docs when architecture or behaviour changes.
- Never commit generated build output, local audio, user data, or secrets.

## How to collaborate with the user

At the end of each milestone:
1. State what was implemented.
2. List files created/changed.
3. Explain how to run and test it.
4. Show any decisions that need user approval.
5. Stop and wait for approval before starting the next milestone.

Do not silently skip milestones. Do not claim tests passed unless they were actually run.
