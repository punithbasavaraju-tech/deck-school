import { Link } from 'react-router';
import { CONTROL_GUIDE, type GuideEntry, lessonsFor, whereIs } from '../../content/controlGuide';
import { SOURCES, SOURCES_CHECKED } from '../../content/sources';
import styles from './ControlDetail.module.css';
import { EntryButton } from './EntryButton';

const PAD_MODES = CONTROL_GUIDE.filter(({ controlId, parts }) => controlId === 'pads' && parts);
const CHECKED_AGAINST = SOURCES.filter(({ id }) => ['hercules-manual', 'djuced-mk2'].includes(id));

interface Props {
  entry: GuideEntry;
  headingId: string;
  onChoose: (entry: GuideEntry) => void;
}

export function ControlDetail({ entry, headingId, onChoose }: Props) {
  return (
    <div className={styles.detail}>
      <header>
        <p className={styles.group}>{entry.group}</p>
        <h2 id={headingId}>{entry.title}</h2>
        <p className={styles.does}>{entry.does}</p>
      </header>
      <p>
        <strong>Where:</strong> {whereIs(entry)}
      </p>
      <p>
        <strong>When to use it:</strong> {entry.when}
      </p>
      <h3>How</h3>
      <ul>
        {entry.how.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      {entry.shift && (
        <>
          <h3>With SHIFT</h3>
          <dl className={styles.shift}>
            {entry.shift.map(([press, result]) => (
              <div key={press}>
                <dt>{press}</dt>
                <dd>{result}</dd>
              </div>
            ))}
          </dl>
        </>
      )}
      {entry.id === 'pads' && (
        <>
          <h3>The eight modes</h3>
          <ul className={styles.modes}>
            {PAD_MODES.map((mode) => (
              <li key={mode.id}>
                <EntryButton entry={mode} onChoose={onChoose} />
              </li>
            ))}
          </ul>
        </>
      )}
      <h3>Learn it</h3>
      <ul className={styles.lessons}>
        {lessonsFor(entry).map((lesson) => (
          <li key={lesson.id}>
            <Link to={`/lesson/${lesson.id}`}>
              Lesson {lesson.number}: {lesson.title}
            </Link>
          </li>
        ))}
      </ul>
      <p className={styles.checked}>
        Checked on {SOURCES_CHECKED} against{' '}
        {CHECKED_AGAINST.map(({ id, title, url }, index) => (
          <span key={id}>
            {index > 0 && ' and '}
            <a href={url} target="_blank" rel="noreferrer">
              {title}
            </a>
          </span>
        ))}{' '}
        (links open a new tab).
      </p>
    </div>
  );
}
