export interface GlossaryTerm {
  id: string;
  term: string;
  meaning: string;
}

/** In alphabetical order. */
export const GLOSSARY: readonly GlossaryTerm[] = [
  {
    id: 'bar',
    term: 'Bar',
    meaning: 'A group of beats. Most dance music has four beats in a bar.',
  },
  { id: 'beat', term: 'Beat', meaning: 'The steady pulse you tap your foot to.' },
  {
    id: 'beat-jump',
    term: 'Beat jump',
    meaning: 'Skipping forwards or backwards by an exact number of beats.',
  },
  {
    id: 'beatgrid',
    term: 'Beatgrid',
    meaning: 'Lines the software draws over a track to mark where it thinks each beat falls.',
  },
  {
    id: 'beatmatching',
    term: 'Beatmatching',
    meaning: 'Making two tracks play at the same speed with their beats landing together.',
  },
  { id: 'bpm', term: 'BPM', meaning: 'Beats per minute: how fast a track is.' },
  {
    id: 'breakdown',
    term: 'Breakdown',
    meaning: 'A calmer part of a track where the drums or bass drop away.',
  },
  {
    id: 'channel-fader',
    term: 'Channel fader',
    meaning: 'The up-and-down slider that sets how loud one deck is in the mix.',
  },
  {
    id: 'clipping',
    term: 'Clipping',
    meaning: 'Harsh distortion that happens when a signal is too loud for the equipment.',
  },
  {
    id: 'controller',
    term: 'Controller',
    meaning: 'Hardware with knobs, faders and buttons that operates DJ software on a computer.',
  },
  {
    id: 'crossfader',
    term: 'Crossfader',
    meaning: 'The side-to-side slider that blends between the left and right decks.',
  },
  { id: 'cue', term: 'Cue point', meaning: 'A marked place in a track that you can jump back to.' },
  {
    id: 'deck',
    term: 'Deck',
    meaning: 'A player for one track. You mix by using two of them together.',
  },
  {
    id: 'downbeat',
    term: 'Downbeat',
    meaning: 'The first beat of a bar: the "one" when you count 1, 2, 3, 4.',
  },
  {
    id: 'driver',
    term: 'Driver',
    meaning: 'Software that helps Windows work with a piece of hardware.',
  },
  {
    id: 'drop',
    term: 'Drop',
    meaning: 'The moment the full beat and bass come in, often after a build-up.',
  },
  {
    id: 'dry-wet',
    term: 'Dry/wet',
    meaning: 'How much effect you hear. Dry is the original sound and wet is the effect.',
  },
  {
    id: 'energy',
    term: 'Energy',
    meaning: 'How intense a track feels, from relaxed to peak-time.',
  },
  {
    id: 'eq',
    term: 'EQ',
    meaning: 'Short for equaliser: knobs that turn the high, middle and low sounds up or down.',
  },
  {
    id: 'filter',
    term: 'Filter',
    meaning:
      'One knob that removes high sounds when turned one way and low sounds when turned the other.',
  },
  {
    id: 'fx',
    term: 'FX',
    meaning: 'Short for effects, such as echo, that change how a track sounds.',
  },
  {
    id: 'gain',
    term: 'Gain',
    meaning: 'Sets the starting level of a track, before its channel fader.',
  },
  { id: 'high', term: 'High', meaning: 'The bright, sharp sounds, such as cymbals and hi-hats.' },
  {
    id: 'hot-cue',
    term: 'Hot cue',
    meaning: 'A cue point saved to a pad, so one tap jumps to it.',
  },
  {
    id: 'intro',
    term: 'Intro',
    meaning: 'The opening of a track, often simple so that it is easy to mix in.',
  },
  {
    id: 'jog-wheel',
    term: 'Jog wheel',
    meaning: 'The large round wheel on each deck, used to move through, nudge or scratch a track.',
  },
  {
    id: 'loop',
    term: 'Loop',
    meaning: 'A short section of a track that repeats until you release it.',
  },
  {
    id: 'loop-roll',
    term: 'Loop roll',
    meaning: 'A very short loop that plays while you hold a pad.',
  },
  { id: 'low', term: 'Low', meaning: 'The deep sounds, such as the kick drum and bass.' },
  {
    id: 'master',
    term: 'Master',
    meaning: 'The finished mix that goes to the speakers and your audience.',
  },
  { id: 'mid', term: 'Mid', meaning: 'The middle sounds, such as most vocals and melodies.' },
  {
    id: 'mixer',
    term: 'Mixer',
    meaning: 'The section between the decks that sets how loud each one is and how it sounds.',
  },
  {
    id: 'outer-ring',
    term: 'Outer ring',
    meaning: 'The edge of the jog wheel, used to nudge a track slightly faster or slower.',
  },
  {
    id: 'outro',
    term: 'Outro',
    meaning: 'The ending of a track, often simple so that the next one can come in.',
  },
  {
    id: 'pfl',
    term: 'PFL',
    meaning: 'Pre-fader listen: hearing a deck in your headphones before its fader is up.',
  },
  {
    id: 'phrase',
    term: 'Phrase',
    meaning: 'A musical sentence made of several bars. Eight, 16 and 32 bars are common lengths.',
  },
  { id: 'platter', term: 'Platter', meaning: 'The top surface of the jog wheel.' },
  {
    id: 'powered-speakers',
    term: 'Powered speakers',
    meaning:
      'Speakers with a built-in amplifier, also called active speakers. They plug into the mains.',
  },
  {
    id: 'sampler',
    term: 'Sampler',
    meaning: 'Plays short sounds, such as a clap or voice clip, over your mix.',
  },
  {
    id: 'slicer',
    term: 'Slicer',
    meaning: 'Cuts a section of a track into pieces that you can replay from the pads.',
  },
  {
    id: 'sync',
    term: 'Sync',
    meaning: 'A button that asks the software to match the tempo for you.',
  },
  {
    id: 'tempo-fader',
    term: 'Tempo fader',
    meaning: 'The slider that makes a track play faster or slower. Also called the pitch fader.',
  },
  {
    id: 'waveform',
    term: 'Waveform',
    meaning: 'A picture of a track that shows its loud and quiet parts.',
  },
];

export function findTerm(id: string): GlossaryTerm | undefined {
  return GLOSSARY.find((entry) => entry.id === id);
}
