import type { Prompt } from './ChooseExercise';
import type { FxTaskName } from './fxTasks';
import type { TapGoal } from './judge';
import type { MixerTaskName } from './mixer';
import type { PadModeName } from './pads';

export type ExerciseSpec =
  | { kind: 'tap'; intro: string; goal: TapGoal; bpm?: number }
  | {
      kind: 'beatmatch';
      intro: string;
      bpmB: number;
      arrows?: boolean;
      waves?: boolean;
      numbers?: boolean;
      nudgeOnly?: boolean;
    }
  | { kind: 'mixer'; task: MixerTaskName }
  | { kind: 'pads'; mode: PadModeName }
  | { kind: 'fx'; task: FxTaskName }
  | { kind: 'cue'; task: 'behaviour' | 'precise' }
  | { kind: 'grid' }
  | {
      kind: 'order';
      intro: string;
      items: readonly string[];
      levels?: readonly number[];
      success: string;
    }
  | {
      kind: 'choose';
      intro: string;
      options: readonly string[];
      shape?: readonly number[];
      prompts: readonly Prompt[];
    };
