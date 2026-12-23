export type ControlZone = 'back' | 'deck' | 'browse' | 'mixer' | 'listening' | 'front';

export interface ControllerControl {
  id: string;
  name: string;
  zone: ControlZone;
  /** Where to look, read from the layout drawing in the Hercules MK2 manual. */
  where: string;
}

/**
 * Inpulse 300 MK2 controls, grouped by job. Checked against the Hercules MK2 manual and
 * the DJUCED MK2 mapping. "deck" controls appear once on each side of the controller.
 */
export const CONTROLS: readonly ControllerControl[] = [
  { id: 'usb', name: 'USB port', zone: 'back', where: 'Back panel, beside the speaker output' },
  { id: 'speaker-output', name: 'Speaker output (RCA)', zone: 'back', where: 'Back panel' },
  { id: 'jog-wheel', name: 'Jog wheel', zone: 'deck', where: 'The large wheel' },
  {
    id: 'play',
    name: 'Play/pause',
    zone: 'deck',
    where: 'Bottom of the button column beside the pads',
  },
  { id: 'cue', name: 'CUE', zone: 'deck', where: 'Just above play/pause' },
  { id: 'sync', name: 'SYNC', zone: 'deck', where: 'Between SHIFT and CUE' },
  { id: 'shift', name: 'SHIFT', zone: 'deck', where: 'Top of the button column beside the pads' },
  {
    id: 'tempo-fader',
    name: 'Tempo fader',
    zone: 'deck',
    where: 'The long fader to the right of the pads',
  },
  {
    id: 'tempo-arrows',
    name: 'Tempo guide arrows',
    zone: 'deck',
    where: 'Just right of the tempo fader',
  },
  {
    id: 'beat-align-arrows',
    name: 'Beat align arrows',
    zone: 'deck',
    where: 'Just under the jog wheel',
  },
  { id: 'loop', name: 'Loop buttons', zone: 'deck', where: 'Below the jog wheel, on its left' },
  {
    id: 'effects',
    name: 'FX button and knobs',
    zone: 'deck',
    where: 'Along the top, above the jog wheel',
  },
  { id: 'slip', name: 'SLIP', zone: 'deck', where: 'Lower right of the jog wheel, under Q' },
  {
    id: 'quantize',
    name: 'Quantize (Q)',
    zone: 'deck',
    where: 'Lower right of the jog wheel, above SLIP',
  },
  {
    id: 'pads',
    name: '8 pads and mode buttons',
    zone: 'deck',
    where: 'Bottom of the deck, with the mode buttons above the pads',
  },
  { id: 'browser-knob', name: 'Browser knob', zone: 'browse', where: 'Top centre' },
  {
    id: 'load',
    name: 'LOAD (one per deck)',
    zone: 'browse',
    where: 'Top of the centre section, one on each side',
  },
  { id: 'assistant', name: 'ASSISTANT', zone: 'browse', where: 'Under the browser knob' },
  { id: 'gain', name: 'Gain (one per deck)', zone: 'mixer', where: 'Top of each mixer column' },
  {
    id: 'eq',
    name: 'HIGH, MID, LOW (per deck)',
    zone: 'mixer',
    where: 'Under GAIN in each mixer column',
  },
  {
    id: 'filter',
    name: 'FILTER (one per deck)',
    zone: 'mixer',
    where: 'Bottom knob of each mixer column',
  },
  {
    id: 'channel-fader',
    name: 'Channel fader (one per deck)',
    zone: 'mixer',
    where: 'Either side of the level meters',
  },
  {
    id: 'level-meters',
    name: 'Level meters',
    zone: 'mixer',
    where: 'Between the two channel faders',
  },
  {
    id: 'crossfader',
    name: 'Crossfader',
    zone: 'mixer',
    where: 'Bottom centre, the fader that moves sideways',
  },
  {
    id: 'deck-headphone-button',
    name: 'Deck headphone buttons',
    zone: 'listening',
    where: 'In the row above the channel faders, one on each side',
  },
  {
    id: 'master-headphone-button',
    name: 'Master headphone button',
    zone: 'listening',
    where: 'Between the two deck headphone buttons',
  },
  {
    id: 'headphone-volume',
    name: 'HEADPHONES volume',
    zone: 'listening',
    where: 'Centre column, under the MASTER knob',
  },
  {
    id: 'master-volume',
    name: 'MASTER volume',
    zone: 'listening',
    where: 'Centre column, above the HEADPHONES knob',
  },
  {
    id: 'beatmatch-guide',
    name: 'BEATMATCH GUIDE',
    zone: 'listening',
    where: 'Under the MASTER headphone button',
  },
  {
    id: 'headphone-output',
    name: 'Headphone jack (3.5 mm)',
    zone: 'front',
    where: 'Front edge, near the centre',
  },
];

export function findControl(id: string): ControllerControl | undefined {
  return CONTROLS.find((control) => control.id === id);
}
