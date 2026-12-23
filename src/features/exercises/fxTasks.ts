export type EffectName = 'Echo' | 'Reverb' | 'Flanger' | 'Gate';

export interface FxState {
  effect: EffectName;
  on: boolean;
  wet: number;
}

export interface FxGoal {
  say: string;
  /** Bars are counted from 1 to 8. */
  done: (state: FxState, bar: number) => boolean;
}

const goal = (say: string, done: FxGoal['done']): FxGoal => ({ say, done });
const off = (say = 'Switch the effect off.') => goal(say, (s) => !s.on);

export const FX_TASKS = {
  taste: {
    intro: 'Hear four effects on the same track.',
    wet: 0.5,
    goals: [
      goal('Choose Echo and press FX ON.', (s) => s.on && s.effect === 'Echo'),
      goal('Choose Reverb. The track moves into a big room.', (s) => s.on && s.effect === 'Reverb'),
      goal('Choose Flanger. Listen for the sweep.', (s) => s.on && s.effect === 'Flanger'),
      goal('Choose Gate. The sound is chopped up.', (s) => s.on && s.effect === 'Gate'),
      off(),
    ],
  },
  amount: {
    intro: 'Start small, then add. Find the least amount you can still hear.',
    wet: 0.1,
    goals: [
      goal('Choose Echo and switch it on. It is very quiet.', (s) => s.on && s.effect === 'Echo'),
      goal('Turn the amount up slowly until it takes over.', (s) => s.wet > 0.85),
      goal('Turn it down until you can only just hear it.', (s) => s.wet < 0.3),
      off(),
    ],
  },
  dryWet: {
    intro: 'Left is dry, the plain track. Right is wet, only the effect.',
    wet: 0,
    goals: [
      goal(
        'Choose Reverb and switch it on. Nothing changes, because it is fully dry.',
        (s) => s.on && s.effect === 'Reverb',
      ),
      goal('Turn Dry/Wet slowly to the middle.', (s) => s.wet >= 0.45),
      goal('Go fully wet. The track disappears behind the effect.', (s) => s.wet > 0.95),
      goal('On a "one", turn it back to dry.', (s) => s.wet < 0.05),
      off(),
    ],
  },
  moment: {
    intro: 'One effect, in one place. Watch the bar number.',
    wet: 0.5,
    goals: [
      goal(
        'Choose Echo, but leave it off. Set it up before you need it.',
        (s) => !s.on && s.effect === 'Echo',
      ),
      goal('Wait for bar 8, then switch it on.', (s, bar) => s.on && bar === 8),
      off('On the next "one", switch it off.'),
      goal('Do it once more: on in bar 8.', (s, bar) => s.on && bar === 8),
      off('And off on the "one".'),
    ],
  },
} satisfies Record<string, { intro: string; wet: number; goals: readonly FxGoal[] }>;

export type FxTaskName = keyof typeof FX_TASKS;
