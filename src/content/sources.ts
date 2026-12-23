export interface Source {
  id: string;
  title: string;
  url: string;
}

/** When the sources below were last read against the lesson text. */
export const SOURCES_CHECKED = '23 December 2026';

export const SOURCES: readonly Source[] = [
  {
    id: 'hercules-manual',
    title: 'Hercules: Inpulse 300 MK2 user manual (PDF)',
    url: 'https://ts.hercules.com/download/sound/manuals/DJC_Inpulse_300_MK2/DJControl_Inpulse_300_MK2_User_Manual_EN.pdf',
  },
  {
    id: 'djuced-mk2',
    title: 'DJUCED: Inpulse 300 MK2 mapping and manual',
    url: 'https://www.djuced.com/kb/hercules-djcontrol-inpulse-300-mk2-2023-mapping-and-manual/',
  },
  {
    id: 'djuced-manual',
    title: 'DJUCED: user manual',
    url: 'https://www.djuced.com/user-manual/',
  },
  {
    id: 'djuced-editions',
    title: 'DJUCED: editions and features',
    url: 'https://www.djuced.com/djuced/',
  },
  {
    id: 'djuced-download',
    title: 'DJUCED: download',
    url: 'https://www.djuced.com/downloaddjuced/',
  },
  {
    id: 'hercules-support',
    title: 'Hercules: Inpulse 300 MK2 drivers and support',
    url: 'https://support.hercules.com/en/product/djcontrolinpulse300mk2/',
  },
  {
    id: 'hercules-product',
    title: 'Hercules: Inpulse 300 MK2 product page',
    url: 'https://www.hercules.com/en/product/djcontrol-inpulse-300-mk2/',
  },
  {
    id: 'djuced-library',
    title: 'DJUCED: managing your music library',
    url: 'https://www.djuced.com/kb/managing-your-djuced-music-library/',
  },
  {
    id: 'djuced-tutorials',
    title: 'DJUCED: official video tutorials',
    url: 'https://www.djuced.com/tutorials/',
  },
  {
    id: 'djready',
    title: 'Hercules: DJReady Tracks',
    url: 'https://www.hercules.com/en-us/music/the-hercules-djready-tracks/',
  },
];
