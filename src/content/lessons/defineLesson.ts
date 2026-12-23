import type { ExternalLink, LessonContent } from '../../types/lesson';
import { LESSONS } from '../modules';

export const EDITION_NOTE =
  'Written for DJUCED 6.9 and the Inpulse 300 MK2. DJUCED calls its free version simply "DJUCED"; DJUCED PRO is a paid extra that this course does not need.';

/** A shorter way to write a lesson. Ids and the prerequisite come from its number. */
interface LessonDraft {
  objective: string;
  minutes: number;
  why: string;
  explanation: readonly string[];
  terms: readonly string[];
  /** [control id, what to notice] */
  controls: readonly (readonly [string, string])[];
  /** [where to look, then details] */
  djuced: readonly [string, ...string[]];
  /** [introduction, then steps] */
  demo: readonly [string, ...string[]];
  video?: ExternalLink;
  tracks: number;
  setup: string;
  steps: readonly string[];
  safety?: string;
  links?: readonly ExternalLink[];
  hear: string;
  /** [problem, fix] */
  mistakes: readonly (readonly [string, string])[];
  /** [question, options, position of the right answer, explanation] */
  quiz: readonly (readonly [string, readonly string[], number, string])[];
  done: readonly string[];
  note?: string;
  sources: readonly string[];
}

export function defineLesson(number: string, draft: LessonDraft): LessonContent {
  const key = number.replace('.', '-');
  const lessonId = `lesson-${key}`;
  const previous = LESSONS[LESSONS.findIndex((lesson) => lesson.id === lessonId) - 1];
  const [location, ...details] = draft.djuced;
  const [intro, ...demoSteps] = draft.demo;
  return {
    lessonId,
    objective: draft.objective,
    estimatedMinutes: draft.minutes,
    prerequisites: previous ? [previous.id] : [],
    why: draft.why,
    explanation: draft.explanation,
    termIds: draft.terms,
    controls: draft.controls.map(([controlId, note]) => ({ controlId, note })),
    djuced: { location, details },
    demonstration: { intro, steps: demoSteps, ...(draft.video && { video: draft.video }) },
    practice: {
      setup: draft.setup,
      tracks: draft.tracks,
      steps: draft.steps,
      ...(draft.links && { links: draft.links }),
      ...(draft.safety && { safety: draft.safety }),
    },
    listenFor: draft.hear,
    mistakes: draft.mistakes.map(([problem, fix]) => ({ problem, fix })),
    quiz: draft.quiz.map(([prompt, options, answer, explanation], index) => ({
      kind: 'choice',
      id: `q-${key}-${String.fromCharCode(97 + index)}`,
      prompt,
      options,
      answer,
      explanation,
    })),
    completion: draft.done,
    versionNote: draft.note ? `${EDITION_NOTE} ${draft.note}` : EDITION_NOTE,
    sourceIds: draft.sources,
  };
}
