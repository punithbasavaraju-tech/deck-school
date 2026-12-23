import type { LessonContent } from '../../types/lesson';
import { EDITION_NOTE } from './defineLesson';

const EQ_VIDEO = {
  label: 'Watch "EQ and filters" on the official Hercules video page',
  url: 'https://www.hercules.com/en/djcontrol-inpulse-300-mk2-dj-academy/',
};

export const MODULE_01: readonly LessonContent[] = [
  {
    lessonId: 'lesson-1-1',
    objective: 'Explain what your controller does and what DJUCED does.',
    estimatedMinutes: 8,
    prerequisites: [],
    why: 'When something goes wrong later, you will know whether to look at the controller, the software or the speakers.',
    explanation: [
      'A DJ controller does not store or play music by itself. Your music files are on your laptop, and DJUCED plays them.',
      'When you move a fader or press a button, the controller sends that movement to DJUCED over the USB cable. DJUCED changes the music to match.',
      'The sound then comes back. Your controller has a built-in audio interface, so your speakers and headphones plug into the controller and not into the laptop.',
    ],
    termIds: ['controller', 'deck', 'mixer', 'master'],
    controls: [
      { controlId: 'jog-wheel', note: 'One of the controls that sends your movements to DJUCED.' },
      { controlId: 'speaker-output', note: 'On the back. The finished mix leaves here.' },
      { controlId: 'headphone-output', note: 'On the front. Your private listening leaves here.' },
    ],
    djuced: {
      location: 'The main DJUCED window',
      details: [
        'There is a bar along the top, two decks with waveforms below it, and the browser with your music along the bottom.',
        'You do not need DJUCED open for this lesson. You will install and connect it in lesson 1.6.',
      ],
    },
    demonstration: {
      intro: 'Here is what happens when a DJ raises a channel fader:',
      steps: [
        'The DJ pushes the fader up on the controller.',
        'The controller tells DJUCED that the fader moved.',
        'DJUCED makes that track louder in the mix.',
        'The louder sound travels back to the controller and out to the speakers.',
      ],
    },
    practice: {
      setup:
        'Put the controller in front of you, unplugged. You cannot break anything or make a loud noise.',
      tracks: 0,
      steps: [
        'Turn each jog wheel and slide each fader to feel how it moves.',
        'Look at the back and find the speaker output.',
        'Look at the front edge and find the headphone jack.',
        'Trace the path out loud: laptop, USB cable, controller, speakers.',
      ],
    },
    listenFor:
      'Silence. An unplugged controller makes no sound, because the music comes from DJUCED on your laptop.',
    mistakes: [
      {
        problem: 'Expecting the controller to play music without a laptop.',
        fix: 'Think of it as the steering wheel. DJUCED is the engine.',
      },
      {
        problem: 'Planning to plug speakers into the laptop.',
        fix: 'Plug them into the controller, so that speakers and headphones can carry different sound.',
      },
    ],
    quiz: [
      {
        kind: 'choice',
        id: 'q-1-1-a',
        prompt: 'Where does the music actually play from?',
        options: ['The controller', 'DJUCED on your laptop', 'The speakers'],
        answer: 1,
        explanation: 'DJUCED plays the files stored on your laptop. The controller operates it.',
      },
      {
        kind: 'choice',
        id: 'q-1-1-b',
        prompt: 'Where should your speakers be plugged in?',
        options: [
          'The back of the controller',
          'The laptop headphone socket',
          'The front of the controller',
        ],
        answer: 0,
        explanation:
          'The speaker output is on the back of the controller. The jack on the front is for headphones.',
      },
    ],
    completion: [
      'I can explain what the controller does and what DJUCED does.',
      'I found the speaker output and the headphone jack.',
    ],
    versionNote: EDITION_NOTE,
    sourceIds: ['hercules-manual', 'hercules-product', 'djuced-manual'],
  },
  {
    lessonId: 'lesson-1-2',
    objective: 'Tell Deck A from Deck B and find the matching controls on each.',
    estimatedMinutes: 6,
    prerequisites: ['lesson-1-1'],
    why: 'Mixing means one deck plays to the audience while you get the other ready. You need to know which is which without thinking.',
    explanation: [
      'A deck plays one track. Your controller has two: Deck A on the left and Deck B on the right.',
      'Both decks have the same controls. Learn the left side and you already know the right side.',
      'DJUCED uses numbers where this course uses letters. Deck A is deck 1 and Deck B is deck 2.',
    ],
    termIds: ['deck', 'jog-wheel', 'tempo-fader'],
    controls: [
      { controlId: 'jog-wheel', note: 'The easiest landmark: one large wheel for each deck.' },
      { controlId: 'play', note: 'Starts and pauses the track on its own deck only.' },
      { controlId: 'tempo-fader', note: 'One for each deck, so each track has its own speed.' },
      { controlId: 'pads', note: 'Eight pads for each deck.' },
    ],
    djuced: {
      location: 'The two deck areas in the main window',
      details: [
        'Each deck shows its own track title, time and waveform.',
        'DJUCED can also show four decks. Stay with the two-deck layout for this course.',
      ],
    },
    demonstration: {
      intro: 'Here is how the two decks take turns in a simple mix:',
      steps: [
        'Deck A plays to the audience.',
        'The DJ loads the next track on Deck B and prepares it in the headphones.',
        'The DJ brings in Deck B, then fades out Deck A.',
        'Now Deck A is free for the next track, and the roles swap.',
      ],
    },
    practice: {
      setup: 'Keep the controller unplugged in front of you.',
      tracks: 0,
      steps: [
        'Put your left hand on the Deck A jog wheel and your right hand on the Deck B jog wheel.',
        'Touch play, CUE and SYNC on Deck A. Then touch the same three on Deck B.',
        'Find both tempo faders.',
        'Look away, then try to touch the play button on each deck. Repeat until it feels easy.',
      ],
    },
    listenFor:
      'Nothing yet. Once you have music, pressing play on one deck will never start the other.',
    mistakes: [
      {
        problem: 'Pressing play or CUE on the wrong deck.',
        fix: 'Check which deck your audience hears before you touch anything. Then use the hand on the other side.',
      },
      {
        problem: 'Looking for a "Deck A" label in DJUCED.',
        fix: 'Look for deck 1 and deck 2.',
      },
    ],
    quiz: [
      {
        kind: 'choice',
        id: 'q-1-2-a',
        prompt: 'What does DJUCED call Deck B?',
        options: ['Deck 1', 'Deck 2', 'Deck 4'],
        answer: 1,
        explanation: 'Deck B is on the right, and DJUCED calls it deck 2.',
      },
      {
        kind: 'choice',
        id: 'q-1-2-b',
        prompt:
          'Deck A is playing to the audience. Which deck do you use to prepare the next track?',
        options: ['Deck A', 'Either one', 'Deck B'],
        answer: 2,
        explanation:
          'Deck B is free. Loading onto Deck A would interrupt what your audience hears.',
      },
    ],
    completion: [
      'I can point to Deck A and Deck B.',
      'I can find play, CUE and the tempo fader on both decks.',
    ],
    versionNote: EDITION_NOTE,
    sourceIds: ['hercules-manual', 'djuced-manual'],
  },
  {
    lessonId: 'lesson-1-3',
    objective: 'Name the main mixer controls and say what each one changes.',
    estimatedMinutes: 10,
    prerequisites: ['lesson-1-2'],
    why: 'The mixer is where two separate tracks become one smooth piece of music.',
    explanation: [
      'The mixer sits between the decks. Each deck has its own column of mixer controls.',
      'Gain sets how strong the track is before the channel fader. HIGH, MID and LOW change its tone. The channel fader sets how loud it is in the mix.',
      'The crossfader works across both decks. Fully left you hear only Deck A, fully right only Deck B, and in the middle you hear both.',
      'The filter is a quick way to thin out a track. Turned left it removes high sounds, and turned right it removes low sounds.',
    ],
    termIds: ['gain', 'eq', 'filter', 'channel-fader', 'crossfader', 'clipping'],
    controls: [
      { controlId: 'gain', note: 'In the centre, the track plays at its original level.' },
      { controlId: 'eq', note: 'In the centre, each knob leaves the sound unchanged.' },
      { controlId: 'filter', note: 'In the centre, it does nothing.' },
      { controlId: 'channel-fader', note: 'Down is silent. Up is full volume for that deck.' },
      { controlId: 'crossfader', note: 'The only fader that moves from side to side.' },
      { controlId: 'level-meters', note: 'Lights that show how strong the sound is.' },
    ],
    djuced: {
      location: 'The mixer in the centre, between the decks',
      details: [
        'If you cannot see it, turn on the Mixer panel from the bar at the top of the window.',
        'It has the same controls: gain, HI, MID and LOW, a filter, a volume fader for each deck, and the crossfader.',
        'Each deck also has a level meter. Keep it out of the red.',
      ],
    },
    demonstration: {
      intro: 'Here is a safe starting position that you can return to at any time:',
      steps: [
        'Both channel faders are all the way down.',
        'Gain, HIGH, MID, LOW and filter all point to the centre.',
        'The crossfader is in the middle.',
        'To bring in Deck A, the DJ slowly raises its channel fader.',
      ],
      video: EQ_VIDEO,
    },
    practice: {
      setup: 'Keep the controller unplugged. You are learning where things are by touch.',
      tracks: 0,
      steps: [
        'Pull both channel faders all the way down.',
        'Set gain, HIGH, MID, LOW and filter to the centre on both sides.',
        'Slide the crossfader fully left and say "only Deck A". Slide it fully right and say "only Deck B".',
        'Return the crossfader to the middle.',
        'Say what each control does as you touch it.',
      ],
    },
    listenFor:
      'Nothing yet. When you have music, LOW will change the kick drum and bass, and HIGH will change the hi-hats.',
    mistakes: [
      {
        problem: 'Pushing up the channel fader but hearing nothing.',
        fix: 'Check the crossfader. If it is fully on the other side, that deck is silent.',
      },
      {
        problem: 'Using gain as the volume control during a mix.',
        fix: 'Set gain once when you load a track. Use the channel fader for volume after that.',
      },
    ],
    quiz: [
      {
        kind: 'choice',
        id: 'q-1-3-a',
        prompt: 'The crossfader is fully left. What does the audience hear?',
        options: ['Only Deck A', 'Only Deck B', 'Both decks'],
        answer: 0,
        explanation: 'Fully left means only the left deck, which is Deck A.',
      },
      {
        kind: 'choice',
        id: 'q-1-3-b',
        prompt: 'Which knob changes the kick drum and bass the most?',
        options: ['HIGH', 'MID', 'LOW'],
        answer: 2,
        explanation: 'LOW controls the deep sounds.',
      },
      {
        kind: 'choice',
        id: 'q-1-3-c',
        prompt: 'The level meter keeps reaching the red. What should you do?',
        options: ['Turn the level down', 'Turn the level up', 'Ignore it'],
        answer: 0,
        explanation: 'Red means the signal is too strong and may distort. Turn it down.',
      },
    ],
    completion: [
      'I can put the mixer in its starting position.',
      'I can say what gain, HIGH, MID, LOW, filter, channel fader and crossfader do.',
    ],
    versionNote: EDITION_NOTE,
    sourceIds: ['djuced-mk2', 'djuced-manual', 'hercules-manual'],
  },
  {
    lessonId: 'lesson-1-4',
    objective: 'Know what play, CUE, the jog wheel and the tempo fader each do to a track.',
    estimatedMinutes: 10,
    prerequisites: ['lesson-1-3'],
    why: 'These four controls start your track in the right place and keep it in time with the other one.',
    explanation: [
      'Play starts and pauses the track. CUE is your bookmark: it marks a place and brings you back to it.',
      'The tempo fader sets the speed of the whole track. A green light shows when it is in the middle, which is the original speed.',
      'The jog wheel has two parts. Turning the outer ring nudges the track slightly faster or slower. Touching the top holds the track still, like a hand on a vinyl record.',
    ],
    termIds: ['cue', 'jog-wheel', 'platter', 'outer-ring', 'tempo-fader', 'bpm'],
    controls: [
      { controlId: 'play', note: 'Press once to play and again to pause.' },
      {
        controlId: 'cue',
        note: 'While paused, it sets a cue point. While playing, it jumps back to that point and stops.',
      },
      {
        controlId: 'jog-wheel',
        note: 'The top holds or scratches the track while Vinyl mode is on, which is the normal setting. The outer ring nudges it.',
      },
      { controlId: 'tempo-fader', note: 'Up is slower and down is faster.' },
      {
        controlId: 'tempo-arrows',
        note: 'Two red arrows to the right of each tempo fader. You will use them in Module 6.',
      },
      {
        controlId: 'beat-align-arrows',
        note: 'Two red arrows under each jog wheel. You will use them in Module 6.',
      },
    ],
    djuced: {
      location: 'Each deck area',
      details: [
        'Each deck has play and CUE buttons, a tempo fader and a picture of the jog wheel.',
        'The BPM number changes as you move the tempo fader.',
        'The cue point appears as an orange triangle on the waveform.',
      ],
    },
    demonstration: {
      intro: 'Here is how a DJ gets a track ready to start:',
      steps: [
        'With the track paused, the DJ finds the first strong beat.',
        'The DJ presses CUE to mark it.',
        'The DJ holds CUE to hear the start. Letting go returns to the mark.',
        'When the moment comes, the DJ presses play.',
      ],
    },
    practice: {
      setup: 'Keep the controller unplugged. Practise the hand movements first.',
      tracks: 0,
      steps: [
        'On Deck A, press play, then CUE.',
        'Rest a finger on the top of the jog wheel. Then move it to the outer ring and turn gently.',
        'Move the tempo fader up and say "slower". Move it down and say "faster".',
        'Return the tempo fader to the middle.',
        'Repeat everything on Deck B.',
      ],
    },
    listenFor:
      'Nothing yet. With music, a gentle turn of the outer ring makes the track speed up or slow down for a moment, then return to its set speed.',
    mistakes: [
      {
        problem: 'Moving the tempo fader up to go faster.',
        fix: 'It works the other way round: up is slower, down is faster.',
      },
      {
        problem: 'Touching the top of the jog wheel when you only want a small nudge.',
        fix: 'Use the outer ring. Touching the top stops the track while Vinyl mode is on.',
      },
      {
        problem: 'Pressing CUE on the deck your audience hears.',
        fix: 'It stops the track and jumps back. Check the deck before you press.',
      },
    ],
    quiz: [
      {
        kind: 'choice',
        id: 'q-1-4-a',
        prompt: 'You want a playing track to go a little faster for good. What do you move?',
        options: ['The tempo fader, up', 'The tempo fader, down', 'The top of the jog wheel'],
        answer: 1,
        explanation: 'Down is faster. The jog wheel changes the speed only while you turn it.',
      },
      {
        kind: 'choice',
        id: 'q-1-4-b',
        prompt: 'What happens if you press CUE while the track is playing?',
        options: [
          'It returns to the cue point and stops',
          'It plays faster',
          'It starts the other deck',
        ],
        answer: 0,
        explanation: 'CUE takes you back to your bookmark and stops there.',
      },
      {
        kind: 'choice',
        id: 'q-1-4-c',
        prompt: 'Which part of the jog wheel gives a small nudge without stopping the track?',
        options: ['The top', 'Neither', 'The outer ring'],
        answer: 2,
        explanation: 'The outer ring speeds up or slows down the track slightly.',
      },
    ],
    completion: [
      'I can touch the top and the outer ring of the jog wheel separately and say what each does.',
      'I know which way to move the tempo fader for slower and faster.',
      'I can explain what CUE does.',
    ],
    versionNote: `${EDITION_NOTE} Other DJ software can treat these controls differently.`,
    sourceIds: ['djuced-mk2', 'hercules-manual', 'djuced-manual'],
  },
  {
    lessonId: 'lesson-1-5',
    objective: 'Find the controls for choosing tracks, listening privately and setting the volume.',
    estimatedMinutes: 10,
    prerequisites: ['lesson-1-4'],
    why: 'DJs hear the next track before the audience does. Your controller makes that possible by sending different sound to the headphones and the speakers.',
    explanation: [
      'The browser knob moves through your music list. A LOAD button puts the selected track on that side: left for Deck A, right for Deck B.',
      'Your controller has two separate sound outputs. The speakers get the master, which is the mix your audience hears. The headphones get whatever you choose.',
      'Press the headphone button for a deck to hear that deck privately, even when its channel fader is down. The master headphone button lets you hear what the audience hears.',
      'The MASTER and HEADPHONES knobs set the volume of each output separately.',
    ],
    termIds: ['master', 'pfl', 'powered-speakers'],
    controls: [
      { controlId: 'browser-knob', note: 'Turn to move through the list. Press to open a folder.' },
      { controlId: 'load', note: 'A short press loads the selected track to that deck.' },
      {
        controlId: 'assistant',
        note: 'Opens and closes track suggestions in DJUCED. You can ignore it for now.',
      },
      { controlId: 'deck-headphone-button', note: 'Sends that deck to your headphones.' },
      { controlId: 'master-headphone-button', note: 'Sends the full mix to your headphones.' },
      { controlId: 'headphone-volume', note: 'Changes the headphones only.' },
      { controlId: 'master-volume', note: 'Changes the speakers only.' },
      { controlId: 'headphone-output', note: 'A 3.5 mm jack on the front.' },
      { controlId: 'speaker-output', note: 'Two RCA sockets on the back.' },
    ],
    djuced: {
      location: 'The browser along the bottom, and the CUE buttons in the mixer',
      details: [
        'The browser shows your music sources, folders and tracks.',
        'The CUE button in each mixer column does the same job as the headphone button on your controller. It is different from the CUE button on the deck.',
        'The MASTER and HEADPHONES knobs work inside the controller, so the volume sliders in DJUCED do not move with them.',
      ],
    },
    demonstration: {
      intro: 'Here is how a DJ previews the next track while Deck A plays:',
      steps: [
        'The DJ turns the browser knob to pick a track.',
        'The Deck B channel fader is down, so the audience will not hear it.',
        'The DJ presses LOAD on the right.',
        'The DJ presses the Deck B headphone button and listens.',
      ],
    },
    practice: {
      setup:
        'This is the module’s control hunt. Keep the controller unplugged and use the map above.',
      tracks: 0,
      steps: [
        'Turn MASTER and HEADPHONES all the way down.',
        'Find the browser knob and both LOAD buttons.',
        'Find the headphone button for each deck and the master headphone button.',
        'Now find at least 12 different controls from the map on your real controller. Say each name and its job out loud.',
      ],
    },
    listenFor:
      'Nothing yet. Later, you will hear Deck B in your headphones while the speakers play only Deck A.',
    mistakes: [
      {
        problem: 'Hearing no sound, or strange sound, in the headphones.',
        fix: 'Check they are in the front jack. Hercules says headsets with a built-in microphone use a plug that does not work properly here, so use plain stereo headphones.',
      },
      {
        problem: 'Loading a track onto the deck that is playing.',
        fix: 'Before you press LOAD, check which side is free.',
      },
      {
        problem: 'Holding LOAD down.',
        fix: 'Use a short press. Holding it for about a second copies the other deck instead.',
      },
    ],
    quiz: [
      {
        kind: 'choice',
        id: 'q-1-5-a',
        prompt: 'You want to hear Deck B before the audience does. What do you press?',
        options: ['The master headphone button', 'The Deck B headphone button', 'ASSISTANT'],
        answer: 1,
        explanation: 'It sends Deck B to your headphones, even with its fader down.',
      },
      {
        kind: 'choice',
        id: 'q-1-5-b',
        prompt: 'The room is too loud. Which knob do you turn down?',
        options: ['HEADPHONES', 'The browser knob', 'MASTER'],
        answer: 2,
        explanation: 'MASTER sets the level going to the speakers.',
      },
    ],
    completion: [
      'I found at least 12 controls and said what each one does.',
      'I can explain the difference between the headphone and speaker outputs.',
    ],
    versionNote: EDITION_NOTE,
    sourceIds: ['djuced-mk2', 'hercules-manual', 'djuced-manual'],
  },
  {
    lessonId: 'lesson-1-6',
    objective:
      'Connect your controller to Windows 11 safely and confirm that DJUCED recognises it.',
    estimatedMinutes: 25,
    prerequisites: ['lesson-1-5'],
    why: 'A careful first setup protects your ears and speakers, and saves you from confusing sound problems later.',
    explanation: [
      'You need three things on your laptop: DJUCED, the Hercules driver for Windows, and a USB connection to the controller.',
      'The controller can work without the driver. Hercules still recommends it on Windows because it adds ASIO, a faster and usually more stable way to handle sound.',
      'Use powered speakers, which have their own amplifier. Speakers without one need a separate amplifier and must never be connected straight to the controller.',
    ],
    termIds: ['driver', 'powered-speakers', 'master'],
    controls: [
      { controlId: 'speaker-output', note: 'On the back. Connect your powered speakers here.' },
      { controlId: 'headphone-output', note: 'On the front.' },
      {
        controlId: 'master-volume',
        note: 'Keep it all the way down until everything is connected.',
      },
      { controlId: 'headphone-volume', note: 'Keep it all the way down too.' },
      { controlId: 'crossfader', note: 'Move it to check that DJUCED responds.' },
    ],
    djuced: {
      location: 'Menu in the top bar, then Settings, then Audio',
      details: [
        'The audio device should be the DJControl Inpulse 300 MK2. Choose the ASIO version if it is listed.',
        'Master should use outputs 1 and 2. Headphones should use outputs 3 and 4.',
        'DJUCED normally sets this up for you when the controller is connected.',
      ],
    },
    demonstration: {
      intro: 'The order matters. This is the order DJUCED recommends each time you start:',
      steps: [
        'Turn on the laptop and wait for Windows to finish starting.',
        'Connect the controller and give it a moment.',
        'Open DJUCED last.',
      ],
    },
    practice: {
      setup:
        'You need your laptop, the controller, its USB cable, headphones, powered speakers and an internet connection.',
      tracks: 0,
      safety:
        'Turn the speakers off and set MASTER and HEADPHONES all the way down before you connect anything. Take your headphones off while you test.',
      links: [
        {
          label: 'Hercules driver page for the Inpulse 300 MK2',
          url: 'https://support.hercules.com/en/product/djcontrolinpulse300mk2/',
        },
        { label: 'DJUCED download page', url: 'https://www.djuced.com/downloaddjuced/' },
      ],
      steps: [
        'Download the Windows driver from the Hercules support page and install it.',
        'Download DJUCED from its official page and install it. You need to sign in with a free account.',
        'With the speakers off, connect them to the speaker output on the back of the controller.',
        'Plug your headphones into the front.',
        'Plug the USB cable into the back of the controller and into the laptop, then open DJUCED.',
        'Open Menu, Settings, Audio. Check the device and outputs described above.',
        'Show the Mixer panel in DJUCED. Move the crossfader on the controller and watch the one on screen follow it.',
        'Turn the speakers on at a low level.',
      ],
    },
    listenFor:
      'No loud pops or hum. You will play your first track in Module 2, so silence at this point is correct.',
    mistakes: [
      {
        problem: 'DJUCED does not react to the controller.',
        fix: 'Close DJUCED, unplug the controller and connect it again. Wait a moment, then reopen DJUCED.',
      },
      {
        problem: 'The sound settings look wrong.',
        fix: 'Use Reset Audio Settings in the DJUCED diagnostic tools to restore the normal setup.',
      },
      {
        problem: 'The driver will not install.',
        fix: 'Check your processor. The Hercules driver needs an Intel or AMD processor and does not support ARM laptops.',
      },
    ],
    quiz: [
      {
        kind: 'choice',
        id: 'q-1-6-a',
        prompt: 'What should you do before connecting the speakers?',
        options: [
          'Turn them up to check they work',
          'Turn them off and set MASTER all the way down',
          'Open DJUCED and press play',
        ],
        answer: 1,
        explanation: 'This prevents a sudden loud noise that could hurt your ears or the speakers.',
      },
      {
        kind: 'choice',
        id: 'q-1-6-b',
        prompt: 'Which speakers can connect straight to the controller?',
        options: ['Powered speakers', 'Speakers without an amplifier', 'Any speakers'],
        answer: 0,
        explanation: 'Powered speakers have their own amplifier. Others need a separate one.',
      },
      {
        kind: 'choice',
        id: 'q-1-6-c',
        prompt: 'What order should you start things in?',
        options: [
          'DJUCED, controller, laptop',
          'Controller, DJUCED, laptop',
          'Laptop, controller, DJUCED',
        ],
        answer: 2,
        explanation: 'Start Windows first, connect the controller, then open DJUCED.',
      },
    ],
    completion: [
      'My speakers and headphones are connected to the correct outputs.',
      'The crossfader in DJUCED moves when I move the one on my controller.',
      'My volume is low and nothing is distorting or buzzing.',
    ],
    versionNote: `${EDITION_NOTE} The controller needs DJUCED 5.3.7 or later. Check the DJUCED download page for the current computer requirements.`,
    sourceIds: [
      'hercules-support',
      'hercules-manual',
      'djuced-download',
      'djuced-editions',
      'djuced-mk2',
      'djuced-manual',
    ],
  },
];
