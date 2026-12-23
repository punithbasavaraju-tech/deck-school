import { type Highlight, ControllerDiagram } from './ControllerDiagram';
import styles from './DiagramPicker.module.css';
import type { Part } from './layout';
import { type View, VIEWS } from './views';

interface Props {
  view: View;
  onView: (view: View) => void;
  highlights?: readonly Highlight[];
  /** What a tap does, such as "Tap a control to answer." */
  hint: string;
  onPick: (part: Part | undefined) => void;
}

/** The controller in three close-ups. Every control on it can be tapped. */
export function DiagramPicker({ view, onView, highlights = [], hint, onPick }: Props) {
  return (
    <>
      <div className={styles.views} role="group" aria-label="Part of the controller">
        {(Object.keys(VIEWS) as View[]).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={view === key}
            onClick={() => {
              onView(key);
            }}
          >
            {VIEWS[key].name}
          </button>
        ))}
      </div>
      <div className={styles.picture}>
        <ControllerDiagram
          frame={VIEWS[view].box}
          highlights={highlights}
          description={`Drawing of ${VIEWS[view].name} on the controller. ${hint}`}
          onPick={onPick}
        />
      </div>
    </>
  );
}
