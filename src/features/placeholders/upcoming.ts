export interface UpcomingContent {
  title: string;
  intro: string;
  planned: readonly string[];
  milestone: number;
}

/** Honest stand-ins for sections that later milestones build. Remove each as it ships. */
export const UPCOMING = {
  practice: {
    title: 'Practice sessions',
    intro: 'Guided exercises to do in DJUCED, with a checklist you tick off yourself.',
    planned: ['Practical checklists', 'Quizzes you can retry', 'Saved progress'],
    milestone: 6,
  },
  settings: {
    title: 'Settings',
    intro: 'Your preferences and information about this app.',
    planned: ['Manage your saved progress', 'About DECK SCHOOL and its sources'],
    milestone: 6,
  },
} as const satisfies Record<string, UpcomingContent>;
