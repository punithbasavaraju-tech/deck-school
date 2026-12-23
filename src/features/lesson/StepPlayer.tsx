import {
  ArrowLeft,
  ArrowRight,
  CircleCheck,
  Ear,
  Laptop,
  Lightbulb,
  PencilLine,
} from 'lucide-react';
import { useState } from 'react';
import { ControllerDiagram } from '../controller-guide/ControllerDiagram';
import { findPart } from '../controller-guide/layout';
import { pictureSteps, type StepPicture } from '../controller-guide/readStep';
import { DjucedScreen } from '../djuced-screen/DjucedScreen';
import { readRegions } from '../djuced-screen/regions';
import styles from './StepPlayer.module.css';
import { StepTimer } from './StepTimer';

interface Props {
  lessonId: string;
  steps: readonly string[];
  /** "Watch" shows how it is done. "Do" asks the learner to do it and offers a timer. */
  mode: 'watch' | 'do';
}

const ICONS = { listen: Ear, write: PencilLine, think: Lightbulb, computer: Laptop };

const PROMPTS = {
  listen: 'Listen',
  count: 'Count along: 1, 2, 3, 4',
  write: 'Write it down',
  think: 'Think it through',
  computer: 'On your laptop',
};

function Picture({ text, picture }: { text: string; picture: StepPicture }) {
  if (picture.highlights.length > 0) {
    const names = picture.highlights.map(({ partId }) => findPart(partId)?.name).join(', ');
    return (
      <ControllerDiagram
        highlights={picture.highlights}
        description={`Drawing of the controller with these parts lit: ${names}.`}
      />
    );
  }
  const regions = picture.activity === 'computer' ? readRegions(text) : [];
  if (regions.length > 0) return <DjucedScreen lit={regions} />;
  return (
    <div className={styles.activity}>
      {picture.activity === 'count' ? (
        <span className={styles.beats} aria-hidden="true">
          {[1, 2, 3, 4].map((beat) => (
            <span key={beat}>{beat}</span>
          ))}
        </span>
      ) : (
        (() => {
          const Icon = ICONS[picture.activity];
          return <Icon aria-hidden="true" size={72} strokeWidth={1.5} />;
        })()
      )}
      <span>{PROMPTS[picture.activity]}</span>
    </div>
  );
}

/** Shows written steps one at a time, each with a picture of what to touch. */
export function StepPlayer({ lessonId, steps, mode }: Props) {
  const [position, setPosition] = useState(0);
  const pictures = pictureSteps(lessonId, steps);
  const text = steps[position];
  const picture = pictures[position];
  const doing = mode === 'do';

  if (text === undefined || picture === undefined) {
    return (
      <div className={styles.player}>
        <p className={styles.done} role="status">
          <CircleCheck aria-hidden="true" size={24} />
          {doing ? 'You did every step.' : 'That is the whole move. Now it is your turn.'}
        </p>
        <button
          type="button"
          className="button buttonQuiet"
          onClick={() => {
            setPosition(0);
          }}
        >
          {doing ? 'Do it again' : 'Watch again'}
        </button>
      </div>
    );
  }

  const last = position === steps.length - 1;
  return (
    <div className={styles.player}>
      <div className={styles.progress} aria-hidden="true">
        {steps.map((step, index) => (
          <span key={step} data-done={index <= position || undefined} />
        ))}
      </div>
      <div className={styles.words} aria-live="polite">
        <span className={styles.count}>
          Step {position + 1} of {steps.length}
        </span>
        <p>{text}</p>
      </div>
      <Picture text={text} picture={picture} />
      {doing && picture.seconds !== undefined && (
        <StepTimer key={position} seconds={picture.seconds} />
      )}
      <div className={styles.buttons}>
        <button
          type="button"
          className="button buttonQuiet"
          disabled={position === 0}
          onClick={() => {
            setPosition(position - 1);
          }}
        >
          <ArrowLeft aria-hidden="true" size={20} /> Back
        </button>
        <button
          type="button"
          className="button"
          onClick={() => {
            setPosition(position + 1);
          }}
        >
          {doing ? 'Done' : 'Next'}
          {last ? null : <ArrowRight aria-hidden="true" size={20} />}
        </button>
      </div>
    </div>
  );
}
