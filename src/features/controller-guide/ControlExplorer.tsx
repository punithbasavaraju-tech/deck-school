import { useState } from 'react';
import { Link } from 'react-router';
import { findControl } from '../../content/controls';
import { ControllerDiagram } from './ControllerDiagram';
import styles from './ControlExplorer.module.css';
import { WHOLE } from './layout';
import { partsOfControl } from './partsOfControl';

interface Props {
  /** The controls this lesson is about, in teaching order. */
  controls: readonly { controlId: string; note: string }[];
}

/** A picture of the controller that zooms to one of the lesson's controls at a time. */
export function ControlExplorer({ controls }: Props) {
  const [chosen, setChosen] = useState<number>();
  const shown = chosen === undefined ? undefined : controls[chosen];
  const control = shown && findControl(shown.controlId);
  const highlights = shown
    ? partsOfControl(shown.controlId, 'A').map((partId) => ({ partId }))
    : controls.flatMap(({ controlId }, index) =>
        partsOfControl(controlId, 'A').map((partId, position) => ({
          partId,
          ...(position === 0 && { badge: String(index + 1) }),
        })),
      );

  return (
    <div className={styles.explorer}>
      <p>Tap a control to see it close up.</p>
      <div className={styles.choices}>
        {controls.map(({ controlId }, index) => (
          <button
            key={controlId}
            type="button"
            aria-pressed={chosen === index}
            onClick={() => {
              setChosen(chosen === index ? undefined : index);
            }}
          >
            <span aria-hidden="true">{index + 1}</span>
            {findControl(controlId)?.name}
          </button>
        ))}
      </div>
      <ControllerDiagram
        highlights={highlights}
        {...(!shown && { frame: WHOLE })}
        description={
          control
            ? `Drawing of the controller. ${control.name} is lit. ${control.where}.`
            : `Drawing of the controller with these controls lit: ${controls
                .map(({ controlId }) => findControl(controlId)?.name)
                .join(', ')}.`
        }
      />
      <div className={styles.caption} aria-live="polite">
        {control ? (
          <p>
            <strong>{control.name}.</strong> {shown.note}
            <small>Where: {control.where}</small>
            <Link to={`/controller/${control.id}`}>Open it in the controller guide</Link>
          </p>
        ) : (
          <p>
            This is your controller from above. The numbers match the buttons over the picture. Deck
            B has the same controls as Deck A.
          </p>
        )}
      </div>
    </div>
  );
}
