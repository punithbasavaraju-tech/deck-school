import type { CourseTrack } from '../../content/tracks';

/** A learner's own track. Name, BPM and energy are typed or tapped in; the rest is read from the file. */
export interface OwnTrack {
  id: string;
  file: Blob;
  fileName: string;
  displayName: string;
  addedAt: string;
  /** Left out when the browser cannot tell. */
  durationSeconds?: number;
  /** The shape of the sound. Empty when it could not be drawn. */
  peaks: readonly number[];
  bpm?: number;
  /** From 1, very calm, to 5, very strong. */
  energy?: number;
}

export type TrackDetails = Pick<OwnTrack, 'displayName' | 'bpm' | 'energy'>;

export type Slot =
  { kind: 'course'; track: CourseTrack } | { kind: 'own'; track: OwnTrack } | { kind: 'empty' };

/** What a slot keeps on the device. A slot without a record holds its course track. */
export type SavedSlot = OwnTrack | 'empty';
