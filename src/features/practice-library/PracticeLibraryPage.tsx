import { useRef, useState } from 'react';
import { PageHeader } from '../../components/ui/PageHeader';
import { MAX_PRACTICE_TRACKS } from '../../config/product';
import { findMixExample } from '../../content/mixExamples';
import { COURSE_TRACKS, TRACK_SECTIONS } from '../../content/tracks';
import { MixExample } from '../mix-example/MixExample';
import { freeSlot, LIBRARY_FULL } from './library';
import { useLibrary } from './libraryContext';
import { PairPlanner } from './PairPlanner';
import styles from './PracticeLibraryPage.module.css';
import { TrackSlot } from './TrackSlot';

const PROBLEMS = {
  load: 'Your browser would not open your saved tracks, so you see the course tracks. Reload the page to try again.',
  save: 'Your browser could not keep the last change. It works until you close this page. Storage may be full, or this may be a private window.',
};

const CHECKING = 'Checking your file…';

/** Where a message belongs: beside one slot, or beside the main button. */
type Place = number | 'top';

export function PracticeLibraryPage() {
  const { slots, problem, addTrack, putTrack } = useLibrary();
  const inputRef = useRef<HTMLInputElement>(null);
  const [place, setPlace] = useState<Place>('top');
  const [message, setMessage] = useState<string>();
  const [editing, setEditing] = useState<number>();
  const busy = message === CHECKING;
  const tastes = findMixExample('lesson-4-1');

  function pickFor(target: Place) {
    setPlace(target);
    setMessage(undefined);
    inputRef.current?.click();
  }

  async function receive(file: File) {
    setMessage(CHECKING);
    const result = await (place === 'top' ? addTrack(file) : putTrack(place, file));
    setMessage(result.ok ? undefined : result.message);
    if (result.ok) setEditing(result.index);
  }

  return (
    <>
      <PageHeader
        title="Practice library"
        intro={`Up to ${String(MAX_PRACTICE_TRACKS)} tracks. Keep the course tracks, or put your own songs in their place.`}
      />
      <input
        ref={inputRef}
        type="file"
        hidden
        data-testid="track-file"
        accept="audio/*,.mp3,.wav,.flac,.m4a,.aac,.ogg"
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = '';
          if (file) void receive(file);
        }}
      />
      <div className={styles.add}>
        <button
          type="button"
          className="button"
          disabled={busy || !slots}
          onClick={() => {
            if (slots && freeSlot(slots) === undefined) {
              setPlace('top');
              setMessage(LIBRARY_FULL);
            } else pickFor('top');
          }}
        >
          Add a track
        </button>
        <p role="status">{place === 'top' && message}</p>
        {problem && (
          <p className={styles.problem} role="alert">
            {PROBLEMS[problem]}
          </p>
        )}
      </div>

      {slots ? (
        <ol className={styles.tracks}>
          {slots.map((slot, index) => (
            <TrackSlot
              key={index}
              index={index}
              slot={slot}
              courseTitle={COURSE_TRACKS[index]?.title ?? ''}
              editing={editing === index}
              onEditing={(open) => {
                setEditing(open ? index : undefined);
              }}
              onPick={() => {
                pickFor(index);
              }}
              busy={busy}
              message={place === index ? message : undefined}
            />
          ))}
        </ol>
      ) : (
        <p className={styles.section}>Opening your library…</p>
      )}
      <p className={styles.note}>
        Your songs stay on this device and are never uploaded. DJUCED cannot see this library, so
        add the same songs there too.
      </p>

      {slots && (
        <section className={styles.section} aria-labelledby="pair-heading">
          <h2 id="pair-heading">Pick two to mix</h2>
          <PairPlanner slots={slots} />
        </section>
      )}
      <section className={styles.section} aria-labelledby="taste-heading">
        <h2 id="taste-heading">Hear the course tracks mixed</h2>
        <p>
          The examples in the lessons always use the four course tracks, because the app knows every
          beat in them.
        </p>
        {tastes && <MixExample spec={tastes} />}
        <details>
          <summary>How each course track is built</summary>
          <ul>
            {TRACK_SECTIONS.map(({ name, from }) => (
              <li key={name}>
                {name}: from bar {from + 1}
              </li>
            ))}
          </ul>
        </details>
      </section>
    </>
  );
}
