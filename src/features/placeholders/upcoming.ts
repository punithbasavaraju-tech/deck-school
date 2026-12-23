import { MAX_PRACTICE_TRACKS } from '../../config/product';

export interface UpcomingContent {
  title: string;
  intro: string;
  planned: readonly string[];
  milestone: number;
}

const maxTracks = String(MAX_PRACTICE_TRACKS);

/** Honest stand-ins for sections that later milestones build. Remove each as it ships. */
export const UPCOMING = {
  learn: {
    title: 'Learning path',
    intro: 'Twelve modules, in order, from your first look at the controller to your own DJ set.',
    planned: ['All 12 modules with their status', 'Your current lesson and what to do next'],
    milestone: 2,
  },
  module: {
    title: 'Module',
    intro: 'Each module covers one topic in short, separate lessons.',
    planned: ['The lessons in this module', 'How long they take and what to do first'],
    milestone: 3,
  },
  lesson: {
    title: 'Lesson',
    intro: 'Each lesson teaches one skill, then has you practise it.',
    planned: [
      'The idea in plain language',
      'Where to find it on the controller and in DJUCED',
      'Practice steps, what you should hear and a quick check',
    ],
    milestone: 3,
  },
  controller: {
    title: 'Controller guide',
    intro: 'Look up any control on the Inpulse 300 MK2 and learn when to use it.',
    planned: [
      'A labelled controller diagram',
      'Search by control name',
      'Links to related lessons',
    ],
    milestone: 4,
  },
  library: {
    title: 'Practice library',
    intro: `Keep a small set of up to ${maxTracks} tracks to practise with.`,
    planned: [
      `${maxTracks} track slots, and never more than ${maxTracks}`,
      'Add, replace and remove your own audio files',
      'Files stay on your device and are never uploaded',
    ],
    milestone: 5,
  },
  practice: {
    title: 'Practice sessions',
    intro: 'Guided exercises to do in DJUCED, with a checklist you tick off yourself.',
    planned: ['Practical checklists', 'Quizzes you can retry', 'Saved progress'],
    milestone: 6,
  },
  glossary: {
    title: 'Glossary',
    intro: 'Plain-language meanings for DJ words such as beat, phrase, cue and gain.',
    planned: ['Every term used in the lessons', 'Search'],
    milestone: 3,
  },
  settings: {
    title: 'Settings',
    intro: 'Your preferences and information about this app.',
    planned: ['Manage your saved progress', 'About DECK SCHOOL and its sources'],
    milestone: 6,
  },
} as const satisfies Record<string, UpcomingContent>;
