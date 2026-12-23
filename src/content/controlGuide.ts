import { findControl } from './controls';
import { LESSON_CONTENT } from './lessons';
import type { LessonSummary } from '../types/learning';
import { findLesson } from './modules';

export const GUIDE_GROUPS = [
  'Deck buttons',
  'Jog wheels and tempo',
  'Beatmatch guide',
  'Performance pads',
  'Mixer',
  'Browser and load',
  'Headphones and speakers',
  'Effects',
] as const;
export type GuideGroup = (typeof GUIDE_GROUPS)[number];

export interface GuideEntry {
  /** Used in the address, so keep it stable. */
  id: string;
  /** Id from controls.ts. */
  controlId: string;
  title: string;
  group: GuideGroup;
  /** Drawn parts, without the deck, when it is only some of the control's parts. */
  parts?: readonly string[];
  /** Where it is, when it differs from the whole control. */
  where?: string;
  does: string;
  when: string;
  how: readonly string[];
  /** What it does together with SHIFT: what to press, and the result. */
  shift?: readonly (readonly [press: string, result: string])[];
  /** Other words that a beginner may search for. */
  words: string;
  /** The lesson that teaches it best. */
  lesson: string;
}

type Mode = Pick<GuideEntry, 'id' | 'title' | 'does' | 'when' | 'how' | 'words' | 'lesson'> & {
  number: number;
  shift?: GuideEntry['shift'];
};

/** Modes 1 to 4 are the buttons alone. Modes 5 to 8 are the same buttons with SHIFT. */
function padMode({ number, title, how, ...rest }: Mode): GuideEntry {
  const button = ['HOT CUE', 'LOOP', 'SLICER', 'SAMPLER'][(number - 1) % 4] ?? '';
  const second = number > 4;
  return {
    ...rest,
    title: `Pad mode ${String(number)}: ${title}`,
    controlId: 'pads',
    group: 'Performance pads',
    where: `The ${button} button, above the pads`,
    parts: [
      ...(second ? ['shift'] : []),
      `mode${String(((number - 1) % 4) + 1)}`,
      ...Array.from({ length: 8 }, (_, index) => `pad${String(index + 1)}`),
    ],
    how: [
      second
        ? `Hold SHIFT and press ${button}. The button flashes.`
        : `Press ${button}. The button stays lit.`,
      ...how,
    ],
  };
}

/**
 * What each control does, read from the Hercules MK2 manual and the DJUCED MK2 mapping.
 * The groups follow CLAUDE.md, with USB and the outputs beside the headphone controls.
 */
export const CONTROL_GUIDE: readonly GuideEntry[] = [
  {
    id: 'play',
    controlId: 'play',
    title: 'Play/pause',
    group: 'Deck buttons',
    does: 'Starts the track, and pauses it when you press again.',
    when: 'To start a track on the "one".',
    how: ['Count 1, 2, 3, 4 with the playing track.', 'Press it exactly on the next "one".'],
    words: 'start stop transport',
    lesson: '5.1',
  },
  {
    id: 'cue',
    controlId: 'cue',
    title: 'CUE',
    group: 'Deck buttons',
    does: 'Marks a place in the track and takes you back to it.',
    when: 'To get a track ready at its first beat, or to stop and return to that place.',
    how: [
      'Track paused: press CUE to put the cue point here.',
      'Track playing: press CUE to stop and go back to the cue point.',
      'Hold CUE to hear the track from the cue point. Let go to return to it.',
    ],
    shift: [['SHIFT + CUE', 'Goes to the very start of the track and stops.']],
    words: 'marker start point return',
    lesson: '5.2',
  },
  {
    id: 'sync',
    controlId: 'sync',
    title: 'SYNC',
    group: 'Deck buttons',
    does: 'Matches the BPM of this deck to the other one for you.',
    when: 'Leave it off while you learn to beatmatch. You then hear and fix the difference yourself.',
    how: ['Press it to switch automatic matching on.', 'Press it again to switch it off.'],
    shift: [['SHIFT + SYNC', 'Makes this deck the master, the one the other deck follows.']],
    words: 'automatic bpm match master',
    lesson: '6.7',
  },
  {
    id: 'shift',
    controlId: 'shift',
    title: 'SHIFT',
    group: 'Deck buttons',
    does: 'Gives other buttons a second job while you hold it.',
    when: 'When you need the second job of a button, such as pad modes 5 to 8.',
    how: ['Hold SHIFT.', 'Press the other button.', 'Let both go.'],
    shift: [
      ['SHIFT + a mode button', 'Opens pad modes 5 to 8.'],
      ['SHIFT + a pad in Hot Cue mode', 'Deletes that hot cue.'],
      ['SHIFT + CUE', 'Goes to the start of the track.'],
      ['SHIFT + FX ON', 'Chooses the next effect.'],
      ['SHIFT + IN or OUT', 'Halves or doubles the loop.'],
      ['SHIFT + Q', 'Changes the range of the tempo fader.'],
      ['SHIFT + SLIP', 'Switches Vinyl mode, for scratching.'],
    ],
    words: 'second function combination',
    lesson: '10.1',
  },
  {
    id: 'loop',
    controlId: 'loop',
    title: 'Loop buttons: IN, OUT and ON',
    group: 'Deck buttons',
    does: 'Repeat a part of the track until you leave the loop.',
    when: 'To make an intro or outro longer, so you have more time to mix.',
    how: [
      'Press IN where the loop starts.',
      'Press OUT where it ends. It now repeats.',
      'Or hold IN to make a loop of four beats at once.',
      'Press ON to leave the loop.',
      'To adjust it, press IN or OUT while it repeats and turn the jog wheel.',
    ],
    shift: [
      ['SHIFT + IN', 'Makes the loop half as long.'],
      ['SHIFT + OUT', 'Makes the loop twice as long.'],
      ['SHIFT + ON', 'Puts the start of the beatgrid at the play head.'],
    ],
    words: 'repeat loop on in out',
    lesson: '10.3',
  },
  {
    id: 'quantize',
    controlId: 'quantize',
    title: 'Q (Quantize)',
    group: 'Deck buttons',
    does: 'Makes an action wait for the next beat of the beatgrid.',
    when: 'For hot cues and loops that should land on the beat. Switch it off to practise your own timing.',
    how: ['Press Q to switch it on.', 'Press a hot cue or loop. It happens on the next beat.'],
    shift: [['SHIFT + Q', 'Changes the range of the tempo fader, such as 6% or 8%.']],
    words: 'quantise grid snap timing tempo range scale',
    lesson: '5.1',
  },
  {
    id: 'slip',
    controlId: 'slip',
    title: 'SLIP',
    group: 'Deck buttons',
    does: 'Keeps the track moving silently in the background while you loop, scratch or jump.',
    when: 'When you want to play around and then return to where the song would have been.',
    how: [
      'Press SLIP to switch it on.',
      'Make a loop or a scratch, then stop.',
      'The track carries on as if nothing had happened.',
    ],
    shift: [['SHIFT + SLIP', 'Switches Vinyl mode on or off. Vinyl mode is needed to scratch.']],
    words: 'vinyl scratch mode background',
    lesson: '11.5',
  },

  {
    id: 'jog-wheel',
    controlId: 'jog-wheel',
    title: 'Jog wheel: the top',
    group: 'Jog wheels and tempo',
    parts: ['jogTop'],
    where: 'The large flat surface of the wheel',
    does: 'Stops the track while you touch it, and scratches when you move it. Vinyl mode must be on, which is the normal setting.',
    when: 'To scratch. Keep off it when you only want to line up beats.',
    how: [
      'Hold SHIFT. If SLIP is lit, Vinyl mode is on.',
      'Put a finger on the top while the track plays.',
      'Move it forward and back.',
    ],
    shift: [['SHIFT + turn, track paused', 'Moves very quickly through the track.']],
    words: 'platter scratch vinyl touch',
    lesson: '6.3',
  },
  {
    id: 'jog-ring',
    controlId: 'jog-wheel',
    title: 'Jog wheel: the outer ring',
    group: 'Jog wheels and tempo',
    parts: ['jogRing'],
    where: 'The edge of the wheel',
    does: 'Speeds the track up or slows it down for as long as you turn.',
    when: 'To push a track back into place when the beats have drifted apart.',
    how: [
      'Touch only the edge.',
      'Turn clockwise if the track is late.',
      'Turn counterclockwise if it is early.',
    ],
    shift: [['SHIFT + turn, track paused, Vinyl mode on', 'Moves very quickly through the track.']],
    words: 'nudge bend edge align beats',
    lesson: '6.3',
  },
  {
    id: 'tempo-fader',
    controlId: 'tempo-fader',
    title: 'Tempo fader',
    group: 'Jog wheels and tempo',
    does: 'Sets the speed of the track. Up is slower and down is faster.',
    when: 'To give two tracks the same BPM.',
    how: [
      'Move it up to slow down, or down to speed up.',
      'Stop when both decks show the same BPM.',
      'In the middle, a green light shows that the track is at its original speed.',
    ],
    shift: [['SHIFT + Q', 'Changes how far the fader reaches, from 6% to 100%.']],
    words: 'pitch fader bpm speed slider',
    lesson: '6.2',
  },

  {
    id: 'beatmatch-guide',
    controlId: 'beatmatch-guide',
    title: 'BEATMATCH GUIDE',
    group: 'Beatmatch guide',
    does: 'Switches the red guide arrows on or off. There are four on each deck.',
    when: 'While you learn to beatmatch. Switch it off later to train your ears.',
    how: [
      'Press it to switch the arrows on.',
      'Follow the arrows beside the tempo fader first.',
      'Then follow the arrows under the jog wheel.',
    ],
    words: 'red arrows lights led help',
    lesson: '6.4',
  },
  {
    id: 'tempo-arrows',
    controlId: 'tempo-arrows',
    title: 'Tempo guide arrows',
    group: 'Beatmatch guide',
    does: 'Show which way to move the tempo fader to match the other deck.',
    when: 'As the first step of beatmatching: speed before position.',
    how: [
      'Top arrow lit: move the fader up, to slow down.',
      'Bottom arrow lit: move the fader down, to speed up.',
      'Both off: the speeds match.',
    ],
    words: 'red arrows bpm visual guide',
    lesson: '6.4',
  },
  {
    id: 'beat-align-arrows',
    controlId: 'beat-align-arrows',
    title: 'Beat align arrows',
    group: 'Beatmatch guide',
    does: 'Show which way to turn the jog wheel to bring the beats together.',
    when: 'After the speeds match.',
    how: [
      'Left arrow lit: turn clockwise, to speed up.',
      'Right arrow lit: turn counterclockwise, to slow down.',
      'Both off: the beats are together.',
    ],
    words: 'red arrows jog visual guide',
    lesson: '6.4',
  },

  {
    id: 'pads',
    controlId: 'pads',
    title: 'Pads and mode buttons',
    group: 'Performance pads',
    does: 'Eight pads whose job depends on the mode you choose. There are eight modes.',
    when: 'To jump, repeat, slice or add sounds while a track plays.',
    how: [
      'Look at which mode button is lit.',
      'Press HOT CUE, LOOP, SLICER or SAMPLER for modes 1 to 4.',
      'Hold SHIFT with the same buttons for modes 5 to 8.',
      'Go back to HOT CUE when you finish. It is the safest mode.',
    ],
    words: 'performance pads eight modes buttons',
    lesson: '10.1',
  },
  padMode({
    number: 1,
    id: 'pad-hot-cue',
    title: 'Hot Cue',
    does: 'Each pad saves a place in the track and jumps to it.',
    when: 'To start from the right place, or to skip and repeat parts.',
    how: [
      'Press an empty pad to save this place.',
      'Press the pad again to jump there.',
      'Hold SHIFT and press the pad to delete it.',
    ],
    words: 'hotcue mark jump save',
    lesson: '10.2',
  }),
  padMode({
    number: 2,
    id: 'pad-loop-roll',
    title: 'Loop Roll',
    does: 'Repeats a short piece while you hold a pad. Then the song carries on in time.',
    when: 'To build tension just before a drop.',
    how: [
      'Hold a pad. Pad 5 repeats one beat, and lower numbers are shorter.',
      'Let go on the "one".',
    ],
    words: 'stutter repeat roll loop',
    lesson: '10.3',
  }),
  padMode({
    number: 3,
    id: 'pad-slicer',
    title: 'Slicer',
    does: 'Cuts the active loop into eight slices, one on each pad. The loop moves on with the track.',
    when: 'To make a new rhythm from the part that is playing.',
    how: ['Start a loop first.', 'Hold a pad to repeat its slice.', 'Let go to carry on.'],
    words: 'slice chop cut',
    lesson: '10.4',
  }),
  padMode({
    number: 4,
    id: 'pad-sampler',
    title: 'Sampler',
    does: 'Plays short sounds over the track.',
    when: 'To add one clap, voice or sweep at the right moment.',
    how: ['Press a pad to play its sound.', 'Hold SHIFT and press the pad to stop it.'],
    words: 'samples sounds drums effects one shot',
    lesson: '10.5',
  }),
  padMode({
    number: 5,
    id: 'pad-toneplay',
    title: 'Toneplay',
    does: 'Plays your last hot cue at eight different pitches.',
    when: 'To play a small tune from one clear sound.',
    how: [
      'Before you open it, press the hot cue you want to use.',
      'Pad 1 is the original pitch. Pads 2 to 4 go up.',
      'Pads 5 to 8 go down. Check the order on your screen, because official documents differ.',
    ],
    words: 'pitch play melody tone notes mode 5',
    lesson: '10.6',
  }),
  padMode({
    number: 6,
    id: 'pad-fx',
    title: 'Pad FX',
    does: 'Controls the three effects of the deck from the pads.',
    when: 'To switch effects on and off quickly.',
    how: [
      'Pads 1, 2 and 3 switch effects 1, 2 and 3 on and off.',
      'Pads 5, 6 and 7 change to the next effect.',
      'Pad 4 shows or hides the effects panel. Pad 8 does nothing.',
    ],
    words: 'effects echo reverb mode 6',
    lesson: '10.7',
  }),
  padMode({
    number: 7,
    id: 'pad-slicer-loop',
    title: 'Slicer Loop',
    does: 'Works like the Slicer, but the loop stays in one place.',
    when: 'To practise a pattern, because each pad always holds the same slice.',
    how: ['Start a loop first.', 'Hold a pad to repeat its slice.', 'Press loop ON to leave.'],
    words: 'slice chop drums mode 7',
    lesson: '10.8',
  }),
  padMode({
    number: 8,
    id: 'pad-beat-jump',
    title: 'Beat Jump',
    does: 'Jumps back or forward by an exact number of beats.',
    when: 'To skip a long part without losing the beat.',
    how: [
      'Odd pads go back and even pads go forward.',
      'Pads 1 and 2 jump one beat, 3 and 4 two, 5 and 6 four, 7 and 8 eight.',
    ],
    words: 'skip move beatjump mode 8',
    lesson: '10.9',
  }),

  {
    id: 'gain',
    controlId: 'gain',
    title: 'GAIN',
    group: 'Mixer',
    does: 'Sets how strong the track is before it reaches the channel fader.',
    when: 'To make a quiet track as loud as the other one, before you mix it in.',
    how: [
      'Play the loudest part of the track.',
      'Turn GAIN until its meter matches the other deck.',
      'Stay out of the red.',
    ],
    words: 'level trim volume loud',
    lesson: '7.3',
  },
  {
    id: 'eq',
    controlId: 'eq',
    title: 'HIGH, MID and LOW (EQ)',
    group: 'Mixer',
    does: 'Turn three parts of the sound up or down: bright sounds, voices and melodies, and bass.',
    when: 'To make space for a second track. Two bass lines at once sound muddy.',
    how: [
      'Centre is the normal sound.',
      'Turn left to take a part away.',
      'For a bass swap, turn LOW down on one deck and up to the centre on the other.',
    ],
    words: 'equaliser equalizer bass treble kick vocals low mid high knobs',
    lesson: '8.1',
  },
  {
    id: 'filter',
    controlId: 'filter',
    title: 'FILTER',
    group: 'Mixer',
    does: 'Removes the top of the sound when you turn left, and the bass when you turn right.',
    when: 'To bring a track in or take it out smoothly.',
    how: ['The centre changes nothing.', 'Turn slowly.', 'Return to the centre on a "one".'],
    words: 'low pass high pass sweep',
    lesson: '8.5',
  },
  {
    id: 'channel-fader',
    controlId: 'channel-fader',
    title: 'Channel fader',
    group: 'Mixer',
    does: 'Sets how loud one deck is in the mix. Fully down is silent.',
    when: 'To bring a track in slowly and to take it out.',
    how: ['Keep it down while you load.', 'Raise it over several beats.', 'Lower it to leave.'],
    shift: [
      ['SHIFT + channel fader', 'Sets the volume of deck 3 or 4. This course uses two decks.'],
    ],
    words: 'volume fader slider upfader loud',
    lesson: '7.1',
  },
  {
    id: 'crossfader',
    controlId: 'crossfader',
    title: 'Crossfader',
    group: 'Mixer',
    does: 'Moves between Deck A and Deck B.',
    when: 'For a quick cut or a simple blend.',
    how: [
      'Fully left: only Deck A.',
      'Middle: both decks.',
      'Fully right: only Deck B.',
      'Leave it in the middle when you mix with the channel faders.',
    ],
    words: 'cut blend slider',
    lesson: '7.2',
  },
  {
    id: 'level-meters',
    controlId: 'level-meters',
    title: 'Level meters',
    group: 'Mixer',
    does: 'Show how strong Deck A, Deck B and the master are.',
    when: 'All the time, and above all when two tracks play together.',
    how: ['Aim for green.', 'If it goes red, lower GAIN or a channel fader.'],
    words: 'vu meter lights red clipping loud',
    lesson: '7.4',
  },

  {
    id: 'browser-knob',
    controlId: 'browser-knob',
    title: 'Browser knob',
    group: 'Browser and load',
    does: 'Moves through your music. Its light ring shows the energy level of the playing track.',
    when: 'To find the next track without touching the laptop.',
    how: [
      'Turn left to go up the list, or right to go down.',
      'Press it to select a folder or file.',
    ],
    shift: [['SHIFT + press', 'Returns to the top level of your library.']],
    words: 'library encoder search folder energy ring',
    lesson: '2.4',
  },
  {
    id: 'load',
    controlId: 'load',
    title: 'LOAD',
    group: 'Browser and load',
    does: 'Puts the selected track on that deck. On a folder, it opens or closes the folder.',
    when: 'When the deck is free and its channel fader is down.',
    how: [
      'Lower the channel fader.',
      'Select a track with the browser knob.',
      'Press LOAD.',
      'Careful: holding it for one second copies the track from the other deck.',
    ],
    words: 'open track song deck',
    lesson: '2.2',
  },
  {
    id: 'assistant',
    controlId: 'assistant',
    title: 'ASSISTANT',
    group: 'Browser and load',
    does: 'Shows tracks that DJUCED suggests playing next.',
    when: 'When you want ideas. Listen before you trust a suggestion.',
    how: [
      'Press it to open the panel.',
      'Press it and turn the browser knob to change the energy of the suggestions.',
    ],
    words: 'suggestions next track energy help',
    lesson: '4.6',
  },

  {
    id: 'deck-headphone-button',
    controlId: 'deck-headphone-button',
    title: 'Deck headphone buttons',
    group: 'Headphones and speakers',
    does: 'Send one deck to your headphones, even when its fader is down.',
    when: 'To check and prepare the next track before the room hears it.',
    how: [
      'Press the button of the deck you are preparing.',
      'Listen, match the beats and find the start.',
      'Switch it off after the mix.',
    ],
    shift: [['SHIFT + headphone button', 'Chooses the next sound for the FILTER knob.']],
    words: 'pfl pre listen cue monitoring',
    lesson: '7.6',
  },
  {
    id: 'master-headphone-button',
    controlId: 'master-headphone-button',
    title: 'MASTER headphone button',
    group: 'Headphones and speakers',
    does: 'Sends the full mix, as the room hears it, to your headphones.',
    when: 'To check a mix without speakers.',
    how: ['Press it to hear the mix.', 'Press it again to switch it off.'],
    words: 'monitoring cue mix listen',
    lesson: '7.6',
  },
  {
    id: 'headphone-volume',
    controlId: 'headphone-volume',
    title: 'HEADPHONES volume',
    group: 'Headphones and speakers',
    does: 'Sets how loud your headphones are. The speakers do not change.',
    when: 'Before you put your headphones on.',
    how: ['Turn it fully down.', 'Put the headphones on.', 'Turn it up slowly.'],
    words: 'ears level loud safe',
    lesson: '1.5',
  },
  {
    id: 'master-volume',
    controlId: 'master-volume',
    title: 'MASTER volume',
    group: 'Headphones and speakers',
    does: 'Sets how loud the whole mix is on the speakers.',
    when: 'To set the level for the room at the start.',
    how: ['Start low.', 'Raise it while a track plays.', 'Then mix with the channel faders.'],
    words: 'main output speakers loud room',
    lesson: '1.5',
  },
  {
    id: 'headphone-output',
    controlId: 'headphone-output',
    title: 'Headphone jack',
    group: 'Headphones and speakers',
    does: 'Connects your headphones. It takes a 3.5 mm stereo plug.',
    when: 'Every time you mix. Headphones let you prepare the next track.',
    how: ['Turn HEADPHONES down.', 'Plug in on the front edge.'],
    words: 'plug socket connect 3.5 mm',
    lesson: '1.6',
  },
  {
    id: 'speaker-output',
    controlId: 'speaker-output',
    title: 'Speaker output',
    group: 'Headphones and speakers',
    does: 'Connects active speakers, the kind with their own power. It uses two RCA sockets.',
    when: 'When you set up.',
    how: ['Keep the speakers off.', 'Connect both RCA plugs.', 'Turn the speakers on last.'],
    words: 'rca cinch master connect cable',
    lesson: '1.6',
  },
  {
    id: 'usb',
    controlId: 'usb',
    title: 'USB port',
    group: 'Headphones and speakers',
    does: 'Connects the controller to your laptop.',
    when: 'When you set up. The lights run through a short show when it connects.',
    how: ['Plug the square end into the controller.', 'Plug the other end into the laptop.'],
    words: 'cable connect computer power laptop',
    lesson: '1.6',
  },

  {
    id: 'effects',
    controlId: 'effects',
    title: 'FX ON, DEPTH and BEAT',
    group: 'Effects',
    does: 'Switch an effect on, set how strong it is and set the length of its cycle.',
    when: 'For a short moment, such as the last bar before a change.',
    how: [
      'Turn DEPTH down first.',
      'Press FX ON, then raise DEPTH.',
      'Turn BEAT to change the rhythm of the effect.',
      'Watch the screen as you turn. Official documents name these two knobs differently.',
      'Press FX ON again on the "one" to switch it off.',
    ],
    shift: [['SHIFT + FX ON', 'Chooses the next effect in the list.']],
    words: 'fx echo reverb flanger dry wet amount',
    lesson: '11.1',
  },
];

export function findGuideEntry(id: string | undefined): GuideEntry | undefined {
  return CONTROL_GUIDE.find((entry) => entry.id === id);
}

export const whereIs = (entry: GuideEntry) =>
  entry.where ?? findControl(entry.controlId)?.where ?? '';

/** The entry for a part of the drawing, such as "A.play". */
export function entryForPart(part: { id: string; controlId: string }): GuideEntry | undefined {
  const name = part.id.replace(/^[AB]\./, '');
  const entries = CONTROL_GUIDE.filter(({ controlId }) => controlId === part.controlId);
  const whole = entries.find(({ parts }) => !parts);
  // A pad belongs to all eight modes, so it opens the overview.
  if (name.startsWith('pad')) return whole;
  // The mode buttons open modes 1 to 4, which work without SHIFT.
  const exact = entries.find(({ parts }) => parts?.includes(name) && !parts.includes('shift'));
  return exact ?? whole;
}

/** Finds entries that contain every word. Matches in the title come first. */
export function searchGuide(query: string): GuideEntry[] {
  const wanted = query.toLowerCase().split(/\s+/).filter(Boolean);
  const holds = (text: string) => wanted.every((word) => text.toLowerCase().includes(word));
  const named = CONTROL_GUIDE.filter(({ title }) => holds(title));
  const others = CONTROL_GUIDE.filter(
    (entry) =>
      !named.includes(entry) &&
      holds(`${entry.title} ${entry.group} ${entry.words} ${entry.does} ${entry.when}`),
  );
  return [...named, ...others];
}

const LESSON_LIMIT = 5;

/** The lesson that teaches a control, then others that use it. */
export function lessonsFor(entry: GuideEntry): LessonSummary[] {
  const best = `lesson-${entry.lesson.replace('.', '-')}`;
  const isMode = entry.controlId === 'pads' && entry.id !== 'pads';
  const others = isMode
    ? ['lesson-10-1']
    : LESSON_CONTENT.filter(({ controls }) =>
        controls.some(({ controlId }) => controlId === entry.controlId),
      ).map(({ lessonId }) => lessonId);
  return [...new Set([best, ...others])]
    .slice(0, LESSON_LIMIT)
    .map(findLesson)
    .filter((lesson) => lesson !== undefined);
}
