import { type ControlZone, CONTROLS, findControl } from '../../content/controls';
import styles from './ControllerMap.module.css';

interface Props {
  /** The controls this lesson is about, in teaching order. */
  controls: readonly { controlId: string; note: string }[];
}

/**
 * Shows which section of the controller each control belongs to. It is deliberately not a
 * drawing: the list underneath says in words where each control sits in its section.
 */
export function ControllerMap({ controls }: Props) {
  const marks = new Map(controls.map(({ controlId }, index) => [controlId, index + 1]));
  const zone = (id: ControlZone, title: string, area: string) => (
    <div className={styles.zone} style={{ gridArea: area }}>
      <h3>{title}</h3>
      <ul className={styles.chips}>
        {CONTROLS.filter((control) => control.zone === id).map((control) => {
          const mark = marks.get(control.id);
          return (
            <li key={control.id} data-marked={mark !== undefined || undefined}>
              {mark !== undefined && <span className={styles.mark}>{mark}</span>}
              {control.name}
            </li>
          );
        })}
      </ul>
    </div>
  );

  return (
    <>
      <figure className={styles.figure}>
        <figcaption>
          A map of the sections, not a picture. The numbered controls are the ones in this lesson.
        </figcaption>
        <div className={styles.map}>
          {zone('back', 'Back', 'back')}
          {zone('deck', 'Deck A (left)', 'deckA')}
          <div className={styles.centre}>
            {zone('browse', 'Choosing tracks', 'auto')}
            {zone('mixer', 'Mixer', 'auto')}
            {zone('listening', 'Volume and headphones', 'auto')}
          </div>
          <div className={styles.zone} style={{ gridArea: 'deckB' }}>
            <h3>Deck B (right)</h3>
            <p>The same controls as Deck A.</p>
          </div>
          {zone('front', 'Front', 'front')}
        </div>
      </figure>
      <ol className={styles.legend}>
        {controls.map(({ controlId, note }, index) => {
          const control = findControl(controlId);
          return (
            <li key={controlId}>
              <span className={styles.mark} aria-hidden="true">
                {index + 1}
              </span>
              <span>
                <strong>{control?.name}.</strong> {note}
                <small className={styles.where}>{control?.where}</small>
              </span>
            </li>
          );
        })}
      </ol>
    </>
  );
}
