import { CONTROL_GUIDE, GUIDE_GROUPS, type GuideEntry } from '../../content/controlGuide';
import { EntryButton } from './EntryButton';
import styles from './GuideIndex.module.css';

interface Props {
  current: GuideEntry | undefined;
  onChoose: (entry: GuideEntry) => void;
}

/** Every control in its group, for readers who prefer a list to the drawing. */
export function GuideIndex({ current, onChoose }: Props) {
  return (
    <div className={styles.groups}>
      {GUIDE_GROUPS.map((group) => (
        <div key={group}>
          <h3>{group}</h3>
          <ul>
            {CONTROL_GUIDE.filter((entry) => entry.group === group).map((entry) => (
              <li key={entry.id}>
                <EntryButton entry={entry} current={entry === current} onChoose={onChoose} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
