
# Technical Architecture

## 1. Recommended stack

- React
- TypeScript (strict)
- Vite
- React Router
- CSS Modules or plain CSS with design tokens
- Lucide React icons
- Vitest + React Testing Library
- Playwright for key end-to-end flows
- IndexedDB for local audio blobs
- localStorage for small preferences and progress
- Optional PWA plugin after core features are stable

Do not add a backend in V1.

## 2. High-level structure

```text
src/
  app/
    App.tsx
    router.tsx
    providers/
  components/
    layout/
    ui/
    lesson/
    controller/
    track-library/
    quiz/
  features/
    dashboard/
    curriculum/
    controller-guide/
    practice-library/
    progress/
    glossary/
  content/
    modules.ts
    lessons/
    glossary.ts
    controller-controls.ts
  data/
    storage/
      localStorage.ts
      indexedDb.ts
    validation/
  hooks/
  styles/
    tokens.css
    global.css
  types/
  test/
```

## 3. Data model

### Module
```ts
type ModuleStatus = "locked" | "available" | "in-progress" | "completed";

interface LearningModule {
  id: string;
  number: number;
  title: string;
  description: string;
  estimatedMinutes: number;
  prerequisites: string[];
  lessonIds: string[];
}
```

### Lesson
```ts
interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  objective: string;
  estimatedMinutes: number;
  prerequisites: string[];
  sections: LessonSection[];
  controllerControlIds: string[];
  quizIds: string[];
  sourceIds: string[];
}
```

### Practice track
```ts
interface PracticeTrack {
  id: string;
  fileName: string;
  displayName: string;
  fileType: string;
  fileSizeBytes: number;
  durationSeconds?: number;
  bpm?: number;
  musicalKey?: string;
  bpmSource: "user-entered" | "analysis" | "unknown";
  addedAt: string;
}
```

Never label BPM or key as calculated unless an actual tested analysis algorithm produced it.

### Progress
```ts
interface UserProgress {
  completedLessonIds: string[];
  completedModuleIds: string[];
  currentLessonId?: string;
  quizAttempts: Record<string, number>;
  practicalChecks: Record<string, boolean>;
  updatedAt: string;
}
```

## 4. Four-track enforcement

Create one service as the only entry point for track mutations.

```ts
const MAX_PRACTICE_TRACKS = 4;

function canAddTrack(currentCount: number): boolean {
  return currentCount < MAX_PRACTICE_TRACKS;
}
```

Also enforce at the persistence boundary. UI-only validation is insufficient.

Acceptance cases:
- 0 -> add -> 1
- 3 -> add -> 4
- 4 -> add -> blocked
- 4 -> replace existing slot -> remains 4
- 4 -> remove -> 3
- Reload -> still no more than 4

Store File objects/blobs in IndexedDB, not localStorage. Provide clear permission/error handling.

## 5. Audio and DJUCED boundary

V1 does not connect to DJUCED or control the controller. The app can:
- Play an optional local preview of an imported track.
- Display track metadata entered by the user.
- Explain what to do in DJUCED.
- Offer a practice timer and self-checklist.

The app must not claim to read DJUCED's BPM, deck state, cue state, or controller MIDI events.

Potential V2 research:
- Web MIDI API support varies by browser and permission model.
- A local desktop companion could be considered for deeper integration.
- Any integration must be optional, tested on Windows 11, and never required to complete lessons.

## 6. Routing

Suggested routes:
- `/` dashboard
- `/learn` curriculum
- `/learn/:moduleId`
- `/lesson/:lessonId`
- `/controller`
- `/controller/:controlId`
- `/practice-library`
- `/practice`
- `/glossary`
- `/settings`

## 7. Persistence

- localStorage: progress, current lesson, settings.
- IndexedDB: user-selected audio files and optional artwork.
- Provide export/import of progress JSON in a later milestone.
- Do not send tracks to a server.

## 8. GitHub Pages

Use Vite `base` configuration compatible with repository path deployment. Configure GitHub Actions to:
1. Checkout repository.
2. Install dependencies using lockfile.
3. Run lint.
4. Run typecheck.
5. Run tests.
6. Build.
7. Deploy `dist/` to GitHub Pages.

Document repository settings needed to enable Pages.

## 9. Quality gates

Every milestone should pass:
- `npm run lint`
- `npm run typecheck`
- `npm run test`
- `npm run build`

No milestone is complete if the app cannot build.
