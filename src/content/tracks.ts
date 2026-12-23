import mainRoom from './tracks/main-room.mp3';
import nightBus from './tracks/night-bus.mp3';
import sideStreet from './tracks/side-street.mp3';
import softMorning from './tracks/soft-morning.mp3';

export type TrackId = 'soft-morning' | 'side-street' | 'night-bus' | 'main-room';

export interface CourseTrack {
  id: TrackId;
  title: string;
  bpm: number;
  /** From 1, very calm, to 5, very strong. */
  energy: number;
  sound: string;
  url: string;
}

/** The four tracks of the course. They are original and made by tools/tracks. */
export const COURSE_TRACKS: readonly CourseTrack[] = [
  {
    id: 'soft-morning',
    title: 'Soft Morning',
    bpm: 120,
    energy: 2,
    sound: 'Electric piano and a round bass',
    url: softMorning,
  },
  {
    id: 'side-street',
    title: 'Side Street',
    bpm: 122,
    energy: 3,
    sound: 'Funky bass and short chords',
    url: sideStreet,
  },
  {
    id: 'night-bus',
    title: 'Night Bus',
    bpm: 124,
    energy: 4,
    sound: 'Rolling bass and a fast pattern of notes',
    url: nightBus,
  },
  {
    id: 'main-room',
    title: 'Main Room',
    bpm: 126,
    energy: 5,
    sound: 'Big drums, wide chords and a bold melody',
    url: mainRoom,
  },
];

export const TRACK_BARS = 112;

/** All four tracks are built the same way. Bars are counted from 0. */
export const TRACK_SECTIONS = [
  { name: 'Intro', from: 0 },
  { name: 'Main part', from: 16 },
  { name: 'Breakdown', from: 48 },
  { name: 'Drop', from: 64 },
  { name: 'Outro', from: 96 },
] as const;

export function findTrack(id: TrackId): CourseTrack {
  const track = COURSE_TRACKS.find((item) => item.id === id);
  if (!track) throw new Error(`Unknown track: ${id}`);
  return track;
}

export function sectionAt(beat: number): string {
  return TRACK_SECTIONS.findLast(({ from }) => beat / 4 >= from)?.name ?? 'Intro';
}
