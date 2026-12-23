import type { ExternalLink } from '../types/lesson';

const watch = (title: string, url: string): ExternalLink => ({
  label: `Watch the official DJUCED video "${title}"`,
  url,
});

/** These were filmed on the first Inpulse 300, whose buttons are not all the same as the MK2. */
const watchOriginal = (title: string, url: string): ExternalLink => ({
  label: `Watch "${title}", filmed on the original Inpulse 300, so some buttons differ`,
  url,
});

/** Official videos listed at https://www.djuced.com/tutorials/ */
export const VIDEOS = {
  importMusic: watch('Import Music into Library', 'https://www.youtube.com/watch?v=aOuRz1xYugA'),
  playlists: watch(
    'Playlists and Music Organization',
    'https://www.youtube.com/watch?v=bMOnbfYSyzc',
  ),
  assistant: watch('Intelligent Music Assistant', 'https://www.youtube.com/watch?v=32x4AAqIOPE'),
  beatmatchingIntro: watch('Introducing to beatmatching', 'https://youtu.be/dv3TSPp8aIc'),
  countBeats: watch('How to count the beats', 'https://youtu.be/Zzw1H_3J1-A'),
  pitchFader: watch('How to use the pitchfader', 'https://www.youtube.com/watch?v=qZxL5lB5ccY'),
  jogWheels: watch(
    'Beatmatch your songs with the jogwheels',
    'https://www.youtube.com/watch?v=DdtAPe1rNUo',
  ),
  manualBeatmatching: watchOriginal(
    'Manual Beatmatching',
    'https://www.youtube.com/watch?v=SkO74ReqntM',
  ),
  faders: watchOriginal('Mixing with faders', 'https://www.youtube.com/watch?v=LelQ_K6zGLI'),
  eqFilter: watchOriginal('EQ & Filter', 'https://www.youtube.com/watch?v=VQjCNKC8jRY'),
  mixing: watchOriginal('Mixing demo songs', 'https://www.youtube.com/watch?v=jleSipMDzF0'),
  effects: watchOriginal('Using effects', 'https://www.youtube.com/watch?v=87qlyXu5gYc'),
  scratching: watchOriginal('Basic scratching', 'https://www.youtube.com/watch?v=q5uwThaF9lI'),
} as const;

export const DJREADY: ExternalLink = {
  label: 'Free DJReady Tracks from Hercules',
  url: 'https://www.hercules.com/en-us/music/the-hercules-djready-tracks/',
};
