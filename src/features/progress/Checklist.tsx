import styles from './Checklist.module.css';
import { isTicked } from './progress';
import { useProgress } from './progressContext';

interface Props {
  /** The lesson or session that the items belong to. */
  ownerId: string;
  items: readonly string[];
  onChange?: () => void;
}

/** Items that the learner ticks. Every tick is saved at once. */
export function Checklist({ ownerId, items, onChange }: Props) {
  const { progress, tick } = useProgress();
  return (
    <div className={styles.checklist}>
      {items.map((item, index) => (
        <label key={item}>
          <input
            type="checkbox"
            checked={isTicked(progress, ownerId, index)}
            onChange={(event) => {
              tick(ownerId, index, event.target.checked);
              onChange?.();
            }}
          />
          {item}
        </label>
      ))}
    </div>
  );
}
