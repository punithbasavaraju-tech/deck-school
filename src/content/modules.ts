import type { LearningModule, LessonSummary } from '../types/learning';

interface ModuleSource {
  title: string;
  outcome: string;
  lessons: readonly string[];
}

/**
 * Titles and outcomes from docs/CURRICULUM.md, in teaching order. Ids come from the
 * position and are saved in learners' progress, so add new lessons at the end of a module.
 */
const SOURCE: readonly ModuleSource[] = [
  {
    title: 'Know Your Equipment',
    outcome: "Identify the controller's main sections and connect it safely.",
    lessons: [
      'What a DJ controller does',
      'Deck A and Deck B',
      'Mixer section: gain, EQ, filter, channel faders',
      'Jog wheels, tempo faders, cue and play',
      'Browser, load controls, headphones and master output',
      'Connect the Inpulse 300 MK2 to Windows 11',
    ],
  },
  {
    title: 'DJUCED Fundamentals',
    outcome: 'Navigate the two-deck interface confidently.',
    lessons: [
      'The DJUCED workspace',
      'Load a track to Deck A and Deck B',
      'Waveforms and track position',
      'Browser and library',
      'Audio outputs and monitoring',
      'Save a simple practice playlist',
    ],
  },
  {
    title: 'Music Fundamentals',
    outcome: 'Understand the rhythmic structure that makes mixing possible.',
    lessons: [
      'Pulse and beat',
      'Counting 1–2–3–4',
      'Bars and 4/4 time',
      'BPM: beats per minute',
      'Musical phrases: 8, 16 and 32 bars as common patterns, not universal rules',
      'Intro, breakdown, drop, outro and outro mix points',
    ],
  },
  {
    title: 'Prepare Your Music',
    outcome: 'Build and maintain a four-track practice library.',
    lessons: [
      'Choose four suitable practice tracks',
      'Import music into DJUCED',
      'Analyse tracks and inspect BPM',
      'Understand beatgrids',
      'Organise tracks by energy and compatibility',
      'Select the next track intentionally',
    ],
  },
  {
    title: 'Cue Points and Track Navigation',
    outcome: 'Start tracks from intentional positions.',
    lessons: [
      'Play and pause',
      'Cue button: temporary cue behaviour',
      'Set and return to a cue point',
      'Hot Cues and pad Mode 1',
      'Find the first downbeat',
      'Prepare a track before bringing it into the mix',
    ],
  },
  {
    title: 'Tempo and Manual Beatmatching',
    outcome: 'Match two tracks without depending on Sync.',
    lessons: [
      'What BPM matching does and does not do',
      'Tempo/pitch fader',
      'Jog wheel platter versus outer ring',
      'Beatmatch Guide LEDs',
      'Correct a track that is early or late',
      'Match by ear with visual help reduced',
      'Manual beatmatching without Sync',
    ],
  },
  {
    title: 'Mixer Fundamentals',
    outcome: 'Control track levels cleanly.',
    lessons: [
      'Channel volume faders',
      'Crossfader',
      'Gain versus channel volume',
      'Deck and master VU meters',
      'Avoid clipping and distortion',
      'Headphone cueing and master monitoring',
    ],
  },
  {
    title: 'EQ and Filters',
    outcome: 'Create clean transitions using frequency balance.',
    lessons: [
      'Frequency bands: low, mid, high',
      'What the LOW knob changes',
      'What MID and HIGH change',
      'Bass swap during a transition',
      'Filter: low-pass and high-pass',
      'Avoid excessive EQ boosts',
    ],
  },
  {
    title: 'Mixing and Transitions',
    outcome: 'Perform smooth, phrase-aware transitions.',
    lessons: [
      'What makes a transition sound clean',
      'Match phrase beginnings',
      'Intro-to-outro mixing',
      'Long blend',
      'Short transition',
      'Energy and track selection',
      'Recover from a poor transition',
    ],
  },
  {
    title: 'Loops and Performance Pads',
    outcome: "Use the Inpulse 300 MK2's pad modes purposefully.",
    lessons: [
      'Pad layout and mode selection',
      'Mode 1: Hot Cue',
      'Mode 2: Loop Roll',
      'Mode 3: Slicer',
      'Mode 4: Sampler',
      'Shift + Mode 1: Toneplay',
      'Shift + Mode 2: Pad FX',
      'Shift + Mode 3: Slicer Loop',
      'Shift + Mode 4: Beat Jump',
    ],
  },
  {
    title: 'Effects and Scratching',
    outcome: 'Use effects and basic scratching intentionally.',
    lessons: [
      'What an effect does',
      'FX selection and amount',
      'Dry/wet control',
      'Filter as a transition tool',
      'Jog-wheel touch and scratch basics',
      'Timing, restraint and musical context',
    ],
  },
  {
    title: 'Build and Perform a DJ Set',
    outcome: 'Plan, perform, record and review a coherent beginner set.',
    lessons: [
      'Plan a set with four tracks',
      'Arrange tracks by energy',
      'Choose transition points',
      'Prepare cue points',
      'Perform a 10-minute set',
      'Record and review',
      'Diagnose timing, phrasing and level problems',
      'Final practical assessment',
    ],
  },
];

const moduleId = (number: number) => `module-${String(number).padStart(2, '0')}`;

export const MODULES: readonly LearningModule[] = SOURCE.map((source, index) => {
  const number = index + 1;
  const id = moduleId(number);
  return {
    id,
    number,
    title: source.title,
    outcome: source.outcome,
    prerequisites: number === 1 ? [] : [moduleId(number - 1)],
    lessons: source.lessons.map((title, lessonIndex) => {
      const position = `${String(number)}.${String(lessonIndex + 1)}`;
      return { id: `lesson-${position.replace('.', '-')}`, moduleId: id, number: position, title };
    }),
  };
});

export const LESSONS: readonly LessonSummary[] = MODULES.flatMap((module) => module.lessons);

export function findModule(id: string | undefined): LearningModule | undefined {
  return MODULES.find((module) => module.id === id);
}

export function findLesson(id: string | undefined): LessonSummary | undefined {
  return LESSONS.find((lesson) => lesson.id === id);
}
