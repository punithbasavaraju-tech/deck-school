export type ControlZone = 'back' | 'deck' | 'browse' | 'mixer' | 'listening' | 'front';

export interface ControllerControl {
  id: string;
  name: string;
  zone: ControlZone;
}

/**
 * Inpulse 300 MK2 controls, grouped by job. Checked against the Hercules MK2 manual and
 * the DJUCED MK2 mapping. "deck" controls appear once on each side of the controller.
 */
export const CONTROLS: readonly ControllerControl[] = [
  { id: 'speaker-output', name: 'Speaker output (RCA)', zone: 'back' },
  { id: 'jog-wheel', name: 'Jog wheel', zone: 'deck' },
  { id: 'play', name: 'Play/pause', zone: 'deck' },
  { id: 'cue', name: 'CUE', zone: 'deck' },
  { id: 'sync', name: 'SYNC', zone: 'deck' },
  { id: 'shift', name: 'SHIFT', zone: 'deck' },
  { id: 'tempo-fader', name: 'Tempo fader', zone: 'deck' },
  { id: 'tempo-arrows', name: 'Tempo guide arrows', zone: 'deck' },
  { id: 'beat-align-arrows', name: 'Beat align arrows', zone: 'deck' },
  { id: 'loop', name: 'Loop buttons', zone: 'deck' },
  { id: 'effects', name: 'FX button and knobs', zone: 'deck' },
  { id: 'slip', name: 'SLIP', zone: 'deck' },
  { id: 'quantize', name: 'Quantize (Q)', zone: 'deck' },
  { id: 'pads', name: '8 pads and mode buttons', zone: 'deck' },
  { id: 'browser-knob', name: 'Browser knob', zone: 'browse' },
  { id: 'load', name: 'LOAD (one per deck)', zone: 'browse' },
  { id: 'assistant', name: 'ASSISTANT', zone: 'browse' },
  { id: 'gain', name: 'Gain (one per deck)', zone: 'mixer' },
  { id: 'eq', name: 'HIGH, MID, LOW (per deck)', zone: 'mixer' },
  { id: 'filter', name: 'FILTER (one per deck)', zone: 'mixer' },
  { id: 'channel-fader', name: 'Channel fader (one per deck)', zone: 'mixer' },
  { id: 'level-meters', name: 'Level meters', zone: 'mixer' },
  { id: 'crossfader', name: 'Crossfader', zone: 'mixer' },
  { id: 'deck-headphone-button', name: 'Deck headphone buttons', zone: 'listening' },
  { id: 'master-headphone-button', name: 'Master headphone button', zone: 'listening' },
  { id: 'headphone-volume', name: 'HEADPHONES volume', zone: 'listening' },
  { id: 'master-volume', name: 'MASTER volume', zone: 'listening' },
  { id: 'beatmatch-guide', name: 'BEATMATCH GUIDE', zone: 'listening' },
  { id: 'headphone-output', name: 'Headphone jack (3.5 mm)', zone: 'front' },
];

export function findControl(id: string): ControllerControl | undefined {
  return CONTROLS.find((control) => control.id === id);
}
