export interface QuizQuestion {
  id: string;
  prompt: string;
  options: readonly string[];
  /** Position of the right answer in `options`. */
  answer: number;
  explanation: string;
}

export interface ExternalLink {
  label: string;
  url: string;
}

/** Everything a lesson teaches. Titles and order live in content/modules.ts. */
export interface LessonContent {
  lessonId: string;
  objective: string;
  estimatedMinutes: number;
  /** Lesson ids to finish first. */
  prerequisites: readonly string[];
  why: string;
  explanation: readonly string[];
  termIds: readonly string[];
  /** Ids from content/controls.ts, with what to notice about each in this lesson. */
  controls: readonly { controlId: string; note: string }[];
  djuced: { location: string; details: readonly string[] };
  demonstration: { intro: string; steps: readonly string[]; video?: ExternalLink };
  practice: {
    setup: string;
    /** How many practice tracks the exercise uses. Never more than four. */
    tracks: number;
    steps: readonly string[];
    /** Pages the learner needs open to follow the steps. */
    links?: readonly ExternalLink[];
    safety?: string;
  };
  listenFor: string;
  mistakes: readonly { problem: string; fix: string }[];
  quiz: readonly QuizQuestion[];
  /** Things the learner confirms for themselves. */
  completion: readonly string[];
  versionNote: string;
  sourceIds: readonly string[];
}
