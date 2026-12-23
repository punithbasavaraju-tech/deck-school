interface Question {
  id: string;
  prompt: string;
  explanation: string;
}

/** Choose one answer. A scenario first describes something that happens at the decks. */
export interface ChoiceQuestion extends Question {
  kind: 'choice' | 'scenario';
  situation?: string;
  options: readonly string[];
  /** Position of the right answer in `options`. */
  answer: number;
}

export interface OrderQuestion extends Question {
  kind: 'order';
  /** In the right order. */
  items: readonly string[];
}

/** Tap a control on the drawing. */
export interface ControlQuestion extends Question {
  kind: 'control';
  /** Drawn parts that count as right. */
  parts: readonly string[];
}

export type QuizQuestion = ChoiceQuestion | OrderQuestion | ControlQuestion;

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
