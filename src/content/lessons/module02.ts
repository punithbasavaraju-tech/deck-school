import { DJREADY, VIDEOS } from '../videos';
import { defineLesson } from './defineLesson';

export const MODULE_02 = [
  defineLesson('2.1', {
    objective: 'Find the main areas of the DJUCED window and show the panels you need.',
    minutes: 8,
    why: 'DJUCED shows a lot at once. When you know its four areas, you can ignore the rest until you need it.',
    explanation: [
      'Read the window from top to bottom. The top bar holds settings and buttons that show or hide panels.',
      'Below it are the two decks with their waveforms. The mixer sits between them when its panel is on.',
      'The browser along the bottom is where you find your music.',
      'You can change the layout from a menu in the top bar. This course uses the two-deck layout.',
    ],
    terms: ['deck', 'mixer', 'waveform'],
    controls: [
      ['crossfader', 'Move it and watch the crossfader on screen.'],
      ['channel-fader', 'Move one and watch the matching fader on screen.'],
      ['browser-knob', 'Turn it and watch the browser list move.'],
    ],
    djuced: [
      'The whole main window',
      'Choose "2 Deck Horizontal" from the layout menu in the top bar.',
      'Turn on the Mixer panel from the top bar if you cannot see it.',
      'Leave the FX and Record panels off for now.',
    ],
    demo: [
      'Here is how to get your bearings each time you open DJUCED:',
      'Check the top bar: is the layout showing two decks?',
      'Check the middle: can you see deck 1, the mixer and deck 2?',
      'Check the bottom: can you see your music?',
    ],
    tracks: 0,
    setup: 'Connect the controller, then open DJUCED. You do not need music yet.',
    steps: [
      'Choose the two-deck horizontal layout.',
      'Show the Mixer panel.',
      'Move the crossfader and both channel faders, and find each one on screen.',
      'Turn the browser knob and watch the list.',
      'Hide the Mixer panel and show it again.',
    ],
    hear: 'Nothing yet, because no track is loaded.',
    mistakes: [
      [
        'Opening every panel at once.',
        'Show only the decks, the mixer and the browser. Add panels when a lesson asks for them.',
      ],
      [
        'The screen looks different from the lesson.',
        'Check the layout menu first. A four-deck or Browser layout moves everything.',
      ],
    ],
    quiz: [
      [
        'Where do you find your music in DJUCED?',
        ['In the browser along the bottom', 'In the mixer', 'In the top bar'],
        0,
        'The browser lists your music sources, folders and tracks.',
      ],
      [
        'The mixer is missing from the screen. What do you do?',
        ['Reinstall DJUCED', 'Unplug the controller', 'Turn on its panel in the top bar'],
        2,
        'The simplest view hides the mixer. The top bar shows it again.',
      ],
    ],
    done: [
      'I can point to the top bar, decks, mixer and browser.',
      'Controls on screen move when I move them on the controller.',
    ],
    sources: ['djuced-manual'],
  }),
  defineLesson('2.2', {
    objective: 'Load one track on each deck, then play and pause them.',
    minutes: 12,
    why: 'Loading is the first thing you do for every track you will ever mix.',
    explanation: [
      'Loading puts a track on a deck. It does not start playing until you press play.',
      'Use the browser knob to highlight a track, then press LOAD on the side you want.',
      'DJUCED normally locks a deck while it is playing, so you cannot replace a track by accident. Pause it first.',
    ],
    terms: ['deck', 'channel-fader', 'master'],
    controls: [
      ['browser-knob', 'Turn to highlight a track. Press to open a folder.'],
      ['load', 'The left one loads Deck A. The right one loads Deck B.'],
      ['play', 'Starts or pauses its own deck.'],
      ['channel-fader', 'Raise it to hear that deck.'],
      ['master-volume', 'Start low.'],
    ],
    djuced: [
      'The browser, then the heading of each deck',
      'Open Explorer in the browser to look through the folders on your laptop.',
      'When a track loads, its title appears in the deck heading and its waveform is drawn.',
    ],
    demo: [
      'Here is a calm way to load a track:',
      'Look at both decks and choose the one that is not playing.',
      'Lower its channel fader.',
      'Highlight the track with the browser knob.',
      'Give LOAD one short press on that side.',
    ],
    tracks: 2,
    setup:
      'You need two music files that you own, such as MP3 or WAV files. Hercules also offers free tracks made for practice.',
    links: [DJREADY],
    safety:
      'Set MASTER low and both channel faders all the way down before you press play for the first time.',
    steps: [
      'Highlight your first track and press the left LOAD button.',
      'Press play on Deck A, then slowly raise its channel fader. Raise MASTER until it is comfortable.',
      'Pause Deck A.',
      'Load your second track on Deck B with the right LOAD button and play it the same way.',
      'Pause Deck B, then load a different track over it.',
    ],
    hear: 'Each track from the speakers, only while its channel fader is up and the crossfader is not fully on the other side.',
    mistakes: [
      [
        'The track plays but there is no sound.',
        'Check the channel fader, then the crossfader, then MASTER, then the speakers.',
      ],
      ['LOAD does nothing.', 'The deck may be playing. Pause it, or load on the other side.'],
      [
        'Buying music protected against copying.',
        'DJUCED cannot play protected files. MP3, M4A, WAV, AIFF, FLAC and OGG files work.',
      ],
    ],
    quiz: [
      [
        'You want a track on Deck B. What do you press?',
        ['The left LOAD button', 'The right LOAD button', 'ASSISTANT'],
        1,
        'Each LOAD button loads the deck on its own side.',
      ],
      [
        'A deck is playing and LOAD does nothing. Why?',
        ['DJUCED locks a deck while it plays', 'The controller is broken', 'The track is too long'],
        0,
        'The lock stops you replacing the music your audience hears.',
      ],
      [
        'A track is playing but silent. What do you check first?',
        ['The FX panel', 'The tempo fader', 'The channel fader'],
        2,
        'Start with the channel fader, then follow the sound: crossfader, MASTER, speakers.',
      ],
    ],
    done: [
      'I loaded a track on each deck.',
      'I played and paused each deck without a sudden loud noise.',
    ],
    sources: ['djuced-mk2', 'djuced-manual', 'djuced-library', 'hercules-manual', 'djready'],
  }),
  defineLesson('2.3', {
    objective: 'Read a waveform and tell how much of a track is left.',
    minutes: 10,
    why: 'The waveform lets you see a loud part or an ending coming before you hear it.',
    explanation: [
      'A waveform is a picture of the sound. Tall parts are loud and short parts are quiet.',
      'Each deck has two. The small one shows the whole track. The large one zooms in on the part playing now.',
      'Colour gives you more clues. In the normal colours, kick drums and bass look red or orange. Hi-hats and vocals look yellow, green or blue.',
      'The thin line where the music plays is called the play head.',
    ],
    terms: ['waveform', 'beatgrid', 'breakdown'],
    controls: [
      [
        'jog-wheel',
        'With the track paused, hold SHIFT and turn it to move quickly through the track.',
      ],
      ['shift', 'Hold it with the jog wheel to travel faster.'],
      ['play', 'Pause to look closely. Play to watch the waveform move.'],
    ],
    djuced: [
      'The waveforms, and the deck heading above them',
      'The deck heading shows the time. Click it to switch between time played and time left.',
      'Use the + and − signs beside the large waveform to zoom.',
      'The BPM appears beside the picture of the jog wheel.',
    ],
    demo: [
      'Here is how a DJ reads a new track in a few seconds:',
      'Look at the small waveform for tall and short blocks.',
      'A long short block in the middle is often a breakdown.',
      'Check the time left.',
      'Zoom in on the large waveform to see single beats.',
    ],
    tracks: 1,
    setup: 'Load one track that you know well on Deck A.',
    steps: [
      'Look at the small waveform and guess where the loudest part is.',
      'Click the small waveform just before that part, press play and check your guess.',
      'Switch the time between played and left.',
      'Find a quiet part and listen to it.',
      'Watch the tall spikes on the large waveform as the kick drum hits.',
    ],
    hear: 'Each tall spike passing the play head at the same moment as a drum hit.',
    mistakes: [
      ['Mixing with your eyes only.', 'Use the picture to plan. Trust your ears to decide.'],
      ['Confusing time played with time left.', 'Watch it for a second. Time left counts down.'],
    ],
    quiz: [
      [
        'What does a short, thin part of the waveform usually mean?',
        ['A faster part', 'A quieter part', 'A mistake in the file'],
        1,
        'Height shows loudness.',
      ],
      [
        'Which waveform shows the whole track?',
        ['The small one', 'The large one', 'Neither'],
        0,
        'The small one is the overview. The large one is zoomed in.',
      ],
    ],
    done: [
      'I can find a loud part and a quiet part by looking.',
      'I can say how much time is left in a track.',
    ],
    sources: ['djuced-manual', 'hercules-manual'],
  }),
  defineLesson('2.4', {
    objective: 'Find any track quickly in the browser.',
    minutes: 8,
    why: 'During a mix you may have only a minute or two to find the next track.',
    explanation: [
      'The browser has three columns. Choose a source on the left, a folder in the middle and a track on the right.',
      'Explorer shows every folder on your laptop. Your song library shows only the music you have added to DJUCED.',
      'You can search by typing, or click a column title to sort the list.',
    ],
    terms: ['bpm'],
    controls: [
      [
        'browser-knob',
        'Turn to move, and press to go into a folder. Hold SHIFT and press it to return to the top level.',
      ],
      ['load', 'Loads the highlighted track.'],
    ],
    djuced: [
      'The browser along the bottom',
      'The search box is at the top of the browser.',
      'All Songs, under Playlists, is your DJUCED library.',
      'Right-click a column title to choose which columns to show.',
    ],
    demo: [
      'Here are two ways to find the same track:',
      'With the controller: turn the browser knob to the folder, press it, then turn to the track.',
      'With the keyboard: click the search box and type part of the title.',
    ],
    tracks: 2,
    setup: 'Use the same two tracks as before.',
    steps: [
      'Find your first track using only the browser knob, and load it.',
      'Press SHIFT and the browser knob to go back to the top level.',
      'Find your second track using the search box, and load it on the other deck.',
      'Clear the search box so that the full list returns.',
    ],
    hear: 'Nothing new. Pause both decks if you want to concentrate.',
    mistakes: [
      ['The list looks empty.', 'There may still be text in the search box. Clear it.'],
      [
        'A track is on the laptop but not in All Songs.',
        'It has not been imported. You will do that in lesson 4.2.',
      ],
    ],
    quiz: [
      [
        'What does Explorer show?',
        ['Only tracks you have played', 'Online music only', 'The folders on your laptop'],
        2,
        'Explorer browses your disks. All Songs shows your DJUCED library.',
      ],
      [
        'Most of your tracks have vanished from the list. What is the likely reason?',
        [
          'There is text in the search box',
          'The files were deleted',
          'The controller is unplugged',
        ],
        0,
        'A search hides everything that does not match.',
      ],
    ],
    done: ['I found a track with the browser knob.', 'I found a track with the search box.'],
    sources: ['djuced-manual', 'hercules-manual', 'djuced-library'],
  }),
  defineLesson('2.5', {
    objective: 'Hear one deck in your headphones while the other plays through the speakers.',
    minutes: 12,
    why: 'Listening in private is what lets you prepare the next track without the audience noticing.',
    explanation: [
      'Your controller has two outputs. The speakers get the master. The headphones get whatever you choose.',
      'Press the headphone button under a mixer column to send that deck to your headphones. It works even with the channel fader down.',
      'The MASTER button in the centre sends the full mix to your headphones instead.',
    ],
    terms: ['pfl', 'master'],
    controls: [
      ['deck-headphone-button', 'Press the one for Deck B.'],
      ['master-headphone-button', 'Switch it off so that you hear only the deck you chose.'],
      ['headphone-volume', 'Start low, then raise it slowly.'],
      ['master-volume', 'Changes the speakers only.'],
    ],
    djuced: [
      'The CUE button in each mixer column, and the headphone knobs in the mixer',
      'A headphone Mixing knob blends what you hear: left for the previewed deck, right for the master.',
      'If you have no speakers yet, tick "Send master to computer speakers" in the settings.',
    ],
    demo: [
      'Here is a DJ listening ahead:',
      'Deck A plays through the speakers.',
      'Deck B is loaded, with its channel fader down.',
      'The DJ presses the Deck B headphone button and presses play on Deck B.',
      'Only the DJ hears Deck B.',
    ],
    tracks: 2,
    setup: 'Load a track on each deck. Lower the Deck B channel fader.',
    safety: 'Turn HEADPHONES down before you put your headphones on.',
    steps: [
      'Play Deck A and raise its channel fader.',
      'Switch on the Deck B headphone button. Switch off the one for Deck A and the MASTER button.',
      'Play Deck B and slowly raise HEADPHONES.',
      'Take the headphones off. Check that the speakers play only Deck A.',
      'Press the MASTER button and hear the difference.',
    ],
    hear: 'Deck B in your headphones and Deck A from the speakers, both at the same time.',
    mistakes: [
      [
        'Both decks play in the headphones.',
        'More than one headphone button is lit. Switch off the ones you do not need.',
      ],
      [
        'The headphones sound thin or distorted.',
        'Use plain stereo headphones. Hercules says plugs with a built-in microphone are not compatible.',
      ],
      [
        'Turning headphones up to beat the speakers.',
        'Turn the speakers down. Your hearing is worth more than the mix.',
      ],
    ],
    quiz: [
      [
        'Deck B has its channel fader down. Can you hear it in your headphones?',
        ['Yes, with its headphone button on', 'No, never', 'Only if the crossfader is right'],
        0,
        'The headphone button takes the sound before the fader.',
      ],
      [
        'What does the MASTER button in the centre do?',
        ['Turns off the speakers', 'Sends the full mix to your headphones', 'Records your mix'],
        1,
        'It lets you hear what your audience hears.',
      ],
    ],
    done: [
      'I heard different tracks in the headphones and the speakers.',
      'I can switch my headphones between Deck A, Deck B and the master.',
    ],
    sources: ['hercules-manual', 'djuced-manual', 'djuced-mk2'],
  }),
  defineLesson('2.6', {
    objective: 'Create a practice playlist in DJUCED and put your two tracks in it.',
    minutes: 8,
    why: 'A short playlist keeps your practice tracks one click away.',
    explanation: [
      'A playlist is a list of tracks that you choose. It does not copy or move your music files.',
      'Keep this one small. You will practise with no more than four tracks, so you get to know each one well.',
    ],
    terms: ['deck'],
    controls: [
      ['browser-knob', 'Use it to open the playlist and pick a track.'],
      ['load', 'Loads from a playlist exactly as it does from a folder.'],
    ],
    djuced: [
      'Playlists, on the left of the browser',
      'Click the + sign to create a playlist, then name it.',
      'Right-click a playlist to rename it.',
    ],
    demo: [
      'Here is a simple way to set one up:',
      'Click + beside Playlists.',
      'Name it "DECK SCHOOL practice".',
      'Add two tracks to it.',
      'Open it and load a track from it.',
    ],
    video: VIDEOS.playlists,
    tracks: 2,
    setup: 'Have your two practice tracks ready.',
    steps: [
      'Create a playlist called "DECK SCHOOL practice".',
      'Add your two tracks, for example by dragging them onto the playlist name. The video shows this if you get stuck.',
      'Open the playlist and check that both tracks are there.',
      'Load one on each deck from the playlist.',
    ],
    hear: 'Nothing new. This lesson is about being organised.',
    mistakes: [
      [
        'Adding every song you like.',
        'Leave this playlist at two tracks for now. It will grow to four in Module 4.',
      ],
      [
        'Looking for the Preparation Playlist.',
        'That is a different feature, and it needs DJUCED PRO. A normal playlist is all you need.',
      ],
    ],
    quiz: [
      [
        'What happens to your music files when you add them to a playlist?',
        [
          'They are moved',
          'They are deleted from the folder',
          'Nothing, the playlist only lists them',
        ],
        2,
        'A playlist points to your files and leaves them where they are.',
      ],
      [
        'How many tracks will your practice set have at most?',
        ['Four', 'Ten', 'As many as you like'],
        0,
        'Four tracks are enough for every exercise in this course.',
      ],
    ],
    done: ['I created a practice playlist with two tracks.', 'I loaded a track from it.'],
    sources: ['djuced-manual', 'djuced-tutorials'],
  }),
];
