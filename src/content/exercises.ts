import type { ExerciseSpec } from '../features/exercises/exerciseSpec';

const TRACK_PARTS = ['Intro', 'Main part', 'Breakdown', 'Drop', 'Outro'];
const TRACK_SHAPE = [4, 7, 3, 10, 5];

const order = (
  intro: string,
  items: readonly string[],
  success: string,
  levels?: readonly number[],
): ExerciseSpec => ({ kind: 'order', intro, items, success, ...(levels && { levels }) });

const choose = (
  intro: string,
  options: readonly string[],
  prompts: readonly (readonly [string, number, string])[],
  shape?: readonly number[],
): ExerciseSpec => ({
  kind: 'choose',
  intro,
  options,
  prompts: prompts.map(([ask, answer, why]) => ({ ask, answer, why })),
  ...(shape && { shape }),
});

const SCREEN = ['Top bar', 'Waveforms', 'Deck', 'Mixer', 'Browser'];

/** The on-screen exercise for each lesson, by lesson number. */
const BY_NUMBER: Readonly<Record<string, ExerciseSpec>> = {
  '1.1': order(
    'Follow the sound. Tap each one in the order the music passes through it.',
    [
      'DJUCED plays the file on your laptop',
      'USB cable',
      'The controller',
      'Speaker cable',
      'Your speakers',
    ],
    'That is the path. If you hear nothing, check it in this order.',
  ),
  '1.2': order(
    'Two decks take turns. Tap the moves in order.',
    [
      'Deck A plays to the room',
      'Load the next track on Deck B',
      'Prepare Deck B in the headphones',
      'Bring Deck B in',
      'Fade Deck A out',
      'Load a new track on Deck A',
    ],
    'That loop is the whole job of a DJ.',
  ),
  '1.3': { kind: 'mixer', task: 'tour' },
  '1.4': { kind: 'cue', task: 'behaviour' },
  '1.5': { kind: 'mixer', task: 'phones' },
  '1.6': order(
    'Tap the setup steps in a safe order.',
    [
      'Install the driver and DJUCED',
      'Connect the speaker cable, with the speakers off',
      'Plug in your headphones',
      'Plug in the USB cable',
      'Open DJUCED',
      'Turn the speakers on, low',
    ],
    'Speakers go on last, so nobody hears a loud thump.',
  ),
  '2.1': choose('Where in DJUCED would you look?', SCREEN, [
    ['You want to pick a new song.', 4, 'The browser along the bottom holds your music.'],
    ['You want to show the Record panel.', 0, 'The top bar shows and hides panels.'],
    ['You want to see a loud part coming.', 1, 'The waveform is a picture of the sound.'],
    ['You want to see whether LOW is in the centre.', 3, 'The mixer on screen follows your knobs.'],
  ]),
  '2.2': order(
    'Tap the steps for loading a track safely on Deck B.',
    [
      'Lower the Deck B channel fader',
      'Turn the browser knob to the track',
      'Press the right LOAD button',
      'Press play on Deck B',
      'Raise the channel fader slowly',
    ],
    'Fader first, music last. Do it this way every time.',
  ),
  '2.3': choose(
    'This is a whole track, from left to right. Tall means loud.',
    TRACK_PARTS,
    [
      ['Tap the loudest part.', 3, 'The tallest block is the loudest.'],
      ['Tap the quietest part.', 2, 'The breakdown is the shortest block.'],
      [
        'The track is nearly over. Which part are you in?',
        4,
        'The outro is the last block on the right.',
      ],
    ],
    TRACK_SHAPE,
  ),
  '2.4': choose(
    'Find the track. Which part of the browser helps?',
    ['Search box', 'Explorer', 'All Songs', 'Column title'],
    [
      ['You know part of the title.', 0, 'Type it, and the list shows only matches.'],
      [
        'The file is on your laptop but not in DJUCED yet.',
        1,
        'Explorer shows every folder on your laptop.',
      ],
      ['You want to sort by BPM.', 3, 'Click the BPM column title to sort.'],
      ['You want to see everything you have imported.', 2, 'All Songs is your DJUCED library.'],
    ],
  ),
  '2.5': { kind: 'mixer', task: 'phones' },
  '2.6': order(
    'Make a playlist. Tap the steps in order.',
    [
      'Open Playlists in the browser',
      'Click +',
      'Name it "DECK SCHOOL practice"',
      'Add your two tracks',
      'Load a track from it',
    ],
    'Now your practice tracks are always one click away.',
  ),
  '3.1': { kind: 'tap', goal: 'beat', intro: 'Start the music. Tap along with the kick drum.' },
  '3.2': {
    kind: 'tap',
    goal: 'one',
    intro: 'Count 1, 2, 3, 4 with the lights. Tap only on "one".',
  },
  '3.3': {
    kind: 'tap',
    goal: 'one',
    intro:
      'Each "one" starts a new bar. Hide the lights, count bars, and tap at the start of each.',
  },
  '3.4': {
    kind: 'tap',
    goal: 'bpm',
    bpm: 128,
    intro: 'How fast is this track? Tap every kick drum, and your taps will tell you.',
  },
  '3.5': {
    kind: 'tap',
    goal: 'phrase',
    intro: 'A sound joins or leaves every four bars. Tap the moment that happens.',
  },
  '3.6': choose(
    'Name the parts of this track.',
    TRACK_PARTS,
    [
      [
        'Tap the part where only drums play at the start.',
        0,
        'The intro gives you room to mix in.',
      ],
      ['Tap the part where the drums drop away.', 2, 'That is the breakdown.'],
      ['Tap the part where everything comes back.', 3, 'That is the drop.'],
      ['Where would you bring in the next track?', 4, 'The outro is simple, so there is space.'],
    ],
    TRACK_SHAPE,
  ),
  '4.1': choose(
    'Which of these would you choose to practise with?',
    [
      '124 BPM house, drum intro',
      'Live rock song, speed drifts',
      'Piano ballad, no drums',
      '122 BPM house, drum outro',
    ],
    [
      ['Pick a good first practice track.', 0, 'A steady beat and a drum intro make it easy.'],
      ['Pick the track that goes with it.', 3, 'Close in BPM and style, with space at the end.'],
      ['Which one has no beat to match?', 2, 'Without drums, there is nothing to line up.'],
    ],
  ),
  '4.2': order(
    'Tap the import steps in order.',
    [
      'Put your four files in one folder',
      'Find the folder in Explorer',
      'Right-click the folder',
      'Choose "Import to Song Library"',
      'Check all four in All Songs',
    ],
    'The folder stays where it is from now on.',
  ),
  '4.3': {
    kind: 'tap',
    goal: 'bpm',
    bpm: 124,
    intro: 'DJUCED says 62 BPM. Is it right? Tap along and find out.',
  },
  '4.4': { kind: 'grid' },
  '4.5': order(
    'Build the energy. Tap from the calmest track to the strongest.',
    ['Soft Morning', 'Side Street', 'Night Bus', 'Main Room'],
    'The set now grows from start to finish.',
    [1, 2, 4, 5],
  ),
  '4.6': choose(
    'A relaxed 122 BPM track is playing. What comes next?',
    ['123 BPM, a little stronger', '122 BPM, very sleepy', '150 BPM, very hard'],
    [
      ['You want to lift the energy gently.', 0, 'Close in speed and one step stronger.'],
      ['You want to calm the room down.', 1, 'The same speed, with less energy.'],
      ['Which one would be a shock?', 2, 'Both the speed and the energy jump.'],
    ],
  ),
  '5.1': {
    kind: 'tap',
    goal: 'one',
    intro: 'Pretend this button is play. Press it exactly on "one".',
  },
  '5.2': { kind: 'cue', task: 'behaviour' },
  '5.3': { kind: 'cue', task: 'precise' },
  '5.4': { kind: 'pads', mode: 'empty' },
  '5.5': {
    kind: 'tap',
    goal: 'one',
    intro:
      'Find the "one" by ear: the bass note changes there. Hide the lights as soon as you can.',
  },
  '5.6': order(
    'Tap the routine for getting Deck B ready.',
    [
      'Channel fader down',
      'Load the track',
      'Headphone button on',
      'Check the start on pad 1',
      'Return to the cue point and wait',
    ],
    'Say it out loud until you know it by heart.',
  ),
  '6.1': {
    kind: 'beatmatch',
    bpmB: 124,
    nudgeOnly: true,
    intro: 'Both decks are at 124 BPM, but the beats do not meet. Nudge Deck B until they do.',
  },
  '6.2': {
    kind: 'beatmatch',
    bpmB: 127,
    arrows: true,
    intro: 'Deck B is too fast. Move its fader up to slow it down, then nudge the beats together.',
  },
  '6.3': {
    kind: 'beatmatch',
    bpmB: 124,
    nudgeOnly: true,
    arrows: true,
    intro: 'The speeds match already. Use only the outer ring, in small nudges.',
  },
  '6.4': {
    kind: 'beatmatch',
    bpmB: 121,
    arrows: true,
    intro: 'Follow the red arrows. First beside the tempo fader, then under the jog wheel.',
  },
  '6.5': {
    kind: 'beatmatch',
    bpmB: 124.4,
    intro: 'Deck B keeps slipping. Listen for the double hit, then fix the speed and the position.',
  },
  '6.6': {
    kind: 'beatmatch',
    bpmB: 122.5,
    waves: false,
    numbers: false,
    intro: 'No pictures and no numbers. Match Deck B by ear.',
  },
  '6.7': {
    kind: 'beatmatch',
    bpmB: 128,
    numbers: false,
    intro: 'The whole job by hand: speed first, then position, then hold it.',
  },
  '7.1': { kind: 'mixer', task: 'fade' },
  '7.2': { kind: 'mixer', task: 'crossfade' },
  '7.3': { kind: 'mixer', task: 'gain' },
  '7.4': { kind: 'mixer', task: 'meters' },
  '7.5': { kind: 'mixer', task: 'clipping' },
  '7.6': { kind: 'mixer', task: 'phones' },
  '8.1': { kind: 'mixer', task: 'bands' },
  '8.2': { kind: 'mixer', task: 'bass' },
  '8.3': { kind: 'mixer', task: 'space' },
  '8.4': { kind: 'mixer', task: 'swap' },
  '8.5': { kind: 'mixer', task: 'filter' },
  '8.6': { kind: 'mixer', task: 'cuts' },
  '9.1': { kind: 'mixer', task: 'transition' },
  '9.2': {
    kind: 'tap',
    goal: 'phrase',
    intro: 'Press exactly when a new phrase begins, as if you were starting Deck B.',
  },
  '9.3': { kind: 'mixer', task: 'transition' },
  '9.4': { kind: 'mixer', task: 'blend' },
  '9.5': { kind: 'mixer', task: 'cut' },
  '9.6': choose(
    'Choose the change that fits.',
    ['Long blend', 'Cut into the drop', 'Start in the breakdown'],
    [
      ['Keep the energy steady.', 0, 'Nobody notices the moment it changed.'],
      ['Give the room a sudden lift.', 1, 'A cut into a drop raises the energy at once.'],
      ['Let people breathe.', 2, 'A quiet part lowers the energy gently.'],
    ],
  ),
  '9.7': {
    kind: 'beatmatch',
    bpmB: 125.5,
    waves: false,
    intro: 'The mix has slipped. Rescue it quickly: fix the speed, then nudge.',
  },
  '10.1': choose(
    'Which button opens the mode?',
    ['HOT CUE', 'LOOP', 'SLICER', 'SAMPLER'],
    [
      ['Play a short sound over the track.', 3, 'SAMPLER is mode 4.'],
      ['Repeat a tiny piece while you hold a pad.', 1, 'LOOP is mode 2, Loop Roll.'],
      ['Jump by exact beats. Hold SHIFT and press...', 3, 'SHIFT with SAMPLER opens Beat Jump.'],
      [
        'Play a hot cue at other pitches. Hold SHIFT and press...',
        0,
        'SHIFT with HOT CUE opens Toneplay.',
      ],
      ['Go back to the safe mode.', 0, 'Always end on HOT CUE.'],
    ],
  ),
  '10.2': { kind: 'pads', mode: 'hotCue' },
  '10.3': { kind: 'pads', mode: 'loopRoll' },
  '10.4': { kind: 'pads', mode: 'slicer' },
  '10.5': { kind: 'pads', mode: 'sampler' },
  '10.6': { kind: 'pads', mode: 'toneplay' },
  '10.7': { kind: 'pads', mode: 'padFx' },
  '10.8': { kind: 'pads', mode: 'slicerLoop' },
  '10.9': { kind: 'pads', mode: 'beatJump' },
  '11.1': { kind: 'fx', task: 'taste' },
  '11.2': { kind: 'fx', task: 'amount' },
  '11.3': { kind: 'fx', task: 'dryWet' },
  '11.4': { kind: 'mixer', task: 'filterMix' },
  '11.5': {
    kind: 'tap',
    goal: 'scratch',
    intro: 'A baby scratch is forward, back, forward, back. Tap once on every beat.',
  },
  '11.6': { kind: 'fx', task: 'moment' },
  '12.1': order(
    'Plan a set. Tap the decisions in order.',
    [
      'What should people feel at the end?',
      'Which four tracks?',
      'In which order?',
      'Where does each one start and end?',
      'How do you change between them?',
    ],
    'Those five answers are your set plan.',
  ),
  '12.2': order(
    'Shape a set: start gently, grow, peak, then settle.',
    ['Opening: energy 2', 'Build: energy 3', 'Peak: energy 5', 'Finish: energy 4'],
    'It grows, peaks and settles.',
    [2, 3, 5, 4],
  ),
  '12.3': choose(
    'Find the exit points in this track.',
    TRACK_PARTS,
    [
      [
        'Tap the best place to leave if you have time to play it all.',
        4,
        'The outro is made for it.',
      ],
      ['Tap an early exit, for a short set.', 2, 'The breakdown is calm, so a new track fits.'],
      [
        'Tap the part you should never talk over with another drop.',
        3,
        'Let the drop have its moment.',
      ],
    ],
    TRACK_SHAPE,
  ),
  '12.4': { kind: 'pads', mode: 'empty' },
  '12.5': order(
    'The rhythm of a set. Tap the moves in order.',
    [
      'Load the next track',
      'Prepare it in the headphones',
      'Wait for the exit point',
      'Make the transition',
      'Reset EQ, filter and fader',
    ],
    'Repeat that three times, and you have played a set.',
  ),
  '12.6': order(
    'Record without surprises. Tap the steps in order.',
    [
      'Check that the master is out of the red',
      'Record a 20-second test',
      'Listen to the test',
      'Record the whole set',
      'Listen back tomorrow',
    ],
    'The short test saves you from losing a good set.',
  ),
  '12.7': choose(
    'You are listening to your recording. What kind of problem is it?',
    ['Timing', 'Phrasing', 'Levels'],
    [
      [
        'You hear a double kick drum, like a gallop.',
        0,
        'The beats are not together. Go back to Module 6.',
      ],
      ['The new track is suddenly much louder.', 2, 'Match the gain before the mix.'],
      [
        'The beats match, but the drop lands in the middle of a verse.',
        1,
        'Start the new track on a phrase.',
      ],
      ['The bass is muddy for a whole minute.', 2, 'Two bass lines at once. Swap the bass.'],
    ],
  ),
  '12.8': {
    kind: 'beatmatch',
    bpmB: 120.5,
    waves: false,
    numbers: false,
    intro: 'Final warm-up. Match Deck B by ear, with no help at all.',
  },
};

export function findExercise(lessonId: string): ExerciseSpec | undefined {
  return BY_NUMBER[lessonId.replace('lesson-', '').replace('-', '.')];
}
