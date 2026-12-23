import type { MixExampleSpec, MixVersion, Move } from '../features/mix-example/timeline';

const bar = (number: number) => number * 4;
/** One move: when, in beats from the start of the example, and what the learner reads. */
const at = (beat: number, say: string, rest: Omit<Move, 'at' | 'say'> = {}): Move => ({
  at: beat,
  say,
  ...rest,
});
const quietly = (beat: number, rest: Omit<Move, 'at' | 'say'>): Move => ({ at: beat, ...rest });

const SOFT = 'soft-morning';
const SIDE = 'side-street';
const NIGHT = 'night-bus';
const MAIN = 'main-room';

/** A short listen to one track: a little of its main part, then its drop. */
const taste = (label: string, A: MixVersion['A'], say: string): MixVersion => ({
  label,
  A,
  beats: 48,
  moves: [
    at(0, say, { A: { play: bar(32) } }),
    at(16, 'This is the breakdown. The drums are gone.', { A: { play: bar(50) } }),
    at(32, 'And this is the drop, the strongest part.', { A: { play: bar(64) } }),
  ],
});
const FOUR_TASTES: MixExampleSpec = [
  taste('Soft Morning', SOFT, '120 BPM, energy 2 of 5. Electric piano and a round bass.'),
  taste('Side Street', SIDE, '122 BPM, energy 3 of 5. Funky bass and short chords.'),
  taste('Night Bus', NIGHT, '124 BPM, energy 4 of 5. Rolling bass and fast notes.'),
  taste('Main Room', MAIN, '126 BPM, energy 5 of 5. Big drums and wide chords.'),
];

/** Deck A plays out while Deck B comes in, with a bass swap in the middle. */
const swapMix = (label: string, A: MixVersion['A'], B: MixVersion['A']): MixVersion => ({
  label,
  A,
  B,
  beats: 80,
  start: { 'B.low': 0 },
  moves: [
    at(0, 'Deck A is close to its end. Listen to its bass.', { A: { play: bar(92) } }),
    at(16, 'Deck A reaches its outro. Deck B starts, still silent.', { B: { play: bar(8) } }),
    at(20, 'Raise the Deck B fader. Its bass is off, so nothing clashes.', {
      set: { 'B.volume': 0.8 },
      over: 12,
    }),
    at(40, 'Get ready to swap the bass on the next "one".'),
    at(47, 'Swap: LOW down on Deck A, LOW up on Deck B.', { set: { 'A.low': 0, 'B.low': 0.5 } }),
    at(52, 'Lower the Deck A fader slowly.', { set: { 'A.volume': 0 }, over: 12 }),
    at(66, 'Deck B plays alone. The beat never stopped.', { A: { stop: true } }),
  ],
});

const BY_NUMBER: Readonly<Record<string, MixExampleSpec>> = {
  '1.1': [swapMix('One track into the next', SOFT, SIDE)],
  '1.2': [
    {
      label: 'Two decks',
      A: SOFT,
      B: SIDE,
      beats: 64,
      moves: [
        at(0, 'Only Deck A is playing.', { A: { play: bar(32) } }),
        at(16, 'Now only Deck B. It is another song at the same speed.', {
          B: { play: bar(32) },
          set: { 'A.volume': 0, 'B.volume': 0.8 },
        }),
        at(32, 'Deck A again.', { set: { 'A.volume': 0.8, 'B.volume': 0 } }),
        at(48, 'Both decks together. That is a mix.', {
          set: { 'B.volume': 0.7 },
          over: 4,
        }),
      ],
    },
  ],
  '1.3': [
    {
      label: 'Mixer tour',
      A: MAIN,
      beats: 80,
      moves: [
        at(0, 'Main Room plays with every knob in the centre.', { A: { play: bar(64) } }),
        at(12, 'The channel fader goes down, and the track fades.', {
          set: { 'A.volume': 0.1 },
          over: 6,
        }),
        at(20, 'And back up.', { set: { 'A.volume': 0.8 }, over: 6 }),
        at(32, 'LOW goes down. The bass and the kick lose their weight.', { set: { 'A.low': 0 } }),
        at(40, 'LOW back to the centre.', { set: { 'A.low': 0.5 } }),
        at(48, 'The filter turns left. The sound goes dull.', {
          set: { 'A.filter': 0.1 },
          over: 8,
        }),
        at(60, 'Back through the centre.', { set: { 'A.filter': 0.5 }, over: 4 }),
        at(68, 'And to the right. The sound goes thin.', { set: { 'A.filter': 0.85 }, over: 6 }),
      ],
    },
  ],
  '1.4': [
    {
      label: 'Play, cue, tempo, jog',
      A: SIDE,
      beats: 60,
      moves: [
        at(0, 'Play starts the track.', { A: { play: bar(24) }, press: 'Play' }),
        at(12, 'CUE stops it and goes back to the marker.', { A: { stop: true }, press: 'CUE' }),
        at(16, 'Play again, from the same place.', { A: { play: bar(24) }, press: 'Play' }),
        at(28, 'The tempo fader goes down. The track gets faster.', {
          A: { bpm: 130 },
          press: 'Tempo fader',
        }),
        at(38, 'It goes up. The track gets slower.', { A: { bpm: 114 }, press: 'Tempo fader' }),
        at(48, 'A push on the outer ring moves it ahead for a moment.', {
          A: { nudge: 0.3 },
          press: 'Outer ring',
        }),
      ],
    },
  ],
  '1.5': [
    {
      label: 'Headphones and speakers',
      A: SOFT,
      B: SIDE,
      beats: 64,
      moves: [
        at(0, 'The room hears Deck A.', { A: { play: bar(32) } }),
        at(16, 'You load Deck B and listen in your headphones. The room does not hear it.', {
          B: { play: bar(32) },
          set: { 'B.phones': 1 },
          press: 'Headphone button B',
        }),
        at(32, 'Headphones off. The room still hears only Deck A.', { set: { 'B.phones': 0 } }),
        at(44, 'The Deck B fader goes up. Now the room hears it too.', {
          set: { 'B.volume': 0.8 },
          over: 6,
        }),
      ],
    },
  ],
  '1.6': [
    {
      label: 'A safe sound test',
      A: SOFT,
      beats: 48,
      start: { 'A.volume': 0 },
      moves: [
        at(0, 'The track plays, but the fader is down. You hear nothing yet.', {
          A: { play: bar(24) },
        }),
        at(8, 'Raise the fader slowly. Stop if it is too loud.', {
          set: { 'A.volume': 0.4 },
          over: 12,
        }),
        at(24, 'It is clean and even. Now raise it to its normal place.', {
          set: { 'A.volume': 0.8 },
          over: 8,
        }),
        at(38, 'That is what a good connection sounds like.'),
      ],
    },
  ],
  '2.1': [
    {
      label: 'Watch the deck',
      A: NIGHT,
      beats: 56,
      moves: [
        at(0, 'Watch the wave move past the red line. The line is now.', { A: { play: bar(28) } }),
        at(16, 'A new part begins: the melody. You could see it coming.'),
        at(32, 'Look at the text under the wave. It tells you where you are in the track.'),
        at(40, 'A jump to the breakdown. The tall kick drums are gone.', { A: { play: bar(48) } }),
      ],
    },
  ],
  '2.2': [
    {
      label: 'Load safely',
      A: SOFT,
      B: SIDE,
      beats: 56,
      moves: [
        at(0, 'Deck A is playing. The Deck B fader is down.', { A: { play: bar(32) } }),
        at(8, 'LOAD on the right puts Side Street on Deck B. Nobody hears it.', {
          press: 'LOAD, Deck B',
        }),
        at(16, 'Deck B plays, still silent.', { B: { play: bar(16) }, press: 'Play on Deck B' }),
        at(24, 'The fader goes up slowly, and it joins.', { set: { 'B.volume': 0.8 }, over: 16 }),
      ],
    },
  ],
  '2.3': [
    {
      label: 'See and hear',
      A: MAIN,
      beats: 64,
      moves: [
        at(0, 'Intro: tall, evenly spaced kicks with gaps between them.', { A: { play: 0 } }),
        at(16, 'Main part: the gaps fill up with bass and chords.', { A: { play: bar(32) } }),
        at(32, 'Breakdown: a low, soft wave with no kicks.', { A: { play: bar(48) } }),
        at(48, 'Drop: tall and full again.', { A: { play: bar(64) } }),
      ],
    },
  ],
  '2.4': FOUR_TASTES,
  '2.5': [
    {
      label: 'What your headphones hear',
      A: NIGHT,
      B: MAIN,
      beats: 64,
      moves: [
        at(0, 'The room hears Night Bus on Deck A.', { A: { play: bar(32) } }),
        at(16, 'Press the headphone button on Deck B. You hear both, the room hears one.', {
          B: { play: bar(32) },
          set: { 'B.phones': 1 },
          press: 'Headphone button B',
        }),
        at(32, 'Press it again. Your headphones match the room.', {
          set: { 'B.phones': 0 },
          press: 'Headphone button B',
        }),
        at(48, 'The room never noticed. That is the point of headphones.'),
      ],
    },
  ],
  '2.6': [
    swapMix('1 into 2', SOFT, SIDE),
    swapMix('2 into 3', SIDE, NIGHT),
    swapMix('3 into 4', NIGHT, MAIN),
  ],

  '3.1': [
    {
      label: 'Find the beat',
      A: SOFT,
      beats: 48,
      moves: [
        at(0, 'Only drums. Tap your foot with the kick.', { A: { play: 0 } }),
        at(16, 'More sounds join. The beat stays the same.', { A: { play: bar(24) } }),
        at(32, 'No drums now. Keep tapping.', { A: { play: bar(48) } }),
        at(40, 'The drums are back. Were you still in time?', { A: { play: bar(64) } }),
      ],
    },
  ],
  '3.2': [
    {
      label: 'Count to four',
      A: SIDE,
      beats: 48,
      moves: [
        at(0, 'Count with the lights: 1, 2, 3, 4.', { A: { play: bar(8) } }),
        at(16, 'Hear the clap on 2 and 4.'),
        at(32, 'The bass comes in exactly on 1.', { A: { play: bar(16) } }),
      ],
    },
  ],
  '3.3': [
    {
      label: 'Hear the bars',
      A: SIDE,
      beats: 48,
      moves: [
        at(0, 'Bar 1. One bar is four beats.', { A: { play: bar(24) } }),
        at(4, 'Bar 2.'),
        at(8, 'Bar 3. The chord has changed.'),
        at(12, 'Bar 4. It changes again.'),
        at(16, 'Bar 1 once more. This pattern repeats every four bars.'),
        at(32, 'Now count the bars yourself.'),
      ],
    },
  ],
  '3.4': [
    {
      label: 'One track, three speeds',
      A: SOFT,
      beats: 64,
      moves: [
        at(0, 'Soft Morning at its own speed, 120 BPM.', { A: { play: bar(32) } }),
        at(16, 'The same track at 128 BPM. More energy, and a little higher.', {
          A: { bpm: 128 },
          press: 'Tempo fader down',
        }),
        at(32, 'At 112 BPM it feels sleepy.', { A: { bpm: 112 }, press: 'Tempo fader up' }),
        at(48, 'Back to 120.', { A: { bpm: 120 }, press: 'Tempo fader to the centre' }),
      ],
    },
  ],
  '3.5': [
    {
      label: 'Hear a phrase change',
      A: NIGHT,
      beats: 80,
      moves: [
        at(0, 'A phrase is ending. Count four bars.', { A: { play: bar(12) } }),
        at(16, 'New phrase: the bass is here.'),
        at(48, 'New phrase again: fast notes join. It took eight bars.'),
        at(64, 'Listen to the last bar of each phrase. The final kick is missing.', {
          A: { play: bar(28) },
        }),
      ],
    },
  ],
  '3.6': [
    {
      label: 'The five parts',
      A: MAIN,
      beats: 88,
      moves: [
        at(0, 'Intro. Simple drums.', { A: { play: 0 } }),
        at(16, 'Main part. Bass, chords and melody.', { A: { play: bar(32) } }),
        at(32, 'Breakdown. The drums stop.', { A: { play: bar(48) } }),
        at(44, 'The tension builds.', { A: { play: bar(61) } }),
        at(56, 'Drop! Everything comes back.'),
        at(72, 'Outro. Simple drums again, ready for the next track.', { A: { play: bar(104) } }),
      ],
    },
  ],

  '4.1': FOUR_TASTES,
  '4.2': [
    {
      label: 'A good file',
      A: SIDE,
      beats: 24,
      moves: [at(0, 'Clear hi-hats and a clean kick. Import this one.', { A: { play: bar(32) } })],
    },
    {
      label: 'A poor copy',
      A: SIDE,
      beats: 24,
      start: { 'A.high': 0.15, 'A.filter': 0.33, 'A.gain': 0.35 },
      moves: [
        at(0, 'Dull and quiet. We made this poor on purpose. Leave files like it out.', {
          A: { play: bar(32) },
        }),
      ],
    },
  ],
  '4.3': [
    {
      label: 'BPM read correctly',
      A: SOFT,
      B: NIGHT,
      beats: 40,
      moves: [
        at(0, 'DJUCED knows both speeds, so matching them works.', {
          A: { play: bar(8) },
          B: { play: bar(8) },
          set: { 'B.volume': 0.7 },
        }),
        at(20, 'The two kick drums stay together.'),
      ],
    },
    {
      label: 'BPM read wrongly',
      A: SOFT,
      B: NIGHT,
      bpmB: 121,
      beats: 40,
      moves: [
        at(0, 'Here the BPM of one track was read wrongly. It starts well.', {
          A: { play: bar(8) },
          B: { play: bar(8) },
          set: { 'B.volume': 0.7 },
        }),
        at(16, 'Now the kicks drift apart, even though the numbers match on screen.'),
      ],
    },
  ],
  '4.4': [
    {
      label: 'Grid on the kick',
      A: SIDE,
      B: MAIN,
      beats: 32,
      moves: [
        at(0, 'Both grids sit on the kicks, so lined-up grids sound like one drummer.', {
          A: { play: bar(8) },
          B: { play: bar(8) },
          set: { 'B.volume': 0.7 },
        }),
      ],
    },
    {
      label: 'Grid in the wrong place',
      A: SIDE,
      B: MAIN,
      beats: 32,
      moves: [
        at(0, 'The Deck B grid is a third of a beat out. The screen looks right, but it gallops.', {
          A: { play: bar(8) },
          B: { play: bar(8) + 0.33 },
          set: { 'B.volume': 0.7 },
        }),
      ],
    },
  ],
  '4.5': [
    {
      label: 'Energy rises',
      A: SOFT,
      B: MAIN,
      beats: 48,
      moves: [
        at(0, 'Soft Morning: energy 2.', { A: { play: bar(64) } }),
        at(24, 'Main Room: energy 5. Hear how much bigger the drums are.', {
          B: { play: bar(64) },
          A: { stop: true },
          set: { 'B.volume': 0.8 },
          over: 0,
        }),
      ],
    },
    {
      label: 'Step by step',
      A: SIDE,
      B: NIGHT,
      beats: 48,
      moves: [
        at(0, 'Side Street: energy 3.', { A: { play: bar(64) } }),
        at(24, 'Night Bus: energy 4. One step up feels natural.', {
          B: { play: bar(64) },
          A: { stop: true },
          set: { 'B.volume': 0.8 },
          over: 0,
        }),
      ],
    },
  ],
  '4.6': [
    swapMix('A good next track', SOFT, SIDE),
    {
      label: 'A jump too far',
      A: SOFT,
      B: MAIN,
      beats: 48,
      moves: [
        at(0, 'Soft Morning is in its quiet breakdown.', { A: { play: bar(48) } }),
        at(20, 'Main Room crashes in. The mood breaks.', {
          B: { play: bar(64) },
          A: { stop: true },
          set: { 'B.volume': 0.8 },
          over: 0,
        }),
      ],
    },
  ],

  '5.1': [
    {
      label: 'Play on the "one"',
      A: SOFT,
      B: SIDE,
      beats: 40,
      start: { 'B.volume': 0.7 },
      moves: [
        at(0, 'Deck A plays. Count with the lights.', { A: { play: bar(8) } }),
        at(16, 'Play on Deck B, exactly on "one". It fits.', {
          B: { play: bar(8) },
          press: 'Play on Deck B',
        }),
      ],
    },
    {
      label: 'Play too late',
      A: SOFT,
      B: SIDE,
      beats: 40,
      start: { 'B.volume': 0.7 },
      moves: [
        at(0, 'Deck A plays. Count with the lights.', { A: { play: bar(8) } }),
        quietly(16.4, { B: { play: bar(8) }, press: 'Play on Deck B' }),
        at(17, 'Pressed a little late. You hear two kicks instead of one.'),
      ],
    },
  ],
  '5.2': [
    {
      label: 'What CUE does',
      A: NIGHT,
      beats: 40,
      moves: [
        at(0, 'Play from the cue point.', { A: { play: bar(16) }, press: 'Play' }),
        at(12, 'Press CUE while it plays. It stops at the cue point.', {
          A: { stop: true },
          press: 'CUE',
        }),
        at(16, 'Hold CUE. It plays only while you hold.', { A: { play: bar(16) }, press: 'CUE' }),
        at(20, 'Let go. It is back at the cue point.', { A: { stop: true } }),
        at(24, 'Hold again, then press play to carry on.', {
          A: { play: bar(16) },
          press: 'CUE',
        }),
      ],
    },
  ],
  '5.3': [
    {
      label: 'Cue on the kick',
      A: MAIN,
      beats: 24,
      moves: [
        at(0, 'The cue point is at the front of the kick. The sound is instant.', {
          A: { play: bar(16) },
          press: 'CUE',
        }),
        quietly(2, { A: { stop: true } }),
        quietly(4, { A: { play: bar(16) }, press: 'CUE' }),
        quietly(6, { A: { stop: true } }),
        at(8, 'Play from there. The first beat is strong.', {
          A: { play: bar(16) },
          press: 'Play',
        }),
      ],
    },
    {
      label: 'Cue too late',
      A: MAIN,
      beats: 24,
      moves: [
        at(0, 'This cue point is after the kick. The first hit is missing.', {
          A: { play: bar(16) + 0.35 },
          press: 'CUE',
        }),
        quietly(2, { A: { stop: true } }),
        quietly(4, { A: { play: bar(16) + 0.35 }, press: 'CUE' }),
        quietly(6, { A: { stop: true } }),
        at(8, 'Play from there. The start sounds weak and late.', {
          A: { play: bar(16) + 0.35 },
          press: 'Play',
        }),
      ],
    },
  ],
  '5.4': [
    {
      label: 'Four hot cues',
      A: MAIN,
      beats: 64,
      moves: [
        at(0, 'Pad 1 is the start.', { A: { play: 0 }, press: 'Pad 1' }),
        at(16, 'Pad 2 jumps to the main part.', { A: { play: bar(32) }, press: 'Pad 2' }),
        at(32, 'Pad 3 is the breakdown.', { A: { play: bar(48) }, press: 'Pad 3' }),
        at(48, 'Pad 4 is the drop.', { A: { play: bar(64) }, press: 'Pad 4' }),
      ],
    },
  ],
  '5.5': [
    {
      label: 'Started on "one"',
      A: SOFT,
      B: SIDE,
      beats: 48,
      moves: [
        at(0, 'Both tracks count "one" together.', {
          A: { play: bar(24) },
          B: { play: bar(8) },
          set: { 'B.volume': 0.7 },
        }),
        at(32, 'The Side Street bass arrives on "one", where the chord changes too.'),
      ],
    },
    {
      label: 'Started on "three"',
      A: SOFT,
      B: SIDE,
      beats: 48,
      moves: [
        at(0, 'The kicks match, but Deck B is two beats out.', {
          A: { play: bar(24) },
          B: { play: bar(8) + 2 },
          set: { 'B.volume': 0.7 },
        }),
        at(30, 'The bass arrives on "three". It feels wrong, though the beats line up.'),
      ],
    },
  ],
  '5.6': [
    {
      label: 'Prepare, then play',
      A: SIDE,
      B: NIGHT,
      beats: 80,
      start: { 'B.low': 0 },
      moves: [
        at(0, 'Side Street plays to the room.', { A: { play: bar(88) } }),
        at(8, 'In your headphones: check that Night Bus starts on a kick.', {
          B: { play: 0 },
          set: { 'B.phones': 1 },
          press: 'Headphone button B',
        }),
        at(20, 'It is right. Go back to the cue point and wait.', {
          B: { stop: true },
          set: { 'B.phones': 0 },
          press: 'CUE on Deck B',
        }),
        at(32, 'The outro begins. Press play on "one".', {
          B: { play: bar(8) },
          press: 'Play on Deck B',
        }),
        at(36, 'Bring it in.', { set: { 'B.volume': 0.8 }, over: 12 }),
        at(63, 'Swap the bass, and let Deck A go.', {
          set: { 'A.low': 0, 'B.low': 0.5 },
        }),
        quietly(66, { set: { 'A.volume': 0 }, over: 8 }),
      ],
    },
  ],

  '6.1': [
    {
      label: 'Same BPM only',
      A: SOFT,
      B: SIDE,
      beats: 32,
      moves: [
        at(0, 'Both decks are at 120 BPM, but the kicks fall in different places.', {
          A: { play: bar(8) },
          B: { play: bar(8) + 0.4 },
          set: { 'B.volume': 0.7 },
        }),
      ],
    },
    {
      label: 'Same BPM, lined up',
      A: SOFT,
      B: SIDE,
      beats: 32,
      moves: [
        at(0, 'Same speed, and the kicks land together. This is beatmatched.', {
          A: { play: bar(8) },
          B: { play: bar(8) },
          set: { 'B.volume': 0.7 },
        }),
      ],
    },
  ],
  '6.2': [
    {
      label: 'Slow Deck B down',
      A: SOFT,
      B: MAIN,
      bpmB: 126,
      beats: 64,
      moves: [
        at(0, 'Deck A is at 120. Deck B is at 126, so its kicks run ahead.', {
          A: { play: bar(8) },
          B: { play: bar(8) },
          set: { 'B.volume': 0.7 },
        }),
        at(16, 'Move the Deck B tempo fader up. Now 123.', {
          B: { bpm: 123 },
          press: 'Tempo fader, Deck B',
        }),
        at(28, 'Further. Now 121.', { B: { bpm: 121 }, press: 'Tempo fader, Deck B' }),
        at(40, 'And 120. Both tracks now run at one speed.', {
          B: { play: bar(20), bpm: 120 },
          press: 'Tempo fader, Deck B',
        }),
      ],
    },
  ],
  '6.3': [
    {
      label: 'Outer ring: a nudge',
      A: SOFT,
      B: SIDE,
      beats: 40,
      moves: [
        at(0, 'Deck B is late.', {
          A: { play: bar(20) },
          B: { play: bar(8) - 0.3 },
          set: { 'B.volume': 0.7 },
        }),
        at(12, 'Turn the outer ring clockwise. It speeds up for a moment.', {
          B: { nudge: 0.15 },
          press: 'Outer ring, Deck B',
        }),
        at(18, 'A little more, and they meet.', {
          B: { nudge: 0.15 },
          press: 'Outer ring, Deck B',
        }),
      ],
    },
    {
      label: 'Top: it stops',
      A: SOFT,
      B: SIDE,
      beats: 40,
      moves: [
        at(0, 'Both tracks are together.', {
          A: { play: bar(20) },
          B: { play: bar(8) },
          set: { 'B.volume': 0.7 },
        }),
        at(12, 'A hand on the top of the wheel stops the track. The mix has a hole.', {
          B: { stop: true },
          press: 'Top of the jog wheel, Deck B',
        }),
        at(14.4, 'Let go, and it comes back in the wrong place.', { B: { play: bar(11) + 0.1 } }),
      ],
    },
  ],
  '6.4': [
    {
      label: 'Speed, then position',
      A: NIGHT,
      B: SOFT,
      bpmB: 120,
      beats: 56,
      moves: [
        at(0, 'Deck B is too slow. The bottom tempo arrow is lit.', {
          A: { play: bar(8) },
          B: { play: bar(8) },
          set: { 'B.volume': 0.7 },
        }),
        at(12, 'Tempo fader down until the arrow goes out.', {
          B: { bpm: 124 },
          press: 'Tempo fader, Deck B',
        }),
        at(24, 'The left arrow is lit. Turn the ring clockwise.', {
          B: { nudge: 0.2 },
          press: 'Outer ring, Deck B',
        }),
        at(30, 'Once more. No arrows are lit, and the kicks are one.', {
          B: { nudge: 0.187 },
          press: 'Outer ring, Deck B',
        }),
      ],
    },
  ],
  '6.5': [
    {
      label: 'Deck B is late',
      A: SIDE,
      B: NIGHT,
      beats: 40,
      moves: [
        at(0, 'The second kick comes after the first. Deck B is late.', {
          A: { play: bar(20) },
          B: { play: bar(8) - 0.25 },
          set: { 'B.volume': 0.7 },
        }),
        at(16, 'Turn the ring clockwise to push it ahead. Fixed.', {
          B: { nudge: 0.25 },
          press: 'Outer ring, clockwise',
        }),
      ],
    },
    {
      label: 'Deck B is early',
      A: SIDE,
      B: NIGHT,
      beats: 40,
      moves: [
        at(0, 'Now Deck B hits first. It is early.', {
          A: { play: bar(20) },
          B: { play: bar(8) + 0.25 },
          set: { 'B.volume': 0.7 },
        }),
        at(16, 'Turn the ring counterclockwise to hold it back. Fixed.', {
          B: { nudge: -0.25 },
          press: 'Outer ring, counterclockwise',
        }),
      ],
    },
  ],
  '6.6': [
    {
      label: 'Listen for the double hit',
      A: NIGHT,
      B: SOFT,
      beats: 56,
      moves: [
        at(0, 'Close your eyes. Is it one kick or two?', {
          A: { play: bar(20) },
          B: { play: bar(8) - 0.2 },
          set: { 'B.volume': 0.7 },
        }),
        at(12, 'Two. This is a try in the wrong direction. It gets worse.', {
          B: { nudge: -0.12 },
          press: 'Outer ring, counterclockwise',
        }),
        at(24, 'So go the other way. It gets tighter.', {
          B: { nudge: 0.2 },
          press: 'Outer ring, clockwise',
        }),
        at(34, 'A last small push. One kick.', {
          B: { nudge: 0.12 },
          press: 'Outer ring, clockwise',
        }),
      ],
    },
  ],
  '6.7': [
    {
      label: 'The whole job by hand',
      A: SIDE,
      B: MAIN,
      bpmB: 126,
      beats: 88,
      start: { 'B.low': 0.2 },
      moves: [
        at(0, 'Side Street plays to the room at 122 BPM.', { A: { play: bar(80) } }),
        at(8, 'In your headphones: Main Room is at 126. Too fast.', {
          B: { play: 0 },
          set: { 'B.phones': 1 },
        }),
        at(20, 'Tempo fader up until it reads 122.', {
          B: { bpm: 122 },
          press: 'Tempo fader, Deck B',
        }),
        at(32, 'Start it again on "one". It is slightly late.', {
          B: { play: -0.2 + bar(4) },
          press: 'Play on Deck B',
        }),
        at(40, 'Nudge it into place.', { B: { nudge: 0.2 }, press: 'Outer ring, Deck B' }),
        at(52, 'Headphones off, fader up. The room hears one steady beat.', {
          set: { 'B.phones': 0, 'B.volume': 0.8 },
          over: 10,
        }),
      ],
    },
  ],

  '7.1': [
    {
      label: 'A slow fade',
      A: SOFT,
      B: SIDE,
      beats: 56,
      moves: [
        at(0, 'Soft Morning plays alone.', { A: { play: bar(96) } }),
        at(8, 'The Deck B fader rises over eight beats.', {
          B: { play: bar(8) },
          set: { 'B.volume': 0.8 },
          over: 8,
        }),
        at(28, 'The Deck A fader falls over eight beats.', { set: { 'A.volume': 0 }, over: 8 }),
        at(42, 'Side Street plays alone.'),
      ],
    },
    {
      label: 'Too sudden',
      A: SOFT,
      B: SIDE,
      beats: 40,
      moves: [
        at(0, 'Soft Morning plays alone.', { A: { play: bar(32) } }),
        at(14.5, 'Both faders jump in the middle of a bar. Everyone notices.', {
          B: { play: bar(33) + 0.5 },
          set: { 'A.volume': 0, 'B.volume': 0.8 },
          over: 0,
        }),
      ],
    },
  ],
  '7.2': [
    {
      label: 'Blend and cut',
      A: NIGHT,
      B: MAIN,
      beats: 72,
      start: { 'B.volume': 0.8, crossfader: 0 },
      moves: [
        at(0, 'Fully left: only Deck A.', { A: { play: bar(32) }, B: { play: bar(32) } }),
        at(12, 'A slow slide to the middle. You hear both.', { set: { crossfader: 0.5 }, over: 6 }),
        at(24, 'On to the right: only Deck B.', { set: { crossfader: 1 }, over: 6 }),
        at(40, 'A quick cut back on "one".', { set: { crossfader: 0 }, over: 0 }),
        at(48, 'Cut right.', { set: { crossfader: 1 }, over: 0 }),
        at(56, 'Cut left.', { set: { crossfader: 0 }, over: 0 }),
      ],
    },
  ],
  '7.3': [
    {
      label: 'Levels do not match',
      A: SIDE,
      B: NIGHT,
      beats: 40,
      start: { 'B.gain': 0.15, 'B.volume': 0.8, crossfader: 0 },
      moves: [
        at(0, 'Deck A at a good level.', { A: { play: bar(32) }, B: { play: bar(32) } }),
        at(16, 'Deck B is far too quiet, with its fader in the same place.', {
          set: { crossfader: 1 },
        }),
      ],
    },
    {
      label: 'Levels matched with GAIN',
      A: SIDE,
      B: NIGHT,
      beats: 48,
      start: { 'B.gain': 0.15, 'B.volume': 0.8, crossfader: 1 },
      moves: [
        at(0, 'Deck B is too quiet.', { A: { play: bar(32) }, B: { play: bar(32) } }),
        at(8, 'Turn its GAIN up until it is as strong as Deck A.', {
          set: { 'B.gain': 0.5 },
          over: 8,
        }),
        at(24, 'Now change to Deck A. The loudness stays the same.', { set: { crossfader: 0 } }),
      ],
    },
  ],
  '7.4': [
    {
      label: 'Watch the level bar',
      A: MAIN,
      B: NIGHT,
      beats: 56,
      moves: [
        at(0, 'One deck. The bar has plenty of room.', { A: { play: bar(64) } }),
        at(16, 'Two decks at full level. The bar climbs.', {
          B: { play: bar(64) },
          set: { 'B.volume': 0.8 },
          over: 4,
        }),
        at(36, 'Lower both faders a little, and there is room again.', {
          set: { 'A.volume': 0.5, 'B.volume': 0.5 },
          over: 4,
        }),
      ],
    },
  ],
  '7.5': [
    {
      label: 'Clean',
      A: SIDE,
      beats: 24,
      moves: [at(0, 'GAIN is in the centre. Every sound is clear.', { A: { play: bar(64) } })],
    },
    {
      label: 'Clipping',
      A: SIDE,
      beats: 40,
      moves: [
        at(0, 'It begins clean.', { A: { play: bar(64) } }),
        at(8, 'GAIN goes far too high. The sound breaks up and gets harsh.', {
          set: { 'A.gain': 1, 'A.low': 0.8 },
          over: 6,
        }),
        at(26, 'Back to the centre. The harshness is gone.', {
          set: { 'A.gain': 0.5, 'A.low': 0.5 },
          over: 3,
        }),
      ],
    },
  ],
  '7.6': [
    {
      label: 'Cue, then mix',
      A: NIGHT,
      B: MAIN,
      beats: 72,
      moves: [
        at(0, 'The room hears Night Bus.', { A: { play: bar(88) } }),
        at(12, 'Deck B in your headphones, over the sound of the room.', {
          B: { play: bar(3) },
          set: { 'B.phones': 1 },
          press: 'Headphone button B',
        }),
        at(32, 'It fits. Fader up, and the room hears it too.', {
          set: { 'B.volume': 0.8 },
          over: 8,
        }),
        at(48, 'Switch the headphone button off, and look ahead.', {
          set: { 'B.phones': 0 },
          press: 'Headphone button B',
        }),
      ],
    },
  ],

  '8.1': [
    {
      label: 'Take a song apart',
      A: MAIN,
      beats: 72,
      moves: [
        at(0, 'The full song.', { A: { play: bar(64) } }),
        at(8, 'Only LOW: the kick and the bass.', { set: { 'A.mid': 0, 'A.high': 0 } }),
        at(24, 'Only MID: chords, melody and claps.', { set: { 'A.low': 0, 'A.mid': 0.5 } }),
        at(40, 'Only HIGH: hi-hats and sparkle.', { set: { 'A.mid': 0, 'A.high': 0.5 } }),
        at(56, 'All three back in the centre.', { set: { 'A.low': 0.5, 'A.mid': 0.5 } }),
      ],
    },
  ],
  '8.2': [
    {
      label: 'Two bass lines',
      A: SIDE,
      B: NIGHT,
      beats: 32,
      moves: [
        at(0, 'Both bass lines at once. It booms, and neither one is clear.', {
          A: { play: bar(32) },
          B: { play: bar(16) },
          set: { 'B.volume': 0.8 },
        }),
      ],
    },
    {
      label: 'One bass line',
      A: SIDE,
      B: NIGHT,
      beats: 32,
      start: { 'B.low': 0 },
      moves: [
        at(0, 'The same moment with LOW down on Deck B. Clean and tight.', {
          A: { play: bar(32) },
          B: { play: bar(16) },
          set: { 'B.volume': 0.8 },
        }),
      ],
    },
  ],
  '8.3': [
    {
      label: 'Make space',
      A: SOFT,
      B: MAIN,
      beats: 64,
      start: { 'B.low': 0 },
      moves: [
        at(0, 'Two melodies compete.', {
          A: { play: bar(32) },
          B: { play: bar(32) },
          set: { 'B.volume': 0.75 },
        }),
        at(16, 'MID goes down on Deck B. The piano on Deck A is clear.', {
          set: { 'B.mid': 0.15 },
          over: 4,
        }),
        at(32, 'HIGH goes down too. The hi-hats calm down.', { set: { 'B.high': 0.2 }, over: 4 }),
        at(48, 'Now give the space to Deck B instead.', {
          set: { 'B.mid': 0.5, 'B.high': 0.5, 'A.mid': 0.1 },
          over: 4,
        }),
      ],
    },
  ],
  '8.4': [
    swapMix('With a bass swap', NIGHT, MAIN),
    {
      label: 'Without one',
      A: NIGHT,
      B: MAIN,
      beats: 80,
      moves: [
        at(0, 'The same mix, but nobody touches LOW.', { A: { play: bar(92) } }),
        at(16, 'Deck B comes in with all its bass.', {
          B: { play: bar(8) },
          set: { 'B.volume': 0.8 },
          over: 12,
        }),
        at(48, 'Two bass lines. Hear the boom and the fight.'),
        at(56, 'It clears only when Deck A is gone.', { set: { 'A.volume': 0 }, over: 8 }),
      ],
    },
  ],
  '8.5': [
    {
      label: 'Both directions',
      A: SIDE,
      beats: 72,
      moves: [
        at(0, 'The filter is in the centre. It does nothing.', { A: { play: bar(64) } }),
        at(8, 'Left: the top disappears, as if through a wall.', {
          set: { 'A.filter': 0.05 },
          over: 14,
        }),
        at(26, 'Back to the centre.', { set: { 'A.filter': 0.5 }, over: 6 }),
        at(40, 'Right: the bass disappears, like a small radio.', {
          set: { 'A.filter': 0.92 },
          over: 14,
        }),
        at(60, 'Back on the "one".', { set: { 'A.filter': 0.5 }, over: 4 }),
      ],
    },
  ],
  '8.6': [
    {
      label: 'Boosting',
      A: MAIN,
      beats: 40,
      moves: [
        at(0, 'Normal sound.', { A: { play: bar(64) } }),
        at(8, 'All three knobs past the centre. Louder, but harsh, and the bar is red.', {
          set: { 'A.low': 0.9, 'A.mid': 0.9, 'A.high': 0.9 },
          over: 4,
        }),
        at(28, 'Back to the centre.', { set: { 'A.low': 0.5, 'A.mid': 0.5, 'A.high': 0.5 } }),
      ],
    },
    {
      label: 'Cutting',
      A: MAIN,
      beats: 40,
      moves: [
        at(0, 'Normal sound.', { A: { play: bar(64) } }),
        at(8, 'You want more bass? Turn MID and HIGH down a little. It stays clean.', {
          set: { 'A.mid': 0.38, 'A.high': 0.38 },
          over: 4,
        }),
      ],
    },
  ],

  '9.1': [
    swapMix('Clean', SIDE, NIGHT),
    {
      label: 'Messy',
      A: SIDE,
      B: NIGHT,
      beats: 48,
      bpmB: 123,
      moves: [
        at(0, 'The same two tracks.', { A: { play: bar(92) } }),
        at(10, 'Started between phrases, off the beat, with both basses in.', {
          B: { play: bar(16) + 0.4 },
          set: { 'B.volume': 0.8 },
          over: 2,
        }),
        at(28, 'Nothing lines up: not the beat, the phrase or the bass.'),
      ],
    },
  ],
  '9.2': [
    {
      label: 'Phrases line up',
      A: NIGHT,
      B: MAIN,
      beats: 72,
      start: { 'B.low': 0.2 },
      moves: [
        at(0, 'Night Bus is in its last loud phrase.', { A: { play: bar(92) } }),
        at(16, 'The outro begins, and Deck B starts at that moment.', {
          B: { play: bar(8) },
          set: { 'B.volume': 0.8 },
          over: 8,
        }),
        at(48, 'Both tracks change together. It sounds planned.', {
          set: { 'A.low': 0, 'B.low': 0.5 },
        }),
      ],
    },
    {
      label: 'Phrases cross',
      A: NIGHT,
      B: MAIN,
      beats: 72,
      start: { 'B.low': 0.2 },
      moves: [
        at(0, 'Night Bus is in its last loud phrase.', { A: { play: bar(92) } }),
        at(8, 'Deck B starts two bars early.', {
          B: { play: bar(8) },
          set: { 'B.volume': 0.8 },
          over: 8,
        }),
        at(40, 'Its new part arrives in the middle of a Deck A phrase. It feels random.', {
          set: { 'A.low': 0, 'B.low': 0.5 },
        }),
      ],
    },
  ],
  '9.3': [swapMix('Outro into intro', SIDE, MAIN)],
  '9.4': [
    {
      label: 'A long blend',
      A: SOFT,
      B: NIGHT,
      beats: 128,
      start: { 'B.low': 0, 'B.mid': 0.2, 'B.high': 0.2 },
      moves: [
        at(0, 'Soft Morning plays. Deck B is ready.', { A: { play: bar(84) } }),
        at(16, 'Deck B rises over 32 beats. You hardly notice it.', {
          B: { play: 0 },
          set: { 'B.volume': 0.8 },
          over: 32,
        }),
        at(50, 'Its HIGH opens: new hi-hats.', { set: { 'B.high': 0.5 }, over: 12 }),
        at(64, 'Its MID opens.', { set: { 'B.mid': 0.5 }, over: 14 }),
        at(79, 'The bass swap, on the new phrase.', { set: { 'A.low': 0, 'B.low': 0.5 } }),
        at(84, 'Deck A steps back over 28 beats.', {
          set: { 'A.mid': 0.1, 'A.volume': 0 },
          over: 28,
        }),
        quietly(112, { A: { stop: true } }),
        at(114, 'Night Bus has taken over, and nobody heard a join.'),
      ],
    },
  ],
  '9.5': [
    {
      label: 'A cut into the drop',
      A: NIGHT,
      B: MAIN,
      beats: 48,
      start: { 'B.volume': 0.8, crossfader: 0 },
      moves: [
        at(0, 'Night Bus is building up.', { A: { play: bar(58) } }),
        at(12, 'LOW goes down. The tension rises.', { set: { 'A.low': 0 }, over: 4 }),
        at(24, 'Cut! Main Room drops on "one".', {
          B: { play: bar(64) },
          A: { stop: true },
          set: { crossfader: 1 },
          over: 0,
          press: 'Pad 4 on Deck B',
        }),
      ],
    },
  ],
  '9.6': [
    swapMix('Keep it steady', SIDE, NIGHT),
    {
      label: 'Lift it',
      A: SOFT,
      B: MAIN,
      beats: 48,
      start: { 'B.volume': 0.8, crossfader: 0 },
      moves: [
        at(0, 'Soft Morning builds up.', { A: { play: bar(58) } }),
        at(24, 'A cut into the Main Room drop. The energy jumps.', {
          B: { play: bar(64) },
          A: { stop: true },
          set: { crossfader: 1 },
          over: 0,
        }),
      ],
    },
    {
      label: 'Calm it',
      A: MAIN,
      B: SOFT,
      beats: 56,
      moves: [
        at(0, 'Main Room at full strength.', { A: { play: bar(64) } }),
        at(16, 'Soft Morning enters in its breakdown, and the filter thins Deck A.', {
          B: { play: bar(48) },
          set: { 'B.volume': 0.8, 'A.filter': 0.85 },
          over: 12,
        }),
        at(30, 'Deck A goes. The room can breathe.', { set: { 'A.volume': 0 }, over: 4 }),
      ],
    },
  ],
  '9.7': [
    {
      label: 'Fix it with a nudge',
      A: SIDE,
      B: NIGHT,
      beats: 48,
      moves: [
        at(0, 'The mix has slipped. You hear two kicks.', {
          A: { play: bar(20) },
          B: { play: bar(8) - 0.3 },
          set: { 'B.volume': 0.8 },
        }),
        at(8, 'First, make it quieter: lower Deck B.', { set: { 'B.volume': 0.35 }, over: 2 }),
        at(14, 'Nudge it back into place.', { B: { nudge: 0.3 }, press: 'Outer ring, Deck B' }),
        at(22, 'Together again. Bring it back up.', { set: { 'B.volume': 0.8 }, over: 6 }),
      ],
    },
    {
      label: 'Get out quickly',
      A: SIDE,
      B: NIGHT,
      beats: 48,
      moves: [
        at(0, 'The mix has slipped badly.', {
          A: { play: bar(20) },
          B: { play: bar(16) - 0.4 },
          set: { 'B.volume': 0.8 },
        }),
        at(12, 'On the next "one", take Deck A out. One track is always in time with itself.', {
          set: { 'A.volume': 0 },
        }),
        at(24, 'The room forgets it in a few seconds.'),
      ],
    },
  ],

  '10.1': [
    {
      label: 'Four modes',
      A: SIDE,
      beats: 80,
      moves: [
        at(0, 'HOT CUE: jump to a saved place.', { A: { play: bar(32) }, press: 'HOT CUE, pad 2' }),
        at(16, 'LOOP: hold a pad to repeat a tiny piece.', {
          A: { play: bar(36), loop: 0.5 },
          press: 'LOOP, pad 4',
        }),
        quietly(20, { A: { play: bar(37) } }),
        at(32, 'SLICER: play the slices of a bar in a new order.', {
          A: { play: bar(40), loop: 0.5 },
          press: 'SLICER, pad 1',
        }),
        quietly(33, { A: { play: bar(40) + 1, loop: 0.5 }, press: 'SLICER, pad 3' }),
        quietly(34, { A: { play: bar(40), loop: 0.5 }, press: 'SLICER, pad 1' }),
        quietly(35, { A: { play: bar(40) + 1, loop: 0.5 }, press: 'SLICER, pad 3' }),
        quietly(36, { A: { play: bar(41) } }),
        at(48, 'SAMPLER: play a short sound over the track.', {
          hit: 'clap',
          press: 'SAMPLER, pad 2',
        }),
        quietly(49, { hit: 'clap', press: 'SAMPLER, pad 2' }),
        quietly(50, { hit: 'clap', press: 'SAMPLER, pad 2' }),
        at(64, 'Back to HOT CUE, the safe mode.', { press: 'HOT CUE' }),
      ],
    },
  ],
  '10.2': [
    {
      label: 'Make a new version',
      A: MAIN,
      beats: 80,
      moves: [
        at(0, 'Pad 1: the start.', { A: { play: 0 }, press: 'Pad 1' }),
        at(16, 'Pad 1 again. The intro is now longer.', { A: { play: 0 }, press: 'Pad 1' }),
        at(32, 'Pad 4: straight to the drop.', { A: { play: bar(64) }, press: 'Pad 4' }),
        at(48, 'Pad 3: the breakdown.', { A: { play: bar(48) }, press: 'Pad 3' }),
        at(64, 'Pad 4: a second drop.', { A: { play: bar(64) }, press: 'Pad 4' }),
      ],
    },
  ],
  '10.3': [
    {
      label: 'A roll before the drop',
      A: NIGHT,
      beats: 48,
      moves: [
        at(0, 'Night Bus is about to change.', { A: { play: bar(28) } }),
        at(8, 'Hold pad 5: one beat repeats.', {
          A: { play: bar(30), loop: 1 },
          press: 'Pad 5: 1 beat',
        }),
        at(12, 'Pad 4: half a beat.', { A: { play: bar(30), loop: 0.5 }, press: 'Pad 4: 1/2' }),
        at(14, 'Pad 3: a quarter.', { A: { play: bar(30), loop: 0.25 }, press: 'Pad 3: 1/4' }),
        at(16, 'Let go on "one". The song carries on where it should be.', {
          A: { play: bar(32) },
        }),
      ],
    },
  ],
  '10.4': [
    {
      label: 'Play the slices',
      A: MAIN,
      beats: 56,
      moves: [
        at(0, 'One bar, as it is.', { A: { play: bar(64), loop: 4 } }),
        ...[16, 24].flatMap((from) => [
          at(from, 'The same bar with its slices in a new order: 1, 1, 3, 5, 1, 7, 3, 3.', {
            A: { play: bar(64), loop: 0.5 },
            press: 'Pad 1',
          }),
          ...[
            [1, 1],
            [2, 2],
            [3, 0],
            [4, 3],
            [5, 1],
          ].map(([step = 0, slice = 0]) =>
            quietly(from + step, {
              A: { play: bar(64) + slice, loop: 0.5 },
              press: `Pad ${String(slice * 2 + 1)}`,
            }),
          ),
        ]),
        at(32, 'Let go. The normal bar returns.', { A: { play: bar(64), loop: 4 } }),
      ],
    },
  ],
  '10.5': [
    {
      label: 'With taste',
      A: SOFT,
      beats: 48,
      moves: [
        at(0, 'A calm track.', { A: { play: bar(28) } }),
        at(14, 'Two claps lead into the new phrase.', { hit: 'clap', press: 'Pad 2: clap' }),
        quietly(15, { hit: 'clap', press: 'Pad 2: clap' }),
        at(16, 'One note on the "one".', { hit: 'note', press: 'Pad 4: note' }),
        at(32, 'Then nothing. The silence makes the next sound special.'),
      ],
    },
    {
      label: 'Too much',
      A: SOFT,
      beats: 32,
      moves: [
        at(0, 'Sounds everywhere, on no beat in particular.', { A: { play: bar(28) } }),
        ...[2.3, 3.1, 4.6, 5.2, 7.7, 8.4, 9.9, 10.3, 11.6, 13.2, 14.7, 15.4, 17.3, 18.8, 19.2].map(
          (beat, index) =>
            quietly(beat, {
              hit: index % 3 === 0 ? 'note' : 'clap',
              pitch: (index * 5) % 12,
              press: index % 3 === 0 ? 'Pad 4: note' : 'Pad 2: clap',
            }),
        ),
        at(22, 'Now the song is hard to hear.'),
      ],
    },
  ],
  '10.6': [
    {
      label: 'One sound, many notes',
      A: NIGHT,
      beats: 48,
      moves: [
        at(0, 'Drums only, so there is room for a tune.', { A: { play: 0 } }),
        at(8, 'Pad 1 is the original note.', { hit: 'note', press: 'Pad 1' }),
        quietly(10, { hit: 'note', press: 'Pad 1' }),
        at(12, 'Pads 2 to 4 are higher.', { hit: 'note', pitch: 1, press: 'Pad 2' }),
        quietly(13, { hit: 'note', pitch: 2, press: 'Pad 3' }),
        quietly(14, { hit: 'note', pitch: 3, press: 'Pad 4' }),
        ...[16, 24, 32].flatMap((from) => [
          at(from, 'Put together, they make a tune.', { hit: 'note', press: 'Pad 1' }),
          quietly(from + 1.5, { hit: 'note', pitch: 3, press: 'Pad 4' }),
          quietly(from + 3, { hit: 'note', pitch: 2, press: 'Pad 3' }),
          quietly(from + 4.5, { hit: 'note', press: 'Pad 1' }),
        ]),
      ],
    },
  ],
  '10.7': [
    {
      label: 'On, then off',
      A: SIDE,
      effect: 'echo',
      beats: 48,
      moves: [
        at(0, 'Side Street with no effect.', { A: { play: bar(32) } }),
        at(12, 'Tap pad 1. An echo starts.', { set: { 'A.fx': 0.5 }, over: 0, press: 'Pad 1' }),
        at(16, 'Tap pad 1 again. It is off.', { set: { 'A.fx': 0 }, over: 0, press: 'Pad 1' }),
        at(28, 'Once more, just before the new phrase.', {
          set: { 'A.fx': 0.5 },
          over: 0,
          press: 'Pad 1',
        }),
        at(32, 'And off on the "one".', { set: { 'A.fx': 0 }, over: 0, press: 'Pad 1' }),
      ],
    },
  ],
  '10.8': [
    {
      label: 'Drums from one bar',
      A: SOFT,
      beats: 56,
      moves: [
        at(0, 'This bar repeats: a loop is on.', { A: { play: bar(8), loop: 4 } }),
        ...[16, 20, 24, 28].flatMap((from) => [
          at(from, 'Pads 1 and 3: kick, clap, kick, clap, in a new rhythm.', {
            A: { play: bar(8), loop: 0.5 },
            press: 'Pad 1',
          }),
          quietly(from + 1, { A: { play: bar(8) + 1, loop: 0.5 }, press: 'Pad 3' }),
          quietly(from + 1.5, { A: { play: bar(8), loop: 0.5 }, press: 'Pad 1' }),
          quietly(from + 3, { A: { play: bar(8) + 1, loop: 0.5 }, press: 'Pad 3' }),
        ]),
        at(32, 'Let go, and the bar is still going round.', { A: { play: bar(8), loop: 4 } }),
      ],
    },
  ],
  '10.9': [
    {
      label: 'Jump without a stumble',
      A: NIGHT,
      beats: 64,
      moves: [
        at(0, 'Bar 33 of Night Bus.', { A: { play: bar(32) } }),
        at(16, 'Pad 8: on by eight beats. The kick never stumbles.', {
          A: { play: bar(38) },
          press: 'Pad 8: on 8',
        }),
        at(24, 'Pad 7: back by eight.', { A: { play: bar(38) }, press: 'Pad 7: back 8' }),
        at(40, 'Four quick taps of pad 8 skip eight bars, into the breakdown.', {
          A: { play: bar(50) },
          press: 'Pad 8: on 8',
        }),
      ],
    },
  ],

  '11.1': [
    fxTaste('Echo', 'echo', 'Echo: every sound repeats and fades.'),
    fxTaste('Reverb', 'reverb', 'Reverb: the track moves into a big hall.'),
    fxTaste('Flanger', 'flanger', 'Flanger: a slow sweep, like a passing jet.'),
    fxTaste('Gate', 'gate', 'Gate: the sound is chopped into pieces.'),
  ],
  '11.2': [
    {
      label: 'From a little to a lot',
      A: SOFT,
      effect: 'reverb',
      beats: 64,
      moves: [
        at(0, 'Soft Morning with no effect.', { A: { play: bar(32) } }),
        at(12, 'A little reverb. You feel it more than you hear it.', {
          set: { 'A.fx': 0.2 },
          over: 2,
        }),
        at(28, 'More. The drums are losing their punch.', { set: { 'A.fx': 0.55 }, over: 4 }),
        at(42, 'Too much. The beat is washed away.', { set: { 'A.fx': 0.9 }, over: 4 }),
        at(54, 'Off. How clear it is!', { set: { 'A.fx': 0 }, over: 0 }),
      ],
    },
  ],
  '11.3': [
    {
      label: 'Dry to wet',
      A: SIDE,
      effect: 'echo',
      beats: 64,
      moves: [
        at(0, 'Dry: only the track.', { A: { play: bar(32) } }),
        at(12, 'Turning to the middle: track and echo together.', {
          set: { 'A.fx': 0.5 },
          over: 8,
        }),
        at(28, 'Fully wet: only the echo is left.', { set: { 'A.fx': 1 }, over: 6 }),
        at(44, 'Dry again on the "one".', { set: { 'A.fx': 0 }, over: 0 }),
      ],
    },
  ],
  '11.4': [
    {
      label: 'A filter transition',
      A: SOFT,
      B: SIDE,
      beats: 80,
      start: { 'B.filter': 0.95 },
      moves: [
        at(0, 'Soft Morning reaches its outro.', { A: { play: bar(94) } }),
        at(8, 'Side Street enters thin, with its filter to the right.', {
          B: { play: bar(8) },
          set: { 'B.volume': 0.8 },
          over: 10,
        }),
        at(24, 'Its filter opens. The track grows.', { set: { 'B.filter': 0.5 }, over: 15 }),
        at(40, 'Now Deck A gets thin instead.', { set: { 'A.filter': 0.95 }, over: 14 }),
        at(58, 'Its fader goes down. Side Street has the room.', {
          set: { 'A.volume': 0 },
          over: 6,
        }),
        quietly(66, { A: { stop: true } }),
      ],
    },
  ],
  '11.5': [
    {
      label: 'Baby scratch',
      A: SIDE,
      beats: 56,
      moves: [
        at(0, 'Drums to scratch over.', { A: { play: 0 } }),
        at(8, 'Slow: forward, back, one move on each beat.', { hit: 'scratch', press: 'Forward' }),
        ...[9, 10, 11, 12, 13, 14, 15].map((beat) => scratchMove(beat)),
        at(24, 'Twice as fast, still in time.', { hit: 'scratch', press: 'Forward' }),
        ...Array.from({ length: 15 }, (_, index) => scratchMove(24.5 + index / 2, index)),
        at(36, 'A rhythm: long, short, short.', { hit: 'scratch', press: 'Forward' }),
        ...[37, 37.5, 38, 39, 39.5, 40, 41, 41.5, 42, 43, 43.5].map((beat, index) =>
          scratchMove(beat, index),
        ),
        at(46, 'And stop. Let the track speak.'),
      ],
    },
  ],
  '11.6': [
    {
      label: 'In the right place',
      A: MAIN,
      effect: 'echo',
      beats: 56,
      moves: [
        at(0, 'Main Room, near the end of a phrase.', { A: { play: bar(76) } }),
        at(12, 'Echo in the last bar only.', { set: { 'A.fx': 0.6 }, over: 0, press: 'FX ON' }),
        at(16, 'Off on the "one". The new phrase feels huge.', {
          set: { 'A.fx': 0 },
          over: 0,
          press: 'FX ON',
        }),
      ],
    },
    {
      label: 'All the time',
      A: MAIN,
      effect: 'echo',
      beats: 40,
      moves: [
        at(0, 'The same place, with the echo on from start to end.', {
          A: { play: bar(76) },
          set: { 'A.fx': 0.6 },
          over: 0,
          press: 'FX ON',
        }),
        at(16, 'The new phrase arrives, and you hardly notice.'),
      ],
    },
  ],

  '12.1': [
    swapMix('First change', SOFT, SIDE),
    swapMix('Second change', SIDE, MAIN),
    swapMix('Third change', MAIN, NIGHT),
  ],
  '12.2': FOUR_TASTES,
  '12.3': [
    {
      label: 'Leave in the outro',
      A: SIDE,
      B: MAIN,
      beats: 56,
      start: { 'B.low': 0 },
      moves: [
        at(0, 'The outro of Side Street: drums and bass, plenty of space.', {
          A: { play: bar(96) },
        }),
        at(8, 'Main Room fits in easily.', {
          B: { play: bar(10) },
          set: { 'B.volume': 0.8 },
          over: 8,
        }),
        at(32, 'The basses change over on the phrase.', {
          set: { 'A.low': 0, 'B.low': 0.5, 'A.volume': 0.3 },
        }),
      ],
    },
    {
      label: 'Leave in the breakdown',
      A: SIDE,
      B: MAIN,
      beats: 56,
      moves: [
        at(0, 'The breakdown of Side Street. No drums, so a new beat fits.', {
          A: { play: bar(48) },
        }),
        at(16, 'Main Room brings the drums.', {
          B: { play: bar(8) },
          set: { 'B.volume': 0.8 },
          over: 4,
        }),
        at(32, 'Side Street fades before its own drop.', { set: { 'A.volume': 0 }, over: 12 }),
      ],
    },
    {
      label: 'Leave in the drop',
      A: SIDE,
      B: MAIN,
      beats: 40,
      moves: [
        at(0, 'The Side Street drop, its best moment.', { A: { play: bar(64) } }),
        at(8, 'A second drop on top. Both are spoiled.', {
          B: { play: bar(64) },
          set: { 'B.volume': 0.8 },
          over: 2,
        }),
      ],
    },
  ],
  '12.4': [
    {
      label: 'Four pads for every track',
      A: NIGHT,
      beats: 64,
      moves: [
        at(0, 'Pad 1: where you start the track.', { A: { play: 0 }, press: 'Pad 1: mix in' }),
        at(16, 'Pad 2: where the bass comes in.', { A: { play: bar(16) }, press: 'Pad 2: bass' }),
        at(32, 'Pad 3: the drop.', { A: { play: bar(64) }, press: 'Pad 3: drop' }),
        at(48, 'Pad 4: the outro, where you leave.', {
          A: { play: bar(96) },
          press: 'Pad 4: mix out',
        }),
      ],
    },
  ],
  '12.5': [
    swapMix('Soft Morning to Side Street', SOFT, SIDE),
    swapMix('Side Street to Main Room', SIDE, MAIN),
    swapMix('Main Room to Night Bus', MAIN, NIGHT),
  ],
  '12.6': [
    {
      label: 'A clean recording',
      A: SIDE,
      B: NIGHT,
      beats: 40,
      moves: [
        at(0, 'Two decks with room to spare. This records well.', {
          A: { play: bar(96) },
          B: { play: bar(8) },
          set: { 'A.volume': 0.55, 'B.volume': 0.55 },
        }),
      ],
    },
    {
      label: 'Recorded too loud',
      A: SIDE,
      B: NIGHT,
      beats: 40,
      start: { 'A.gain': 0.95, 'B.gain': 0.95 },
      moves: [
        at(0, 'The same mix in the red. You cannot repair this later.', {
          A: { play: bar(96) },
          B: { play: bar(8) },
          set: { 'B.volume': 0.8 },
        }),
      ],
    },
  ],
  '12.7': [
    {
      label: 'Timing problem',
      A: SOFT,
      B: NIGHT,
      beats: 32,
      moves: [
        at(0, 'A double kick, like a galloping horse. The beats are apart.', {
          A: { play: bar(96) },
          B: { play: bar(8) - 0.3 },
          set: { 'B.volume': 0.75 },
        }),
      ],
    },
    {
      label: 'Phrasing problem',
      A: SOFT,
      B: NIGHT,
      beats: 40,
      moves: [
        at(0, 'The beats are fine.', {
          A: { play: bar(88) },
          B: { play: bar(13) },
          set: { 'B.volume': 0.75 },
        }),
        at(12, 'But the new bass arrives in the middle of a phrase.'),
      ],
    },
    {
      label: 'Level problem',
      A: SOFT,
      B: NIGHT,
      beats: 40,
      start: { 'A.gain': 0.3, 'B.gain': 0.75 },
      moves: [
        at(0, 'Soft Morning is a little quiet.', { A: { play: bar(88) } }),
        at(16, 'Night Bus is suddenly much louder.', {
          B: { play: bar(32) },
          A: { stop: true },
          set: { 'B.volume': 0.8 },
          over: 0,
        }),
      ],
    },
  ],
  '12.8': [
    {
      label: 'What a good result sounds like',
      A: SIDE,
      B: NIGHT,
      beats: 112,
      start: { 'B.low': 0 },
      moves: [
        at(0, 'Side Street plays its last loud phrase.', { A: { play: bar(88) } }),
        at(12, 'Deck B is checked in the headphones.', {
          B: { play: bar(3) },
          set: { 'B.phones': 1 },
          press: 'Headphone button B',
        }),
        quietly(28, { B: { stop: true }, set: { 'B.phones': 0 }, press: 'CUE on Deck B' }),
        at(32, 'Started on the phrase, with no Sync.', {
          B: { play: bar(8) },
          press: 'Play on Deck B',
        }),
        at(36, 'A slow rise with the bass out.', { set: { 'B.volume': 0.8 }, over: 20 }),
        at(63, 'The bass swap, on "one".', { set: { 'A.low': 0, 'B.low': 0.5 } }),
        at(68, 'Deck A leaves with the filter and the fader.', {
          set: { 'A.filter': 0.85, 'A.volume': 0 },
          over: 20,
        }),
        at(92, 'Night Bus alone. Steady, clean and on the phrase.', { A: { stop: true } }),
      ],
    },
  ],
};

function fxTaste(
  label: string,
  effect: NonNullable<MixVersion['effect']>,
  say: string,
): MixVersion {
  return {
    label,
    A: NIGHT,
    effect,
    beats: 40,
    moves: [
      at(0, 'Night Bus with no effect.', { A: { play: bar(32) } }),
      at(12, say, { set: { 'A.fx': 0.5 }, over: 0, press: 'FX ON' }),
      at(28, 'Off again.', { set: { 'A.fx': 0 }, over: 0, press: 'FX ON' }),
    ],
  };
}

/** Every second scratch goes back, which sounds a little lower. */
function scratchMove(beat: number, index = beat): Move {
  const forward = index % 2 === 1 && Number.isInteger(index);
  return quietly(beat, {
    hit: 'scratch',
    pitch: forward ? 0 : -4,
    press: forward ? 'Forward' : 'Back',
  });
}

export function findMixExample(lessonId: string): MixExampleSpec | undefined {
  return BY_NUMBER[lessonId.replace('lesson-', '').replace('-', '.')];
}
