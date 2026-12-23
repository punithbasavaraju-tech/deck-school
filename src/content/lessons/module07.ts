import { VIDEOS } from '../videos';
import { defineLesson } from './defineLesson';

export const MODULE_07 = [
  defineLesson('7.1', {
    objective: 'Bring a track in and out smoothly with its channel fader.',
    minutes: 10,
    why: 'The channel fader is the control you will use most in smooth mixes.',
    explanation: [
      'Each deck has its own channel fader. Down is silent and up is full.',
      'Moving it slowly makes a track fade in without anyone noticing the moment it began.',
      'Work with both faders. As one goes up, the other comes down, so the total volume stays about the same.',
    ],
    terms: ['channel-fader', 'mixer'],
    controls: [
      ['channel-fader', 'Rest a finger against the panel to keep your hand steady.'],
      ['crossfader', 'Leave it in the middle for this lesson.'],
      ['level-meters', 'Watch the total level while both tracks play.'],
    ],
    djuced: [
      'The volume faders in the mixer',
      'The faders on screen follow the ones on your controller.',
    ],
    demo: [
      'Here is a basic fade:',
      'Deck A plays with its fader up.',
      'Deck B is matched and playing in the headphones.',
      'The DJ raises the Deck B fader over eight bars.',
      'Then the DJ lowers the Deck A fader over eight bars.',
    ],
    video: VIDEOS.faders,
    tracks: 2,
    setup: 'Match your main practice pair. Put the crossfader in the middle.',
    steps: [
      'Play Deck A only. Lower its fader over eight counted bars, then raise it again.',
      'With both tracks matched, raise Deck B over eight bars.',
      'Lower Deck A over the next eight bars.',
      'Repeat in the other direction.',
    ],
    hear: 'One track growing while the other shrinks, with no sudden jumps.',
    mistakes: [
      ['Moving the fader in jerks.', 'Count the bars and move a little on each one.'],
      [
        'Leaving both faders at the top for a long time.',
        'Two full tracks are loud and crowded. Lower one of them.',
      ],
    ],
    quiz: [
      [
        'How do you make a new track arrive unnoticed?',
        ['Raise its fader slowly', 'Push its fader up at once', 'Turn up MASTER'],
        0,
        'A slow rise hides the start.',
      ],
      [
        'Where should the crossfader be when you mix with channel faders?',
        ['Fully left', 'Fully right', 'In the middle'],
        2,
        'In the middle, both decks can be heard.',
      ],
    ],
    done: ['I faded Deck B in and Deck A out over 16 bars.', 'The volume never jumped.'],
    sources: ['hercules-manual', 'djuced-manual', 'djuced-tutorials'],
  }),
  defineLesson('7.2', {
    objective: 'Use the crossfader and decide when it suits you better than channel faders.',
    minutes: 10,
    why: 'Some mixes need slow blending and others need a quick cut. This gives you both.',
    explanation: [
      'The crossfader moves between the decks with one hand. Left is Deck A and right is Deck B.',
      'It is quick, so it suits fast cuts and scratching. Channel faders give you finer control for long blends.',
      'Both affect the sound. If either one is closed, the deck is silent.',
    ],
    terms: ['crossfader', 'channel-fader'],
    controls: [
      ['crossfader', 'Try it slowly, then as a quick cut.'],
      ['channel-fader', 'Raise both for this lesson.'],
    ],
    djuced: [
      'The crossfader at the bottom of the mixer',
      'It follows the one on your controller.',
      'If it jumps on screen when you first touch it, move it once from end to end.',
    ],
    demo: [
      'Here is the same change done in two ways:',
      'Blend: over 16 bars, the crossfader slides from left to right.',
      'Cut: on the "one" of a new phrase, it snaps from left to right.',
    ],
    video: VIDEOS.faders,
    tracks: 2,
    setup:
      'Match your practice pair. Raise both channel faders and move the crossfader fully left.',
    steps: [
      'Slide slowly to the right over eight bars. Listen to the middle, where both play.',
      'Slide back over eight bars.',
      'Now cut quickly from left to right exactly on a "one".',
      'Lower one channel fader and move the crossfader to that side. Notice the silence.',
      'Decide which method you prefer for a slow mix.',
    ],
    hear: 'Both tracks in the middle, and only one at each end.',
    mistakes: [
      [
        'Leaving the crossfader on one side, then wondering why a deck is silent.',
        'Return it to the middle when you finish.',
      ],
      ['Cutting between beats.', 'Count, and move on the "one".'],
    ],
    quiz: [
      [
        'Which control suits a quick cut?',
        ['Gain', 'The crossfader', 'The filter'],
        1,
        'One short movement switches decks.',
      ],
      [
        'The Deck B channel fader is down and the crossfader is fully right. What do you hear?',
        ['Nothing', 'Deck A', 'Deck B'],
        0,
        'The crossfader silences Deck A, and the channel fader silences Deck B.',
      ],
    ],
    done: [
      'I made a smooth blend and a clean cut with the crossfader.',
      'I returned it to the middle.',
    ],
    sources: ['hercules-manual', 'djuced-manual', 'djuced-tutorials'],
  }),
  defineLesson('7.3', {
    objective: 'Set gain so that two tracks sound equally loud before you mix.',
    minutes: 12,
    why: 'Tracks are recorded at different levels. Gain evens them out so that nobody reaches for the volume.',
    explanation: [
      'Gain comes before the channel fader. It sets how strong the track is to begin with.',
      'Set gain once, when you prepare a track. Then use only the channel fader during the mix.',
      'The centre plays the track at its original level.',
    ],
    terms: ['gain', 'channel-fader', 'clipping'],
    controls: [
      ['gain', 'Make small changes from the centre.'],
      ['level-meters', 'Compare the two decks at their loudest parts.'],
      ['deck-headphone-button', 'Switch between decks in your headphones to compare them.'],
    ],
    djuced: [
      'The GAIN knob at the top of each mixer column, and the level meters',
      'DJUCED also has an automatic gain feature. It is normally off with controllers that have their own gain knobs.',
      'Leave it off, so that you learn to set the level yourself.',
    ],
    demo: [
      'Here is a DJ matching levels:',
      'Deck A is playing its loud section, and the meter sits below red.',
      'The DJ finds a loud section of Deck B in the headphones.',
      'Deck B is quieter, so the DJ turns its gain up slightly.',
      'Switching between the two in the headphones, they now sound equal.',
    ],
    tracks: 2,
    setup: 'Load your practice pair with every knob in the centre.',
    steps: [
      'Play the loudest part of each track, one after the other, with both channel faders at the top.',
      'Note which one is louder.',
      'Turn its gain down slightly, or raise the other, until they match.',
      'Switch between them with the crossfader. The volume should not change.',
      'Compare the loud part of one with the quiet intro of the other. Notice why that misleads you.',
    ],
    hear: 'No jump in volume when you switch from one track to the other.',
    mistakes: [
      ['Comparing a loud drop with a quiet intro.', 'Compare similar parts of both tracks.'],
      [
        'Turning gain up whenever something sounds quiet.',
        'Turn the louder track down instead. It keeps you out of the red.',
      ],
    ],
    quiz: [
      [
        'When do you normally set gain?',
        ['During the transition', 'While preparing the track', 'After the set'],
        1,
        'Set it early, then leave it alone.',
      ],
      [
        'One track is louder. What is the safer fix?',
        ['Turn the louder one down', 'Turn both up', 'Raise MASTER'],
        0,
        'Lowering avoids distortion.',
      ],
    ],
    done: ['Both tracks sound equally loud.', 'Neither level meter reaches red.'],
    sources: ['djuced-mk2', 'djuced-manual', 'hercules-manual'],
  }),
  defineLesson('7.4', {
    objective: 'Read the level meters and keep them in a healthy range.',
    minutes: 8,
    why: 'Your ears get used to loud music. The meters do not.',
    explanation: [
      'The meters on your controller show three levels: Deck A, Deck B and the master.',
      'The deck meters show each track on its own. The master shows everything added together, so it rises when both decks play.',
      'Aim for lively movement with the top lights almost never on. Red means too much.',
    ],
    terms: ['master', 'clipping', 'gain'],
    controls: [
      ['level-meters', 'In the centre, between the channel faders.'],
      ['gain', 'Lower it if one deck is too strong.'],
      ['channel-fader', 'Lower it if the master rises too far during a mix.'],
    ],
    djuced: [
      'The meters in the mixer and the master level in the top bar',
      'The master meter turns red when the output is too strong.',
    ],
    demo: [
      'Here is what happens during a mix:',
      'Deck A alone: the master moves well below red.',
      'Deck B comes in: the master climbs.',
      'The DJ lowers Deck A slightly to make room.',
      'The master settles back below red.',
    ],
    tracks: 2,
    setup: 'Match your practice pair and set equal gains. Keep the MASTER knob low.',
    steps: [
      'Play Deck A and find its meter. Then find the master meter.',
      'Add Deck B and watch the master climb.',
      'Lower the Deck A channel fader until the master is safe again.',
      'Do a full transition while glancing at the master every few bars.',
    ],
    hear: 'Clear music with punchy drums, even when both tracks play.',
    mistakes: [
      ['Watching only the deck meters.', 'Two safe decks can still add up to a red master.'],
      [
        'Turning the MASTER knob down to cure red lights in DJUCED.',
        'That knob works inside the controller. Lower the gain or the channel faders instead.',
      ],
    ],
    quiz: [
      [
        'Why does the master rise when both decks play?',
        ['The two signals add together', 'The BPM goes up', 'The headphones are on'],
        0,
        'Two tracks at once make a stronger signal.',
      ],
      [
        'The master meter is red. What do you lower?',
        ['The headphones', 'The tempo fader', 'A channel fader or gain'],
        2,
        'Reduce what is going into the mix.',
      ],
    ],
    done: [
      'I can point to all three meters.',
      'I finished a transition without the master reaching red.',
    ],
    sources: ['hercules-manual', 'djuced-manual', 'djuced-mk2'],
  }),
  defineLesson('7.5', {
    objective: 'Recognise distortion and fix its cause in the right place.',
    minutes: 10,
    why: 'Distortion tires listeners and can damage speakers. It also cannot be removed from a recording.',
    explanation: [
      'Clipping happens when a signal is stronger than the equipment can handle. The tops of the sound are cut off, and it turns harsh.',
      'Work through the path in order: gain, EQ, channel fader, master, then the speakers.',
      'If you want it louder, turn up the speakers. Do not push the mixer into the red.',
    ],
    terms: ['clipping', 'gain', 'eq', 'master'],
    controls: [
      ['gain', 'The most common cause.'],
      ['eq', 'Knobs turned up add level. Bring them back to the centre.'],
      ['level-meters', 'Show you which deck is too strong.'],
      ['master-volume', 'Sets the level leaving the controller.'],
    ],
    djuced: [
      'The level meters, and Mixer in the settings',
      'DJUCED has a limiter that helps to prevent clipping. Treat it as a safety net.',
    ],
    demo: [
      'Here is a DJ finding the cause:',
      'The sound turns harsh.',
      'The Deck B meter is red and Deck A is fine.',
      'The LOW knob on Deck B is turned far up. The DJ returns it to the centre.',
      'The sound clears.',
    ],
    tracks: 1,
    setup: 'Play one track. Lower the speakers first.',
    safety:
      'Keep the speakers quiet for this exercise, and take your headphones off. You will create a harsh sound on purpose.',
    steps: [
      'Set everything normally and listen for a few seconds.',
      'Slowly raise gain until the deck meter reaches red. Listen for the change, then turn it back at once.',
      'Raise LOW fully and watch the meter. Return it to the centre.',
      'Say the order you would check if you heard distortion.',
    ],
    hear: 'Drums losing their punch and turning crackly or flat as the meter hits red.',
    mistakes: [
      [
        'Answering "make it louder" with more gain.',
        'Turn up the speakers, if they have room to spare.',
      ],
      ['Assuming the speakers are broken.', 'Check the meters first.'],
    ],
    quiz: [
      [
        'You want more volume in the room, and the meters are near red. What do you turn up?',
        ['Gain', 'LOW on both decks', 'The speakers'],
        2,
        'The mixer is already full, so raise the volume after it.',
      ],
      [
        'What does clipping sound like?',
        ['Harsh and crackly', 'Quiet and soft', 'Slower'],
        0,
        'The signal is being cut off, which sounds harsh.',
      ],
    ],
    done: [
      'I heard what clipping sounds like and stopped it.',
      'I can list the places to check in order.',
    ],
    sources: ['djuced-manual', 'djuced-mk2'],
  }),
  defineLesson('7.6', {
    objective: 'Move easily between hearing one deck, both decks and the master.',
    minutes: 12,
    why: 'Good listening habits let you catch problems before your audience hears them.',
    explanation: [
      'You will listen in three ways: one deck alone to prepare, both together to match, and the master to check the result.',
      'Compare the incoming track in your headphones with the playing track from the speakers. That is the usual way to match.',
      'If the speakers are far away, their sound arrives late. In that case, listen to both decks in your headphones.',
    ],
    terms: ['pfl', 'master', 'beatmatching'],
    controls: [
      ['deck-headphone-button', 'Press one or both.'],
      ['master-headphone-button', 'Hear the finished mix.'],
      ['headphone-volume', 'Set it just loud enough.'],
    ],
    djuced: [
      'The headphone Mixing knob in the mixer',
      'Left plays only the decks you chose. Right plays only the master.',
      'Somewhere between lets you hear both.',
    ],
    demo: [
      'Here is one mix in three listening steps:',
      'Prepare: Deck B alone.',
      'Match: Deck B in the headphones, Deck A from the speakers.',
      'Check: the master, while the faders move.',
    ],
    tracks: 2,
    setup: 'Play Deck A through the speakers at a comfortable level.',
    safety: 'Take a break from headphones every 20 to 30 minutes, and keep them as low as you can.',
    steps: [
      'Prepare Deck B with only its headphone button on.',
      'Match it to Deck A.',
      'Switch both deck buttons on and compare.',
      'Switch to the master button and make the transition.',
      'Return to Deck A alone and prepare the next track.',
    ],
    hear: 'A clear difference between what you are preparing and what the room hears.',
    mistakes: [
      [
        'Forgetting which source you are hearing.',
        'Look at which headphone buttons are lit before you make a decision.',
      ],
      [
        'Raising the headphones little by little.',
        'Your ears adapt. Turn them down again after each mix.',
      ],
    ],
    quiz: [
      [
        'You want to check the finished mix. What do you listen to?',
        ['Deck A alone', 'The master', 'Deck B alone'],
        1,
        'The master is what the audience hears.',
      ],
      [
        'The speakers are far away and sound late. How should you match?',
        ['Both decks in the headphones', 'By watching the lights only', 'By raising the speakers'],
        0,
        'In the headphones, both decks arrive at the same moment.',
      ],
    ],
    done: [
      'I used all three listening steps in one mix.',
      'I can tell what I am hearing from the lit buttons.',
    ],
    sources: ['hercules-manual', 'djuced-manual'],
  }),
];
