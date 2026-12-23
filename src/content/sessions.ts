export interface PracticeSession {
  id: string;
  title: string;
  goal: string;
  minutes: number;
  /** The module that teaches what the session needs. */
  moduleId: string;
  /** How many practice tracks it uses. Never more than four. */
  tracks: number;
  steps: readonly string[];
  /** Results that a learner can see, hear or count. */
  results: readonly string[];
}

/** One guided session for each module, to do at the controller. */
export const SESSIONS: readonly PracticeSession[] = [
  {
    id: 'session-hands',
    title: 'Find your way without looking',
    goal: 'Your hands reach the main controls by themselves.',
    minutes: 5,
    moduleId: 'module-01',
    tracks: 0,
    steps: [
      'Touch play and CUE on Deck A. Then do the same on Deck B.',
      'Touch the outer ring of each jog wheel, then the top of the jog wheel.',
      'Move both tempo faders up and down, then leave them in the middle.',
      'Touch LOW, MID and HIGH on both decks and return them to the centre.',
      'Look away from the controller for one minute. Name a control, touch it, then check.',
    ],
    results: [
      'I touched ten controls in a row without a mistake.',
      'All knobs are back in the centre.',
    ],
  },
  {
    id: 'session-load',
    title: 'Load, listen and play',
    goal: 'Get a track from the list to the speakers with no surprise.',
    minutes: 8,
    moduleId: 'module-02',
    tracks: 2,
    steps: [
      'Lower both channel faders.',
      'Turn the browser knob to choose a track.',
      'Press LOAD on Deck A.',
      'Press the headphone button of Deck A and press play. Only you hear it.',
      'Raise the channel fader of Deck A slowly.',
      'Do it all again on Deck B while Deck A plays.',
    ],
    results: [
      'Both decks played, and there was no sudden loud sound.',
      'I heard Deck B in my headphones before it reached the speakers.',
    ],
  },
  {
    id: 'session-count',
    title: 'Count and catch the change',
    goal: 'Know where you are in the music without looking at the screen.',
    minutes: 8,
    moduleId: 'module-03',
    tracks: 1,
    steps: [
      'Press play on Deck A and turn away from the screen.',
      'Tap the beat with your hand for 30 seconds.',
      'Count 1, 2, 3, 4 out loud for one minute.',
      'Count bars on your fingers. Say "now" when the music changes.',
      'Write down how many bars passed between two changes.',
    ],
    results: [
      'I stayed with the beat for one minute.',
      'I said "now" on at least three real changes.',
    ],
  },
  {
    id: 'session-four-tracks',
    title: 'Get your four tracks ready',
    goal: 'Four tracks that you know and can trust.',
    minutes: 15,
    moduleId: 'module-04',
    tracks: 4,
    steps: [
      'Load the first track on Deck A.',
      'Compare the BPM in DJUCED with your own count for 15 seconds.',
      'Look at the grid in DJUCED. The lines sit on the kick drums at the start and at the end.',
      'Write down the energy of the track from 1 to 5.',
      'Do the same with the other three tracks.',
      'Put the four tracks in an order that builds up, and write it down.',
    ],
    results: [
      'All four tracks have a checked BPM and grid.',
      'I have an order for my four tracks on paper.',
    ],
  },
  {
    id: 'session-start',
    title: 'Start on the one',
    goal: 'Start a track exactly when you want it.',
    minutes: 10,
    moduleId: 'module-05',
    tracks: 2,
    steps: [
      'Find the first kick on Deck B with the jog wheel and press CUE.',
      'Press play on Deck A and raise its channel fader.',
      'Count 1, 2, 3, 4 with Deck A.',
      'Press play on Deck B exactly on the "one".',
      'Listen for ten seconds. Then press CUE on Deck B to go back.',
      'Repeat ten times and count your clean starts.',
    ],
    results: [
      'At least six of my ten starts were clean.',
      'My cue point has no gap before the kick.',
    ],
  },
  {
    id: 'session-beatmatch',
    title: 'Beatmatch: with arrows, then by ear',
    goal: 'Match two tracks, then trust your ears.',
    minutes: 15,
    moduleId: 'module-06',
    tracks: 2,
    steps: [
      'Press BEATMATCH GUIDE so that the arrows are on. Keep SYNC off on both decks.',
      'Press play on Deck A, then start Deck B on a "one".',
      'Move the tempo fader of Deck B until both tempo arrows are off.',
      'Nudge the outer ring of Deck B until both arrows under the jog wheel are off.',
      'Listen to the match for 30 seconds and correct any drift.',
      'Press BEATMATCH GUIDE again to switch the arrows off.',
      'Move the tempo fader of Deck B away, then match it again by ear.',
    ],
    results: [
      'The kicks sounded like one for at least 30 seconds.',
      'I matched the tracks once without the arrows.',
    ],
  },
  {
    id: 'session-levels',
    title: 'Keep it out of the red',
    goal: 'Two tracks, equally loud, with a clean sound.',
    minutes: 8,
    moduleId: 'module-07',
    tracks: 2,
    steps: [
      'Play the loudest part of Deck A and set its GAIN. Its meter stays green.',
      'Do the same on Deck B.',
      'Fade Deck B in with its channel fader and watch the master meter.',
      'Lower Deck A over 16 bars.',
      'Do it again with the crossfader. Then return it to the middle.',
    ],
    results: ['The master meter never reached red.', 'Both tracks sounded equally loud.'],
  },
  {
    id: 'session-bass-swap',
    title: 'The bass swap',
    goal: 'Hand the bass from one track to the other on the "one".',
    minutes: 10,
    moduleId: 'module-08',
    tracks: 2,
    steps: [
      'Play Deck A. Match Deck B in your headphones.',
      'Turn LOW down on Deck B.',
      'Raise the channel fader of Deck B.',
      'Count to the start of the next phrase.',
      'On the "one", turn LOW down on Deck A and turn LOW up on Deck B.',
      'Fade out Deck A.',
      'Return every EQ knob to the centre.',
    ],
    results: [
      'Only one bass line was up at any time.',
      'The swap landed on a "one".',
      'All EQ knobs are back in the centre.',
    ],
  },
  {
    id: 'session-transitions',
    title: 'One short mix, one long mix',
    goal: 'The same two tracks, mixed in 60 seconds and in two minutes.',
    minutes: 15,
    moduleId: 'module-09',
    tracks: 2,
    steps: [
      'Prepare Deck B in your headphones: match it and set it to its first "one".',
      'Start Deck B as a new phrase begins on Deck A.',
      'Raise Deck B, swap the bass and fade out Deck A within 60 seconds.',
      'Set both decks back to where you started.',
      'Make the same mix again, but take two minutes. Change one small thing every eight bars.',
      'Write down which one sounded better, and why.',
    ],
    results: [
      'I finished both mixes without stopping.',
      'The new track started on a phrase both times.',
      'I wrote down one thing to improve.',
    ],
  },
  {
    id: 'session-pads',
    title: 'Three pad tricks',
    goal: 'Jump, roll and skip without losing the beat.',
    minutes: 12,
    moduleId: 'module-10',
    tracks: 1,
    steps: [
      'Press HOT CUE and save a "one" on pad 1.',
      'Play the track and press pad 1 on a "one". The beat carries on.',
      'Press LOOP. Hold pad 5 for four beats and let go on the "one".',
      'Hold SHIFT and press SAMPLER to open Beat Jump.',
      'Press pad 8 on a "one" to skip eight beats.',
      'Press HOT CUE to go back to the safe mode.',
    ],
    results: ['I made each move three times in time.', 'The HOT CUE button is lit at the end.'],
  },
  {
    id: 'session-effects',
    title: 'One echo, one scratch',
    goal: 'Use a little, at the right moment.',
    minutes: 10,
    moduleId: 'module-11',
    tracks: 1,
    steps: [
      'Turn MASTER down a little before you start.',
      'Turn DEPTH down on Deck A. Hold SHIFT and press FX ON until you see an echo.',
      'Press FX ON on the last bar of a phrase and raise DEPTH.',
      'Press FX ON again on the "one".',
      'Hold SHIFT. If SLIP is not lit, press it to switch Vinyl mode on.',
      'Touch the top of the jog wheel and move it forward and back with the beat for 30 seconds.',
    ],
    results: ['The echo stopped exactly on a "one".', 'My scratch stayed in time for 30 seconds.'],
  },
  {
    id: 'session-set',
    title: 'Your four-track set',
    goal: 'Play four tracks and three transitions from start to end.',
    minutes: 25,
    moduleId: 'module-12',
    tracks: 4,
    steps: [
      'Set EQ and filters on both decks to the centre, with the crossfader in the middle.',
      'Load your first two tracks: one on Deck A and one on Deck B.',
      'Start the recording in DJUCED, if your version has it, then play the first track.',
      'Make your first transition. Match by hand and swap the bass.',
      'Load the third track on Deck A and prepare it in your headphones.',
      'Make your second and third transitions in the same way.',
      'Listen to the recording and write down one thing to improve.',
    ],
    results: [
      'I played four tracks without stopping.',
      'I matched every track by hand.',
      'I made a bass swap.',
      'The master meter never reached red.',
      'I wrote down one thing to improve.',
    ],
  },
];

export function findSession(id: string | undefined): PracticeSession | undefined {
  return SESSIONS.find((session) => session.id === id);
}
