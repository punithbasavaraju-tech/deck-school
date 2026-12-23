export type Region =
  | 'top bar'
  | 'large waveforms'
  | 'small waveforms'
  | 'deck headings'
  | 'decks'
  | 'mixer'
  | 'pads'
  | 'sources'
  | 'search box'
  | 'track list';

const WORDS: readonly (readonly [RegExp, Region])[] = [
  [/top bar|layout|settings|Record panel|effects panel|effects rack|master level/i, 'top bar'],
  [/small waveform/i, 'small waveforms'],
  [
    /large waveform|(?<!small )waveforms?\b|beatgrid|\bgrid\b|zoom|spikes|hot cue markers/i,
    'large waveforms',
  ],
  [/heading|\bBPM\b|time left|time (?:played|between)|phase meter|beat lights/i, 'deck headings'],
  [
    /\bdecks\b|deck area|play button|jog wheel picture|(?:free|both|on a) decks?|CUE button and/i,
    'decks',
  ],
  [/mixer|crossfader|volume faders|\bHI\b|\bLOW\b|filter|(?<!phase )meters?\b/i, 'mixer'],
  [/\bpads?\b|hot cues\b|sampler/i, 'pads'],
  [/playlists?\b|explorer|\bfolder|library|\bsource|\bRecording\b/i, 'sources'],
  [/search/i, 'search box'],
  [
    /browser|track list|all songs|(?<!mixer )columns?\b|Assistant|\blist\b|analy[sz]e|\btitles?\b/i,
    'track list',
  ],
];

const EVERY_REGION = [...new Set(WORDS.map(([, region]) => region))];

/** Which areas of the DJUCED window a sentence talks about. */
export function readRegions(text: string): Region[] {
  if (/whole (?:main )?window|main DJUCED window/i.test(text)) return [...EVERY_REGION];
  const found = WORDS.filter(([words]) => words.test(text)).map(([, region]) => region);
  return [...new Set(found)];
}
