import { useId, useState } from 'react';
import { PageHeader } from '../../components/ui/PageHeader';
import { PRODUCT } from '../../config/product';
import { LESSONS } from '../../content/modules';
import { SOURCES, SOURCES_CHECKED } from '../../content/sources';
import { useLibrary } from '../practice-library/libraryContext';
import { EMPTY_PROGRESS } from '../progress/progress';
import { useProgress } from '../progress/progressContext';
import { OfflineMusic } from '../offline/OfflineMusic';
import { ConfirmButton } from './ConfirmButton';
import { MoveProgress } from './MoveProgress';
import styles from './SettingsPage.module.css';

export function SettingsPage() {
  const id = useId();
  const { progress, replaceProgress } = useProgress();
  const { slots, restoreCourseTrack } = useLibrary();
  // Only true where the offline worker runs, so not in development or in review copies.
  const canWorkOffline =
    'serviceWorker' in navigator && navigator.serviceWorker.controller !== null;
  const [done, setDone] = useState<string>();
  const completed = progress.completedLessonIds.length;
  const own = (slots ?? []).flatMap(({ kind }, index) => (kind === 'own' ? [index] : []));
  const answered = Object.values(progress.answers ?? {}).filter((result) => result === 'right');

  return (
    <>
      <PageHeader title="Settings" intro="Your saved progress, your songs and what this app is." />

      <section className={styles.section} aria-labelledby={`${id}-progress`}>
        <h2 id={`${id}-progress`}>Your progress</h2>
        <dl className={styles.numbers}>
          <div>
            <dt>Lessons complete</dt>
            <dd>
              {completed} of {LESSONS.length}
            </dd>
          </div>
          <div>
            <dt>Questions right</dt>
            <dd>{answered.length}</dd>
          </div>
          <div>
            <dt>Sessions finished</dt>
            <dd>
              {Object.values(progress.sessions ?? {}).reduce(
                (sum, { timesDone }) => sum + timesDone,
                0,
              )}
            </dd>
          </div>
        </dl>
        <p>
          It is saved in this browser, on this device only. Clearing the browser data deletes it.
        </p>
      </section>

      <section className={styles.section} aria-labelledby={`${id}-move`}>
        <h2 id={`${id}-move`}>Move to another device</h2>
        <MoveProgress />
      </section>

      {canWorkOffline && (
        <section className={styles.section} aria-labelledby={`${id}-offline`}>
          <h2 id={`${id}-offline`}>Use it without internet</h2>
          <p>
            The lessons open without internet after your first visit. To get an app icon, open your
            browser menu and choose Install or Add to Home screen.
          </p>
          <OfflineMusic />
        </section>
      )}

      <section className={styles.section} aria-labelledby={`${id}-clear`}>
        <h2 id={`${id}-clear`}>Start again</h2>
        <ConfirmButton
          label="Delete my progress"
          question="Delete all completed lessons, answers and sessions? This cannot be undone."
          confirm="Delete it"
          onConfirm={() => {
            replaceProgress(EMPTY_PROGRESS);
            setDone('Your progress is deleted.');
          }}
        />
        {own.length > 0 && (
          <ConfirmButton
            label="Remove my songs"
            question={`Remove ${own.length === 1 ? 'your song' : `your ${String(own.length)} songs`} from the practice library? The files on your device stay.`}
            confirm="Remove them"
            onConfirm={() => {
              own.forEach(restoreCourseTrack);
              setDone('Your songs are removed. The course tracks are back.');
            }}
          />
        )}
        <p role="status">{done}</p>
      </section>

      <section className={styles.section} aria-labelledby={`${id}-about`}>
        <h2 id={`${id}-about`}>About {PRODUCT.name}</h2>
        <p>
          A learning companion for the {PRODUCT.controller} with DJUCED. It does not control DJUCED,
          read your controller or send anything about you to anyone.
        </p>
        <p>
          It is not made by Hercules or DJUCED. The drawings, the lessons and the four course tracks
          are original.
        </p>
        <details className={styles.sources}>
          <summary>Official pages used to check the lessons</summary>
          <p>Last checked on {SOURCES_CHECKED}. Links open a new tab.</p>
          <ul>
            {SOURCES.map(({ id: source, title, url }) => (
              <li key={source}>
                <a href={url} target="_blank" rel="noreferrer">
                  {title}
                </a>
              </li>
            ))}
          </ul>
        </details>
      </section>
    </>
  );
}
