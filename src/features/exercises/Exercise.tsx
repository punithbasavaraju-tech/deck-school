import { BeatmatchExercise } from './BeatmatchExercise';
import { ChooseExercise } from './ChooseExercise';
import { CueExercise } from './CueExercise';
import type { ExerciseSpec } from './exerciseSpec';
import { FxExercise } from './FxExercise';
import { GridExercise } from './GridExercise';
import { MixerExercise } from './MixerExercise';
import { OrderExercise } from './OrderExercise';
import { PadsExercise } from './PadsExercise';
import { TapExercise } from './TapExercise';

/** The on-screen exercise of a lesson. */
export function Exercise({ spec }: { spec: ExerciseSpec }) {
  switch (spec.kind) {
    case 'tap':
      return <TapExercise {...spec} />;
    case 'beatmatch':
      return <BeatmatchExercise {...spec} />;
    case 'mixer':
      return <MixerExercise task={spec.task} />;
    case 'pads':
      return <PadsExercise mode={spec.mode} />;
    case 'fx':
      return <FxExercise task={spec.task} />;
    case 'cue':
      return <CueExercise task={spec.task} />;
    case 'grid':
      return <GridExercise />;
    case 'order':
      return <OrderExercise {...spec} />;
    case 'choose':
      return <ChooseExercise {...spec} />;
  }
}
