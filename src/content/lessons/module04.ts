import { DJREADY, VIDEOS } from '../videos';
import { defineLesson } from './defineLesson';

export const MODULE_04 = [
  defineLesson('4.1', {
    objective: 'Choose four tracks that are easy to learn with.',
    minutes: 15,
    why: 'Good practice tracks let you hear your own mistakes. Difficult ones hide them.',
    explanation: [
      'Four tracks are enough. You will learn them so well that you can think about mixing and not about the music.',
      'Choose tracks with a steady drum beat, a simple intro and outro, and a similar BPM.',
      'Use only music that you have the right to use. Buy it, or use free tracks from an official source.',
    ],
    terms: ['bpm', 'intro', 'outro', 'energy'],
    controls: [
      ['browser-knob', 'Use it to look through your music.'],
      ['load', 'Load each track to test it.'],
      ['play', 'Listen to the start and the end of each one.'],
    ],
    djuced: [
      'The browser and the BPM on each deck',
      'Load a track to see its BPM.',
      'Look at the waveform for a simple start and end.',
    ],
    demo: [
      'Here is a quick test for each track:',
      'Does it have a clear kick drum?',
      'Does it start with at least eight bars of simple drums?',
      'Is its BPM within about five of the others?',
      'Do you like it? You will hear it a lot.',
    ],
    tracks: 4,
    setup:
      'Use the four DECK SCHOOL tracks, which fit together. You can also look through your own music or the free Hercules tracks.',
    links: [DJREADY],
    steps: [
      'Pick six to eight possible tracks.',
      'Load each one and use the four questions above.',
      'Choose the best four, all in a similar style.',
      'Write down the title and BPM of each.',
    ],
    hear: 'A steady beat from the first few seconds, with no sudden changes in speed.',
    mistakes: [
      [
        'Choosing four very different styles.',
        'Start with one style. Variety is easier once you can mix.',
      ],
      [
        'Choosing older songs played by live bands.',
        'Their speed often drifts, which makes beatmatching much harder.',
      ],
      [
        'Copying music from video sites.',
        'It is often illegal and sounds poor. Buy it or use official free tracks.',
      ],
    ],
    quiz: [
      [
        'Which track is best for a beginner?',
        ['A live rock song', 'A house track with a drum intro', 'A slow piano ballad'],
        1,
        'It has a steady beat and space to mix.',
      ],
      [
        'Why only four tracks?',
        ['DJUCED allows only four', 'The controller stores four', 'You learn each one well'],
        2,
        'The limit belongs to this course. It keeps your practice focused.',
      ],
    ],
    done: [
      'I chose four tracks with a steady beat and similar BPM.',
      'I have the right to use all four.',
    ],
    note: 'The four-track limit applies to DECK SCHOOL. Your DJUCED library can hold as much music as you like.',
    sources: ['djready', 'djuced-manual'],
  }),
  defineLesson('4.2', {
    objective: 'Import your four tracks into the DJUCED library.',
    minutes: 10,
    why: 'Once tracks are in your library, DJUCED can sort them, search them and remember your cue points.',
    explanation: [
      'Importing tells DJUCED where your files are. It does not upload them anywhere.',
      'Put your four files in one folder first, and leave them there. If you move them later, DJUCED may lose track of them.',
    ],
    terms: ['cue'],
    controls: [
      ['browser-knob', 'Check that the imported tracks appear in the list.'],
      ['load', 'Load one to test it.'],
    ],
    djuced: [
      'Explorer and All Songs in the browser',
      'In Explorer, right-click a folder and choose "Import to Song Library".',
      'You can also open All Songs, then drag files or a folder from Windows into the track list.',
      'MP3, M4A, WAV, AIFF, FLAC and OGG files work. Copy-protected files do not.',
    ],
    demo: [
      'Here is a tidy way to import:',
      'Make a folder called "DECK SCHOOL tracks" inside your Music folder.',
      'Copy your four files into it.',
      'In DJUCED, find that folder in Explorer.',
      'Right-click it and import it.',
    ],
    video: VIDEOS.importMusic,
    tracks: 4,
    setup: 'Have your four chosen files ready on the laptop.',
    steps: [
      'Create the folder and copy your four files into it.',
      'Import the folder in DJUCED.',
      'Open All Songs and find all four tracks.',
      'Load each one for a moment to check that it plays.',
    ],
    hear: 'Each track playing cleanly from start to finish.',
    mistakes: [
      [
        'Importing your whole music collection.',
        'Import only this folder for now. You can add more after the course.',
      ],
      ['Moving the files after importing them.', 'Decide where they will live first, then import.'],
      [
        'A file will not play.',
        'It may be copy-protected or in an unsupported format, such as WMA. Choose another file.',
      ],
    ],
    quiz: [
      [
        'What does importing do?',
        [
          'Tells DJUCED where your files are',
          'Uploads them to the internet',
          'Copies them to the controller',
        ],
        0,
        'Your files stay on your laptop.',
      ],
      [
        'What should you do before importing?',
        ['Rename DJUCED', 'Connect the speakers', 'Put the files in their permanent folder'],
        2,
        'Moving files later can break the link.',
      ],
    ],
    done: ['All four tracks appear in All Songs.', 'All four tracks play.'],
    sources: ['djuced-library', 'djuced-manual'],
  }),
  defineLesson('4.3', {
    objective: 'Analyse your tracks and check that each BPM looks right.',
    minutes: 10,
    why: 'DJUCED uses its analysis to draw the beatgrid and light the Beatmatch Guide. A wrong BPM makes both misleading.',
    explanation: [
      'Analysing means DJUCED listens through the file and works out its BPM, musical key and energy.',
      'It does this when you load a track. You can also analyse several at once, which is better before you play.',
      'Treat the result as a good guess, and check it with your ears.',
    ],
    terms: ['bpm', 'beatgrid', 'energy'],
    controls: [
      ['load', 'Loading a track also analyses it if needed.'],
      ['play', 'Play it and tap along to test the BPM.'],
    ],
    djuced: [
      'The track list in the browser',
      'Select your tracks, right-click and open the Analyze menu, then choose All.',
      'The bar at the bottom shows progress.',
      'If the BPM is half or double, use HALF or DOUBLE in the beatgrid tools.',
    ],
    demo: [
      'Here is a quick check of one track:',
      'DJUCED says 62 BPM.',
      'You tap along and count about 31 beats in 15 seconds, which is 124.',
      'The real BPM is double, so you press DOUBLE.',
    ],
    tracks: 4,
    setup: 'Pause both decks first. Analysis is best done when you are not mixing.',
    steps: [
      'Select all four tracks and analyse them.',
      'Write the BPM beside each title on your list.',
      'Load each track and count beats for 15 seconds, then multiply by four.',
      'Correct any track that is half or double.',
    ],
    hear: 'Your own count agreeing with the BPM on screen.',
    mistakes: [
      ['Trusting every number.', 'Check each track once by ear. It takes 15 seconds.'],
      [
        'Analysing during a mix.',
        'Do it beforehand, so that your laptop can concentrate on playing.',
      ],
    ],
    quiz: [
      [
        'DJUCED shows 87 BPM for a fast drum and bass track. What is likely?',
        ['The file is broken', 'The real BPM is about 174', 'The track is slow'],
        1,
        '87 is half of 174. DOUBLE fixes it.',
      ],
      [
        'When is the best time to analyse tracks?',
        ['Before you start mixing', 'During a transition', 'After your set'],
        0,
        'Prepare first, then play.',
      ],
    ],
    done: ['All four tracks are analysed.', 'I checked every BPM by ear.'],
    sources: ['djuced-library', 'djuced-manual'],
  }),
  defineLesson('4.4', {
    objective: 'See whether a beatgrid lines up with the music, and fix a simple error.',
    minutes: 12,
    why: 'The Beatmatch Guide, loops and Sync all follow the beatgrid. If the grid is wrong, they will be too.',
    explanation: [
      'A beatgrid is a set of lines drawn over the waveform, one for each beat.',
      'On a good grid, every line sits at the start of a kick drum, from the first minute to the last.',
      'Two things can go wrong. The lines can be shifted to one side, or they can drift further out as the track plays.',
    ],
    terms: ['beatgrid', 'downbeat', 'waveform'],
    controls: [
      ['jog-wheel', 'With the track paused, turn it to place the play head on a beat.'],
      ['loop', 'Hold SHIFT and press ON to set the start of the grid at the play head.'],
      ['shift', 'Changes what the loop ON button does.'],
    ],
    djuced: [
      'The large waveform, and Grid in the deck’s pad menu',
      'Zoom in until you can see single kick drums and grid lines.',
      'SET FIRST BEAT puts the start of the grid where the track is paused.',
      'UNDO reverses a mistake.',
    ],
    demo: [
      'Here is how to check a grid:',
      'Zoom in near the start. Do the lines meet the kick drums?',
      'Jump to the end. Do they still meet?',
      'If both match, leave it alone.',
      'If the lines are shifted, pause exactly on the first kick and set the first beat.',
    ],
    tracks: 4,
    setup: 'Load your first practice track and zoom in on the large waveform.',
    steps: [
      'Check the grid at the start, middle and end.',
      'If it is shifted, pause on the first kick drum and use SET FIRST BEAT.',
      'Check the end again.',
      'Repeat for your other three tracks. Write down any that drift.',
    ],
    hear: 'The kick drum at the exact moment each grid line passes the play head.',
    mistakes: [
      [
        'Changing a grid that was already right.',
        'Check first. Most modern dance tracks need no change.',
      ],
      [
        'Setting the first beat on a sound before the kick.',
        'Zoom in further and aim for the very start of the kick drum.',
      ],
      ['Fighting with a track that drifts.', 'Swap it for a steadier one while you are learning.'],
    ],
    quiz: [
      [
        'Where should each grid line sit?',
        [
          'Halfway between kick drums',
          'At the start of each kick drum',
          'Only at the end of the track',
        ],
        1,
        'The grid marks where each beat begins.',
      ],
      [
        'The grid fits the start but not the end. What does that mean?',
        [
          'The BPM is slightly wrong or the track drifts',
          'The volume is too low',
          'The track is in the wrong playlist',
        ],
        0,
        'A small error grows as the track plays.',
      ],
    ],
    done: [
      'I checked the grid on all four tracks.',
      'I fixed or replaced any track with a bad grid.',
    ],
    sources: ['djuced-manual', 'djuced-mk2'],
  }),
  defineLesson('4.5', {
    objective: 'Put your four tracks in order by energy and note which pairs fit together.',
    minutes: 12,
    why: 'A good order makes simple mixing sound planned.',
    explanation: [
      'Energy is how intense a track feels. It is not the same as BPM: a slow track can feel powerful, and a fast one can feel light.',
      'Two tracks fit well when they have a similar BPM, a similar mood, and intros and outros with some space.',
      'Musical key also matters. Some keys clash. Trust your ears for now: if two melodies sound sour together, try another pair.',
    ],
    terms: ['energy', 'bpm', 'outro'],
    controls: [
      ['browser-knob', 'Its coloured ring shows an energy level in DJUCED.'],
      ['load', 'Put two tracks side by side to compare them.'],
      ['crossfader', 'Move quickly between the two decks to compare moods.'],
    ],
    djuced: [
      'Your practice playlist and the track list columns',
      'Right-click a column title to show or hide details such as BPM and key.',
      'DJUCED also analyses energy. Use it as a hint and make your own decision.',
    ],
    demo: [
      'Here is a simple order for four tracks:',
      'Track 1: relaxed, with a long intro.',
      'Track 2: a little stronger.',
      'Track 3: the strongest.',
      'Track 4: still strong, with a clear ending.',
    ],
    video: VIDEOS.playlists,
    tracks: 4,
    setup: 'Open your practice playlist and add the other two tracks, so it holds four.',
    steps: [
      'Listen to one minute from the middle of each track.',
      'Give each an energy score from 1 to 5.',
      'Write them in an order that rises.',
      'Mark the pair with the closest BPM and mood. This is your main practice pair.',
    ],
    hear: 'A feeling of the music growing as you move through your order.',
    mistakes: [
      ['Starting with your strongest track.', 'Save it, so that you have somewhere to go.'],
      ['Sorting by BPM alone.', 'Listen to the mood as well.'],
    ],
    quiz: [
      [
        'What does energy mean?',
        ['How loud the file is', 'How intense the track feels', 'How long the track is'],
        1,
        'It is about feeling, and you can judge it by listening.',
      ],
      [
        'Which pair is easiest to mix?',
        [
          '122 and 124 BPM, similar mood',
          '95 and 128 BPM, similar mood',
          '124 and 124 BPM, both with constant vocals',
        ],
        0,
        'Close BPM, a similar mood and some space all help.',
      ],
    ],
    done: ['My playlist has four tracks in an order that rises.', 'I chose a main practice pair.'],
    sources: ['djuced-manual', 'djuced-library'],
  }),
  defineLesson('4.6', {
    objective: 'Choose the next track for a reason, not by chance.',
    minutes: 8,
    why: 'Track choice is what audiences notice most, more than any technique.',
    explanation: [
      'Before you pick a track, ask one question: should the energy go up, stay level or come down?',
      'Then check that it fits: BPM, mood, and whether its intro has room for the outro of the current track.',
      'The Assistant in DJUCED can suggest tracks. It is helpful for ideas, but you make the choice.',
    ],
    terms: ['energy', 'intro', 'outro'],
    controls: [
      ['assistant', 'Opens and closes the suggestions.'],
      ['browser-knob', 'Press ASSISTANT and turn this to change the energy of the suggestions.'],
      ['deck-headphone-button', 'Listen to your choice in private before you use it.'],
    ],
    djuced: [
      'The Assistant panel in the browser',
      'It lists tracks from your library that may suit the current one.',
      'With only four tracks imported, it will have little to suggest.',
    ],
    demo: [
      'Here is a DJ choosing the next track:',
      '"The room is warming up, so I want a little more energy."',
      '"This one is two BPM faster and has a drum intro."',
      'The DJ checks it in the headphones.',
      'It fits, so the DJ loads it early and has time to prepare.',
    ],
    video: VIDEOS.assistant,
    tracks: 4,
    setup: 'Load your first track on Deck A and play it.',
    steps: [
      'Decide out loud: up, level or down?',
      'Pick one of the other three tracks and say why.',
      'Load it on Deck B and listen in your headphones while Deck A plays.',
      'Pick a different one and compare. Which fits better, and why?',
    ],
    hear: 'Whether the new track feels like a natural next step or a sudden change of subject.',
    mistakes: [
      [
        'Choosing at the last moment.',
        'Choose while the current track is still in its first half.',
      ],
      [
        'Following the Assistant without listening.',
        'Always preview a suggestion in your headphones.',
      ],
    ],
    quiz: [
      [
        'What should you decide first?',
        [
          'Which effect to use',
          'Whether the energy goes up, stays or comes down',
          'Which pad to press',
        ],
        1,
        'Direction first, then the track that gives it.',
      ],
      [
        'When should you choose the next track?',
        [
          'Early, while the current one still has plenty left',
          'In the last ten seconds',
          'After the music stops',
        ],
        0,
        'You need time to load and prepare it.',
      ],
    ],
    done: ['I can explain why I chose my second track.', 'I previewed it in my headphones first.'],
    sources: ['djuced-mk2', 'djuced-manual', 'hercules-manual'],
  }),
];
