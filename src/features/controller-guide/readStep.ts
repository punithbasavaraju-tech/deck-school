import { STEP_PICTURES } from '../../content/stepPictures';
import type { Highlight, Motion } from './ControllerDiagram';
import type { Deck } from './layout';

export type Activity = 'listen' | 'count' | 'write' | 'think' | 'computer';

export interface StepPicture {
  highlights: readonly Highlight[];
  /** What to show when a step does not touch the controller. */
  activity: Activity;
  /** Seconds to time, when the step names a length of time. */
  seconds?: number;
  /** The deck this step ended on, so that the next step can carry on from it. */
  deck: Deck;
}

/** [words that name a control, parts it lights]. "*" stands for the deck or decks in use. */
const NAMES: readonly (readonly [RegExp, readonly string[]])[] = [
  [/\bLOAD\b|\b[Ll]oads? (?:the|it|each|one|your|a|track|tracks|and)\b/, ['*.load']],
  [/browser knob/i, ['browser']],
  [/\bASSISTANT\b/, ['assistant']],
  [/\bgains?\b/i, ['*.gain']],
  [/\bHIGH\b/, ['*.high']],
  [/\bMID\b/, ['*.mid']],
  [/\bLOW\b/, ['*.low']],
  [/\bEQ\b/, ['*.high', '*.mid', '*.low']],
  [/\bfilters?\b(?! FX)/i, ['*.filter']],
  [/channel faders?|Deck [AB](?:’s|'s)? faders?|\bits fader\b|\bboth faders\b/i, ['*.volume']],
  [/crossfader|^Slide /i, ['crossfader']],
  [/MASTER button|master headphone button|master button/i, ['masterPhones']],
  [/\bMASTER\b(?! button)/, ['master']],
  [/\bHEADPHONES\b/, ['phonesVolume']],
  [/(?<!master )headphone buttons?|\bin (?:the|your) headphones\b|\bPrepare/i, ['*.phones']],
  [/BEATMATCH GUIDE|\bthe guide\b|\blights off\b/, ['guide']],
  [
    /Deck [AB] (?:rises|comes in|enters|opens)|\b(?:[Bb]rings?|[Rr]aises?|[Aa]dd) (?:in )?Deck [AB]|Deck [AB] back in|Deck [AB] (?:fades|thins) out|\b(?:[Ll]owers?|[Ff]ades? out) Deck [AB]/,
    ['*.volume'],
  ],
  [/[Ss]wap the bass|[Bb]ass swap/, ['A.low', 'B.low']],
  [/\b[Mm]atch(?:es)? (?:it|the|them|Deck|every|your|two)\b/, ['*.tempo', '*.jogRing']],
  [/tempo faders?/i, ['*.tempo']],
  [/top tempo arrow/i, ['*.tempoUp']],
  [/bottom tempo arrow/i, ['*.tempoDown']],
  [/(?<!top |bottom )tempo arrows?/i, ['*.tempoUp', '*.tempoDown']],
  [/arrows? under the jog wheel/i, ['*.alignLeft', '*.alignRight']],
  [/outer ring|outer edge|\bthe ring\b|\bnudg(?:e|es|ing)\b/i, ['*.jogRing']],
  [/top of the jog wheel|[Tt]ouch the top/, ['*.jogTop']],
  [/(?<!under the )(?<!top of the )jog wheels?|\bthe wheel\b/i, ['*.jogRing', '*.jogTop']],
  [/\bSLIP\b|\bVinyl mode\b/, ['*.slip']],
  [/\bQ\b/, ['*.q']],
  [/\bSYNC\b/, ['*.sync']],
  [/\bSHIFT\b|\bVinyl mode\b/, ['*.shift']],
  [/(?<!HOT )\bCUE\b/, ['*.cue']],
  [
    /\b[Pp]ress(?:es)? play\b|\bplay button\b|\bPause\b|\bpauses\b|\bTouch play\b|Deck [AB] (?:plays|is playing)|\bStart Deck\b/,
    ['*.play'],
  ],
  [
    /\b[Pp]lays? (?:it|the track|track|both|Deck|from|each|the (?:first|second|start))|^Play (?!a |the pattern|one sound)/,
    ['*.play'],
  ],
  [/HOT CUE\b|\bToneplay\b/, ['*.mode1']],
  [/\bLOOP\b|\bPad FX\b/, ['*.mode2']],
  [/\bSLICER\b|\bSlicer Loop\b/, ['*.mode3']],
  [/\bSAMPLER\b|\bBeat Jump\b/, ['*.mode4']],
  [/\b(?:open|Open|In) (?:Toneplay|Pad FX|Slicer Loop|Beat Jump)\b/, ['*.shift']],
  [/\bIN\b/, ['*.loopIn']],
  [/\bOUT\b/, ['*.loopOut']],
  [/(?<!FX )\bON\b/, ['*.loopOn']],
  [/\bFX ON\b/, ['*.fxOn']],
  [/\bDEPTH\b/, ['*.depth']],
  [/(?<!FIRST )\bBEAT\b(?! ALIGN)/, ['*.beat']],
  [/\bDry\/Wet\b/, ['*.depth', '*.beat']],
  [
    /\b[Tt]he master\b(?! (?:button|headphone))|level meters?|master meter|\bdeck meters?\b|\bmeters?\b/i,
    ['meters'],
  ],
  [/\bspeakers? (?:output|on\b)|connect them to the speaker/i, ['speakers']],
  [/headphone jack|[Pp]lug your headphones/, ['headphoneJack']],
  [/\bUSB\b|[Cc]onnect the controller|[Cc]onnect everything/, ['usb']],
];

const ALL_PADS = [1, 2, 3, 4, 5, 6, 7, 8];

/** "pads 1 to 3", "pads 5, 4 and 3", "pad 6", "Pads 2, 3 and 4", "each pad". */
function padsIn(text: string): number[] {
  const found = new Set<number>();
  for (const [, first, last] of text.matchAll(/pads? (\d) to (?:pad )?(\d)/gi)) {
    for (let pad = Number(first); pad <= Number(last); pad += 1) found.add(pad);
  }
  for (const [, list] of text.matchAll(
    /pads? (\d(?:(?:, (?:then )?(?:pad )?| and (?:pad )?)\d)*)/gi,
  )) {
    for (const digit of list?.match(/\d/g) ?? []) found.add(Number(digit));
  }
  if (found.size === 0 && /\b(?:each|one|a|the|loaded|its|filled) (?:loaded )?pads?\b/i.test(text))
    return ALL_PADS;
  if (found.size === 0 && /\bhot cue\b/.test(text)) return [1, 2, 3, 4];
  return [...found];
}

const KNOBS = /\.(gain|high|mid|low|filter|depth|beat)$|^(master|phonesVolume|browser)$/;
const FADERS = /\.(volume|tempo)$/;

function motionFor(partId: string, sentence: string): Motion | undefined {
  const up = /\b(raise|raises|rises|up|bring|brings|add|comes in|higher|open|opens)\b/i.test(
    sentence,
  );
  const down = /\b(lower|lowers|down|close|closes|fades? out|reduce)\b/i.test(sentence);
  const left = /\bleft\b/i.test(sentence);
  const right = /\bright\b/i.test(sentence);
  if (partId.endsWith('.jogRing')) {
    if (/counterclockwise/i.test(sentence)) return 'counterclockwise';
    if (/clockwise/i.test(sentence)) return 'clockwise';
    return /\b(turn|turns|nudge|nudges|move|moves|adjust)\b/i.test(sentence) ? 'turn' : undefined;
  }
  if (partId === 'crossfader') {
    if (left !== right) return left ? 'left' : 'right';
    return undefined;
  }
  if (FADERS.test(partId) && up !== down) return up ? 'up' : 'down';
  if (KNOBS.test(partId)) {
    if (partId.endsWith('.filter') && left !== right)
      return left ? 'counterclockwise' : 'clockwise';
    if (up !== down) return up ? 'clockwise' : 'counterclockwise';
    if (/\bturn/i.test(sentence)) return 'turn';
  }
  return undefined;
}

function decksIn(sentence: string, current: Deck): Deck[] {
  const a = /Deck A/.test(sentence) || /\bleft LOAD\b/.test(sentence);
  const b = /Deck B/.test(sentence) || /\bright LOAD\b/.test(sentence);
  if (a !== b) return a ? ['A'] : ['B'];
  const both =
    /\bboth (?:decks|tracks|channel|tempo|LOAD|LOW|jog|faders|filters|mixer|deck|sides)\b|\beach (?:deck|jog|track)\b|^Pause both/i;
  if (a || both.test(sentence)) return ['A', 'B'];
  return [current];
}

function secondsIn(text: string): number | undefined {
  const match = /\b(one|two|\d+)[ -](second|minute)s?\b/.exec(text);
  if (!match) return undefined;
  const amount = match[1] === 'one' ? 1 : match[1] === 'two' ? 2 : Number(match[1]);
  const seconds = amount * (match[2] === 'minute' ? 60 : 1);
  return seconds >= 10 && seconds <= 300 ? seconds : undefined;
}

function activityIn(text: string): Activity {
  if (/\b(write|note|mark|score|list|paper)\b/i.test(text)) return 'write';
  if (/\b(count|tap|clap|bars?|"one"|beats?)\b/i.test(text)) return 'count';
  if (/\b(listen|hear|sounds?|compare)\b/i.test(text)) return 'listen';
  if (
    /\b(click|folder|import|download|install|select|search|playlist|library|record|screen|panel|DJUCED|column|waveform|browser|settings|grid|analy[sz]e|laptop|file)/i.test(
      text,
    )
  ) {
    return 'computer';
  }
  return 'think';
}

/** Splits "Turn LOW down and listen to HIGH" so that each movement stays with its own control. */
const CLAUSES =
  /(?<=[.!?:;]) +|,? (?:and|then|so)(?: then)? (?=(?:the DJ |slowly )?(?:listen|hear|watch|check|notice|return|turn|press|raise|lower|move|bring|find|let|start|say|make|pause|go|play|cut|close|load|swap)(?:e?s)?\b)/;

/** "Turn it the other way" means the control from the step before. */
const SAME_CONTROL = /\b(?:[Tt]urn|[Mm]ove|[Nn]udge|[Ss]lide|[Rr]aise|[Ll]ower)s? it\b/;

/** "Repeat five times" is about whatever the step before showed. */
const AGAIN = /^(?:Repeat|Do (?:it|the same|this))\b/;

/** Works out which controls a written step talks about, so that a picture can show them. */
export function readStep(text: string, previous?: StepPicture): StepPicture {
  const found = new Map<string, Motion | undefined>();
  let deck = previous?.deck ?? 'A';
  for (const sentence of text.split(CLAUSES)) {
    const decks = decksIn(sentence, deck);
    if (decks.length === 1 && decks[0]) deck = decks[0];
    const add = (pattern: string) => {
      for (const id of pattern.startsWith('*')
        ? decks.map((d) => pattern.replace('*', d))
        : [pattern]) {
        if (!found.has(id)) found.set(id, motionFor(id, sentence));
      }
    };
    for (const [words, parts] of NAMES) if (words.test(sentence)) parts.forEach(add);
    for (const pad of padsIn(sentence)) add(`*.pad${String(pad)}`);
  }
  if (found.size === 0 && SAME_CONTROL.test(text)) {
    for (const { partId } of previous?.highlights ?? []) found.set(partId, motionFor(partId, text));
  }
  if (found.size === 0 && AGAIN.test(text)) {
    for (const { partId, motion } of previous?.highlights ?? []) {
      found.set(/^[AB]\./.test(partId) ? `${deck}${partId.slice(1)}` : partId, motion);
    }
  }
  const seconds = secondsIn(text);
  return {
    highlights: [...found].map(([partId, motion]) => ({ partId, ...(motion && { motion }) })),
    activity: activityIn(text),
    ...(seconds !== undefined && { seconds }),
    deck,
  };
}

/** Pictures for a list of steps, using the lesson's own choices where it has them. */
export function pictureSteps(lessonId: string, steps: readonly string[]): StepPicture[] {
  const chosen = STEP_PICTURES[lessonId] ?? [];
  let previous: StepPicture | undefined;
  return steps.map((text) => {
    const picture = readStep(text, previous);
    const parts = chosen.find(([start]) => text.startsWith(start))?.[1];
    previous = parts ? { ...picture, highlights: parts.split(' ').map(toHighlight) } : picture;
    return previous;
  });
}

function toHighlight(entry: string): Highlight {
  const [partId = '', motion] = entry.split(':');
  return { partId, ...(motion && { motion: motion as Motion }) };
}
