import { type SubmitEvent, useId, useState } from 'react';
import { tappedBpm, withTap } from './tapTempo';
import styles from './TrackForm.module.css';
import type { OwnTrack, TrackDetails } from './types';

const ENERGY = ['Very calm', 'Calm', 'Medium', 'Strong', 'Very strong'];

interface Props {
  track: OwnTrack;
  onSave: (details: TrackDetails) => void;
  onCancel: () => void;
}

export function TrackForm({ track, onSave, onCancel }: Props) {
  const id = useId();
  const [name, setName] = useState(track.displayName);
  const [bpm, setBpm] = useState(track.bpm === undefined ? '' : String(track.bpm));
  const [energy, setEnergy] = useState(track.energy === undefined ? '' : String(track.energy));
  const [taps, setTaps] = useState<number[]>([]);

  function tap(at: number) {
    const next = withTap(taps, at);
    setTaps(next);
    const found = tappedBpm(next);
    if (found !== undefined) setBpm(String(found));
  }

  function submit(event: SubmitEvent) {
    event.preventDefault();
    onSave({
      displayName: name.trim() || track.displayName,
      bpm: bpm === '' ? undefined : Number(bpm),
      energy: energy === '' ? undefined : Number(energy),
    });
  }

  return (
    <form className={styles.form} onSubmit={submit}>
      <label htmlFor={`${id}-name`}>Name</label>
      <input
        id={`${id}-name`}
        autoFocus
        autoComplete="off"
        maxLength={80}
        value={name}
        onChange={(event) => {
          setName(event.target.value);
        }}
      />
      <label htmlFor={`${id}-bpm`}>BPM</label>
      <div className={styles.bpm}>
        <input
          id={`${id}-bpm`}
          type="number"
          inputMode="decimal"
          min={40}
          max={250}
          step="any"
          aria-describedby={`${id}-help`}
          value={bpm}
          onChange={(event) => {
            setBpm(event.target.value);
          }}
        />
        <button
          type="button"
          className="button buttonQuiet"
          onClick={(event) => {
            tap(event.timeStamp);
          }}
        >
          Tap the beat{taps.length > 0 && ` (${String(taps.length)})`}
        </button>
      </div>
      <p id={`${id}-help`} className={styles.help}>
        Copy the number from DJUCED. Or play the track and tap along for 16 beats to get close.
      </p>
      <label htmlFor={`${id}-energy`}>Energy</label>
      <select
        id={`${id}-energy`}
        value={energy}
        onChange={(event) => {
          setEnergy(event.target.value);
        }}
      >
        <option value="">Not set</option>
        {ENERGY.map((label, index) => (
          <option key={label} value={index + 1}>
            {index + 1}: {label}
          </option>
        ))}
      </select>
      <div className={styles.actions}>
        <button type="submit" className="button">
          Save
        </button>
        <button type="button" className="button buttonQuiet" onClick={onCancel}>
          Close
        </button>
      </div>
    </form>
  );
}
