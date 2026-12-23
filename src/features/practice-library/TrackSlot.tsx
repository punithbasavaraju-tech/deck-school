import { useState } from 'react';
import { MAX_PRACTICE_TRACKS } from '../../config/product';
import { TRACK_BARS } from '../../content/tracks';
import shapes from '../../content/tracks/peaks.json';
import { nameOf } from './library';
import { useLibrary } from './libraryContext';
import { asTime } from './time';
import { TrackForm } from './TrackForm';
import { TrackPlayer } from './TrackPlayer';
import styles from './TrackSlot.module.css';
import type { Slot } from './types';

const COURSE_BEATS = TRACK_BARS * 4;

interface Props {
  index: number;
  slot: Slot;
  /** What this slot held before it was emptied or replaced. */
  courseTitle: string;
  editing: boolean;
  onEditing: (editing: boolean) => void;
  /** Opens the file picker for this slot. */
  onPick: () => void;
  busy: boolean;
  message: string | undefined;
}

export function TrackSlot(props: Props) {
  const { index, slot, courseTitle, editing, onEditing, onPick, busy, message } = props;
  const { editTrack, removeTrack, restoreCourseTrack } = useLibrary();
  const [removing, setRemoving] = useState(false);
  const own = slot.kind === 'own' ? slot.track : undefined;
  const name = nameOf(slot) ?? 'Empty slot';

  return (
    <li className={styles.slot} data-empty={slot.kind === 'empty' || undefined}>
      <header>
        <p className={styles.kind}>
          Slot {index + 1} of {MAX_PRACTICE_TRACKS}
          {slot.kind !== 'empty' && ` · ${own ? 'Your track' : 'Course track'}`}
        </p>
        <h2>{name}</h2>
      </header>

      {slot.kind === 'course' && (
        <>
          <TrackPlayer
            name={name}
            source={slot.track.url}
            peaks={shapes[slot.track.id]}
            seconds={(COURSE_BEATS * 60) / slot.track.bpm}
          />
          <p>
            <strong>{slot.track.bpm} BPM</strong>, energy {slot.track.energy} of 5
            <small>{slot.track.sound}</small>
          </p>
        </>
      )}
      {own && (
        <>
          <TrackPlayer
            key={own.id}
            name={name}
            source={own.file}
            peaks={own.peaks}
            seconds={own.durationSeconds}
          />
          <p>
            <strong>{own.bpm ? `${String(own.bpm)} BPM` : 'BPM not set'}</strong>,{' '}
            {own.energy ? `energy ${String(own.energy)} of 5` : 'energy not set'}
            <small>
              {own.bpm || own.energy ? 'BPM and energy are your numbers. ' : ''}
              {own.durationSeconds !== undefined &&
                `The length, ${asTime(own.durationSeconds)}, comes from the file.`}
            </small>
          </p>
        </>
      )}

      {removing ? (
        <div className={styles.confirm} role="group" aria-label={`Remove ${name}?`}>
          <p>
            Remove <strong>{name}</strong>?{' '}
            {own
              ? 'The copy in this app is deleted. The song on your device stays.'
              : 'You can put it back at any time.'}
          </p>
          <div className={styles.actions}>
            <button
              type="button"
              className="button"
              autoFocus
              onClick={() => {
                setRemoving(false);
                onEditing(false);
                removeTrack(index);
              }}
            >
              Remove
            </button>
            <button
              type="button"
              className="button buttonQuiet"
              onClick={() => {
                setRemoving(false);
              }}
            >
              Keep it
            </button>
          </div>
        </div>
      ) : own && editing ? (
        <TrackForm
          key={own.id}
          track={own}
          onCancel={() => {
            onEditing(false);
          }}
          onSave={(details) => {
            editTrack(index, details);
            onEditing(false);
          }}
        />
      ) : (
        <div className={styles.actions}>
          {own && (
            <button
              type="button"
              className="button buttonQuiet"
              aria-label={`Edit ${name}`}
              onClick={() => {
                onEditing(true);
              }}
            >
              Edit
            </button>
          )}
          <button
            type="button"
            className={slot.kind === 'empty' ? 'button' : 'button buttonQuiet'}
            aria-label={slot.kind === 'empty' ? undefined : `Replace ${name}`}
            disabled={busy}
            onClick={onPick}
          >
            {slot.kind === 'empty' ? 'Add your track' : 'Replace'}
          </button>
          {slot.kind !== 'empty' && (
            <button
              type="button"
              className="button buttonQuiet"
              aria-label={`Remove ${name}`}
              onClick={() => {
                setRemoving(true);
              }}
            >
              Remove
            </button>
          )}
          {slot.kind === 'empty' && (
            <button
              type="button"
              className="button buttonQuiet"
              onClick={() => {
                restoreCourseTrack(index);
              }}
            >
              Put {courseTitle} back
            </button>
          )}
        </div>
      )}
      <p className={styles.message} role="status">
        {message}
      </p>
    </li>
  );
}
