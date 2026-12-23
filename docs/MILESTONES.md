# Milestone log

Each milestone is built, tested and approved before the next one starts.

## Milestone 0: audit and plan

The starter pack held the product documents, a dashboard mockup and a minimal React scaffold. It had no lint, format or test configuration, unpinned (`latest`) dependencies and a `tsconfig.node.json` that nothing referenced.

Scope is a teaching companion for the Inpulse 300 MK2 and DJUCED Free Edition, with no DJUCED or controller connection. The practice library never holds more than four tracks.

Main risks:

- MK2 control mappings and Free Edition limits must be checked against the official sources before any lesson or controller text is written (Milestones 3 and 4).
- The four-track limit must hold in the data layer as well as the screen (Milestone 5).

## Milestone 1: foundation (approved 2026-12-23)

Built: Vite, React and strict TypeScript; linting, formatting and tests; design tokens; all routes; navigation for laptop, tablet and phone; error screens; visible keyboard focus and a skip link. Sections that belong to later milestones say so instead of showing sample content.

Decisions:

- **Hash addresses** (`#/learn`). GitHub Pages cannot redirect unknown addresses to the app, so normal paths would break on refresh. Together with relative asset paths, the build works under any repository name.
- **TypeScript 6.0**, because typescript-eslint does not support version 7 yet.
- **`react-router`** replaces `react-router-dom`, which has no version 8 release.
- **Lighter secondary text** (`#b9b5ad`), because the specified `#8a8a8a` misses WCAG AA contrast on raised panels.
- **`MAX_PRACTICE_TRACKS`** lives in `src/config/product.ts` as the only definition of the limit.
- **Fonts are bundled**, so the app makes no outside requests.

Combining with the Drums app later: `AppRoutes` does not create its own router, so another React app can mount it beside its own routes. Nothing else has been built for this yet.

## Milestone 2: learning dashboard (approved 2026-12-23)

Built: a dashboard with the lesson to continue, the one after it, overall progress, all 12 modules with their status and the four practice-track slots; a learning path page listing all 79 lessons; a page for each module; and progress saved in the browser.

Lesson content, marking lessons complete (Milestone 3) and adding tracks (Milestone 5) are not built yet. Until then a learner's own progress moves only by opening lessons, and the track slots stay empty.

Decisions:

- **"Locked" is advice, not a barrier.** A module whose prerequisite is unfinished reads "Best after module 3" and can still be opened, following the CLAUDE.md rule against locking learners out unnecessarily.
- **Module completion is worked out from lessons** and not saved separately, so the two can never disagree. This drops `completedModuleIds` from the architecture document's progress shape.
- **No time estimates yet.** The curriculum document has none, so they arrive with the lesson content.
- **Sample learners exist only in the review copy** (`tools/preview`). The release build has no sample progress.

## Milestone 3, part 1: lesson experience and Module 1 (approved 2026-12-23)

Built: a reusable seven-step lesson page, retryable multiple-choice questions, self-confirmed completion that saves and leads to the next lesson, all six Module 1 lessons, and a searchable glossary. Modules 2 to 12 are listed as "Coming soon", as agreed: Module 1 sets the style first.

Decisions:

- **Completion depends on the self-check list, not on quiz answers.** Wrong answers can be retried and never block a learner.
- **Ticks and quiz answers are not saved until a lesson is complete.** Saving partial work belongs to Milestone 6.
- **Lesson times are estimates** and have not been timed with a learner.
- **The controller map shows sections, not exact positions.** Since part 2, the list under the map also says in words where each control sits, read from the manual's layout drawing.

Checked on 2026-12-23 against the official pages listed in `src/content/sources.ts`:

- On the MK2, moving the tempo fader up slows the track down.
- "DJUCED Free Edition" is now simply called DJUCED (version 6.9). DJUCED PRO is paid. The Preparation Playlist needs PRO, which matters for lesson 2.6.
- DJUCED needs a free account to download. The Hercules Windows driver does not support ARM processors.
- The Hercules video page covers importing music, beatmatching, EQ and filters, stems and scratching. Only lesson 1.3 has a matching video in Module 1.
- The USB port is on the back, beside the speaker output (from the layout drawing in the manual PDF).

## Milestone 3, part 2: Modules 2 to 12 (changed at review, see part 3)

Built: the remaining 73 lessons, in the style approved with Module 1, so all 79 lessons are written. Each control in a lesson now also says where it sits on the MK2. "Coming soon" and the "not written yet" page are gone.

Decisions:

- **`defineLesson` shortens lesson files.** It turns a compact draft into the same `LessonContent` shape as Module 1 and works out ids and prerequisites.
- **Four tracks at most in every lesson**, checked by a test. Module 4 builds the set of four; Module 12 uses the same four.
- **Manual loops are taught in lesson 10.3**, beside Loop Roll, because the curriculum has no lesson of their own and the Slicer needs an active loop.
- **Videos filmed on the original Inpulse 300 are labelled as such**, because its buttons differ from the MK2.

Still uncertain, and worded carefully in the lessons:

- No lesson has been tried on a real controller.
- Official documents disagree on the order of Toneplay pads 5 to 8 (lesson 10.6) and on what DEPTH and BEAT control (lessons 11.2 and 11.3). Learners are told to follow the screen.
- The DJUCED documents do not spell out how to add single tracks to a playlist (lesson 2.6), or what turning the jog wheel does without SHIFT while a track is paused (lessons 5.3 and 11.5).

## Milestone 3, part 3: pictures and follow-along exercises (approved 2026-12-23)

Asked for at review: the lessons were text only. Built, for all 79 lessons:

- **An original drawing of the MK2** with every control in place. It lights and zooms to the controls of the lesson. This is most of the diagram planned for Milestone 4.
- **"Find it" game:** the learner taps the named control on the drawing.
- **A simplified DJUCED drawing** that lights the area to look at.
- **Follow-along steps:** one step at a time with the control lit, the movement drawn, and a timer when the step has a length.
- **An on-screen exercise with sound** in each lesson: tapping, beatmatching, mixer, pads, effects, cue, beatgrid, ordering and choosing.

Decisions:

- **Exercises are simulations in the browser.** They do not read the controller or control DJUCED, and say so by ending with "now do it for real".
- **All exercise music is made in code** (`src/features/exercises/sound`). No recordings, nothing to license, and nothing plays before a tap.
- **Exercises never block completion** and their results are not saved. Saving belongs to Milestone 6.
- **Lesson pictures are read from the step text** (`readStep.ts`), with corrections in `src/content/stepPictures.ts`. Lesson exercises are listed in `src/content/exercises.ts`.
- **Word lists and common mistakes are folded away** to keep less text on the page.

Limits:

- The sound has been checked for running and reacting, not judged by ear.
- The DJUCED drawing is simplified, so positions can differ from the real window.
- Wireless headphones delay the sound. The timing exercises say so.

## Milestone 3, part 4: four course tracks and mixing examples (approved 2026-12-23)

Asked for at review: decide on four tracks, load them, and use them for audio examples in every topic.

- **Four original tracks**, composed in code by `tools/tracks` (`npm run tracks`, needs ffmpeg): Soft Morning (120 BPM), Side Street (122), Night Bus (124) and Main Room (126). All share one structure of 112 bars, and are in tune with each other once their speeds match.
- **They fill the four library slots.** Adding and replacing tracks is still Milestone 5.
- **A mixing example in every lesson** (`src/content/mixExamples.ts`), 126 versions in all. Many compare a good result with a mistake. The tracks are mixed live in the browser, and the waveforms, knobs and faders show what is happening.

Decisions:

- **The small mono copies in `src/content/tracks` are committed**, as an exception to the rule against audio files. That rule protects personal and licensed music, and these belong to the project. Full-quality stereo copies are made on request and are not committed.
- **One thing plays at a time.** Starting an exercise stops the example, and the other way round.

Checked by rendering all 126 versions: none is silent by accident, and only the three that teach distortion distort. Nobody has judged the music by ear yet.

## Milestone 4: controller guide (approved 2026-12-23)

- **A drawing you can tap.** Every part of the MK2 drawing opens an answer: what it does, where it is, when to use it, how, what SHIFT changes, and the lessons that teach it.
- **Search by name or by purpose**, such as "bass" or "headphones".
- **All controls in eight groups**, with the eight pad modes explained one by one.
- **"Test yourself"** reuses the find-it game with random controls.
- **Lessons link to the guide** from their picture of the controller.

Decisions:

- **The guide is one page with an address for each control** (`/controller/filter`). Opening controls does not fill the browser history.
- **USB, speaker output and headphone jack are grouped with headphone monitoring**, because CLAUDE.md names no group for them.
- **Content lives in `src/content/controlGuide.ts`**, checked on 2026-12-23 against the Hercules MK2 manual and the DJUCED MK2 mapping.

Uncertain, and said so in the guide: the two documents name the effect knobs differently, and disagree on the order of Toneplay pads 5 to 8. The guide has not been tried beside a real controller.

## Milestone 5: your own tracks (approved 2026-12-23)

- **Four slots that start with the course tracks.** Each can be replaced with a song from the device, emptied, or given its course track back.
- **A fifth track is refused** before anything is read or saved. Storage only has places for slots 1 to 4.
- **Every track plays in the library**, with its shape drawn as the slider to move through it.
- **Name, BPM and energy are the learner's own**, and labelled so. BPM can be tapped along to the music.
- **"Pick two to mix"** says what to load and how far to move Deck B's tempo fader.

Decisions:

- **Songs are kept in IndexedDB on the device** (`trackStorage.ts`) and never uploaded. `LibraryProvider` is the only way to change the library.
- **No automatic BPM or key.** Only the length and the shape of the sound are read from a file.
- **Lesson examples keep using the course tracks**, because their beats, bars and sections are known exactly.
- **Files up to 200 MB**, in any format that the browser can play. The shape is not drawn for songs over 15 minutes, to spare phones.
- **When the browser cannot save**, the change still works until the page closes, and the page says so.
- **`fake-indexeddb`** is a new test-only dependency.

## Milestone 6: practice sessions and progress (approved 2026-12-23)

- **Twelve practice sessions**, one per module, from 5 to 25 minutes. Each has pictured steps, timers and a list of results to tick. Two-deck sessions let the learner pick two tracks from the library.
- **Three new kinds of question**: tap the control on the drawing, put steps in order, and "what would you do?". Every lesson has one, 79 in all.
- **A quick quiz** of six questions. Wrong answers come back first, then new questions from finished lessons.
- **Ticks and answers are saved inside lessons**, and finished sessions are counted.
- **Settings**: progress totals, a code to move progress to another device, delete progress, remove own songs, and sources.

Decisions:

- **Nothing is locked.** Later sessions say "Easier after module N" and open anyway.
- **Results are the learner's own report.** The app says that it cannot hear them.
- **Progress moves as copied text**, because there are no accounts and no server. Songs are not in the code.
- **Old saved progress still loads.** The new fields are optional, and damaged ones are dropped.

Not tried beside a real controller.

## Milestone 7: polish and release (approved 2026-12-23)

- **Works without internet** after the first visit, and can be installed with its own icon. Settings can save the four course tracks ahead of time.
- **Updates wait for the learner.** A notice offers the new version, so a lesson is never interrupted.
- **Clear states**: a message while the app opens, one when JavaScript is off, and the "cannot save" warning now shows on every page.
- **Keyboard**: controls no longer hide behind the phone's bottom bar when reached with Tab.
- **Release**: a workflow that checks and deploys (`.github/workflows/deploy.yml`) and the steps in `docs/DEPLOYMENT.md`.

Decisions:

- **The offline worker is our own small file** (`tools/offline`), not a plugin, because it only needs a list of files and two caches.
- **Music is not downloaded on the first visit.** It is 9 MB, so it is saved when first played or when asked.
- **One JavaScript file**, about 225 kB compressed. Splitting it would add loading steps and gain little once the app is saved on the device.
- **The design mockups moved** from `public/design` to `docs/design`, so they are not put online with the app.

Online since 2026-12-23 at https://punithbasavaraju-tech.github.io/deck-school/. Not tried yet: a real phone and a real controller.
