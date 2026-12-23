import { VIDEOS } from '../videos';
import { defineLesson } from './defineLesson';

export const MODULE_11 = [
  defineLesson('11.1', {
    objective: 'Describe what common effects do to a sound.',
    minutes: 10,
    why: 'If you know what an effect does, you can choose one for a reason.',
    explanation: [
      'An effect takes the sound of a deck and changes it.',
      'Echo repeats the sound so that it fades away. Reverb makes it seem to be in a large room.',
      'A flanger or phaser adds a sweeping movement. A gate chops the sound into short pieces.',
      'Echo and reverb are the most useful for a beginner, because they help one track to leave gently.',
    ],
    terms: ['fx', 'dry-wet'],
    controls: [
      ['effects', 'The FX button and two knobs, above each jog wheel.'],
      ['play', 'Keep one track playing while you try things.'],
    ],
    djuced: [
      'The effects panel, switched on from the top bar',
      'Each deck has a rack with three effects.',
      'Click the name of an effect to choose another.',
    ],
    demo: [
      'Here is one vocal line with four effects:',
      'Echo: the last word repeats and fades.',
      'Reverb: the singer seems to be in a cathedral.',
      'Flanger: a sound like a jet passing over.',
      'Gate: the voice is chopped into a rhythm.',
    ],
    video: VIDEOS.effects,
    tracks: 1,
    setup: 'Play one track at a moderate level, and show the effects panel.',
    safety: 'Keep the speakers moderate. Echo and reverb can build up quickly.',
    steps: [
      'Choose an echo and switch it on for a few seconds. Describe it in one word.',
      'Do the same with a reverb, a flanger and a gate.',
      'Try each on drums, then on a vocal.',
      'Write down your two favourites and where you might use them.',
    ],
    hear: 'What each effect adds, and how long it takes to disappear after you switch it off.',
    mistakes: [
      ['Trying every effect in the list.', 'Learn two well. That is enough for your first sets.'],
      [
        'Some effects are locked.',
        'Those belong to DJUCED PRO. The standard list has everything you need here.',
      ],
    ],
    quiz: [
      [
        'Which effect repeats the sound as it fades?',
        ['Gate', 'Echo', 'Flanger'],
        1,
        'Echo plays the sound again and again, more quietly each time.',
      ],
      [
        'Which one makes a sound seem to be in a big room?',
        ['Reverb', 'Gate', 'Phaser'],
        0,
        'Reverb copies the way sound bounces off walls.',
      ],
    ],
    done: ['I can describe four effects in my own words.', 'I chose two favourites.'],
    sources: ['djuced-manual', 'hercules-manual', 'djuced-tutorials'],
  }),
  defineLesson('11.2', {
    objective: 'Choose an effect from the controller and set how strong it is.',
    minutes: 10,
    why: 'A small amount of the right effect sounds professional. A large amount of anything sounds like a mistake.',
    explanation: [
      'The FX ON button switches the first effect on and off. SHIFT with FX ON moves to the next effect.',
      'DEPTH and BEAT are the two knobs beside it. The Hercules manual says that DEPTH sets the strength and BEAT sets the length of the effect’s cycle.',
      'Turn each knob and watch the effects panel, so that you see exactly what it changes.',
    ],
    terms: ['fx', 'beat'],
    controls: [
      ['effects', 'FX ON, DEPTH and BEAT, above the jog wheel.'],
      ['shift', 'With FX ON, chooses the next effect.'],
    ],
    djuced: [
      'The effects panel',
      'The name of the active effect is shown in the rack.',
      'Watch which knob on screen moves when you turn DEPTH or BEAT.',
    ],
    demo: [
      'Here is a DJ setting an echo:',
      'The effect is off. The DJ sets DEPTH low.',
      'FX ON. A light echo appears.',
      'The DJ turns BEAT until the echo falls in time with the kick drum.',
      'The DJ raises DEPTH a little, then switches it off.',
    ],
    video: VIDEOS.effects,
    tracks: 1,
    setup: 'Play one track with the effects panel visible.',
    safety: 'Start with DEPTH low.',
    steps: [
      'Use SHIFT and FX ON to step through the effects until you reach an echo.',
      'Switch it on and raise DEPTH slowly from low to high.',
      'Set it low again. Turn BEAT and listen to the rhythm change.',
      'Find the smallest amount that you can still hear clearly.',
      'Switch it off.',
    ],
    hear: 'Repeats that fit the beat, and the point at which the effect starts to take over.',
    mistakes: [
      ['Switching an effect on with DEPTH already high.', 'Set it low first, then switch on.'],
      [
        'The knob seems to do nothing.',
        'Check on screen that the effect is active and that you are using the right deck.',
      ],
    ],
    quiz: [
      [
        'How do you choose the next effect from the controller?',
        ['SHIFT and FX ON', 'SHIFT and CUE', 'Press the browser knob'],
        0,
        'SHIFT changes the job of the FX ON button.',
      ],
      [
        'What should you do before switching an effect on?',
        ['Turn up MASTER', 'Press SYNC', 'Set it to a low amount'],
        2,
        'You can always add more.',
      ],
    ],
    done: ['I chose an echo without using the mouse.', 'I found the smallest useful amount.'],
    note: 'The DJUCED page describes these two knobs in slightly different words from the Hercules manual, so go by what moves on your screen.',
    sources: ['hercules-manual', 'djuced-mk2', 'djuced-manual'],
  }),
  defineLesson('11.3', {
    objective: 'Blend an effect with the original sound using dry/wet.',
    minutes: 10,
    why: 'Dry/wet decides whether the crowd hears your track with a touch of effect, or only the effect.',
    explanation: [
      'Dry means the original sound. Wet means the sound of the effect.',
      'Fully left is completely dry, so you hear no effect. Fully right is completely wet.',
      'Around a quarter to a half is a good place for an effect that supports the music.',
    ],
    terms: ['dry-wet', 'fx'],
    controls: [
      ['effects', 'Turn DEPTH and BEAT one at a time. See which one moves Dry/Wet on your screen.'],
    ],
    djuced: [
      'The Dry/Wet knob in the effects rack',
      'You can also turn it with the mouse.',
      'Double-check it before you switch an effect on.',
    ],
    demo: [
      'Here is a slow build:',
      'Dry/Wet is fully left, and a reverb is switched on. Nothing changes.',
      'Over four bars, the DJ turns it to the middle. The track drifts away.',
      'On the "one", the DJ turns it back to the left. The track snaps into focus.',
    ],
    tracks: 1,
    setup: 'Choose a reverb. Set Dry/Wet fully left.',
    steps: [
      'Switch the effect on and confirm that nothing has changed.',
      'Turn Dry/Wet slowly to the right over eight bars.',
      'Return to the left on the "one" of the next phrase.',
      'Do the same with an echo.',
      'Decide the highest setting that you would use in front of people.',
    ],
    hear: 'The original track fading behind the effect, then coming back.',
    mistakes: [
      ['Losing the beat.', 'At fully wet, the drums may vanish. Come back before the next phrase.'],
      [
        'Switching the effect off suddenly while it is wet.',
        'Turn it back to dry first, so that the change is smooth.',
      ],
    ],
    quiz: [
      [
        'Dry/Wet is fully left. What do you hear?',
        ['Only the effect', 'Only the original track', 'Silence'],
        1,
        'Left is dry, which means no effect.',
      ],
      [
        'What is a sensible setting for a supporting effect?',
        ['Between a quarter and a half', 'Always fully right', 'It must be exactly 100%'],
        0,
        'The music stays clear while the effect adds colour.',
      ],
    ],
    done: [
      'I brought an effect in and out without a jump.',
      'I know which knob moves Dry/Wet on my controller.',
    ],
    sources: ['djuced-mk2', 'djuced-manual', 'hercules-manual'],
  }),
  defineLesson('11.4', {
    objective: 'Use the filter to help one track leave and another arrive.',
    minutes: 12,
    why: 'A filter transition is quick to learn and forgiving, because it removes sound where tracks would clash.',
    explanation: [
      'Turn the filter to the right on the track that is leaving. Its bass goes first, which makes room for the new one.',
      'You can also start the new track with its filter turned right, then open it slowly to the centre.',
      'Do not filter both tracks heavily at the same time, or the music loses its body.',
    ],
    terms: ['filter', 'low', 'phrase'],
    controls: [
      ['filter', 'One hand on each deck’s knob.'],
      ['channel-fader', 'Close the old track once it is thin.'],
      ['effects', 'Optional: a light echo as the old track leaves.'],
    ],
    djuced: [
      'The filter knob in each mixer column',
      'Check that it is set to the plain filter and not a Filter FX.',
    ],
    demo: [
      'Here is a 16-bar filter transition:',
      'Bar 1: Deck B comes in with its filter turned to the right.',
      'Bars 1 to 8: Deck B opens towards the centre.',
      'Bars 5 to 8: Deck A begins to turn right, so its bass leaves.',
      'Bar 9: Deck B is fully open and has the bass.',
      'Bars 9 to 16: Deck A thins out, and its fader closes.',
    ],
    video: VIDEOS.eqFilter,
    tracks: 2,
    setup: 'Match your practice pair, starting Deck B on a phrase.',
    steps: [
      'Practise the filter movement on one deck, landing in the centre on a "one".',
      'Make the 16-bar transition above.',
      'Repeat it without looking at the screen.',
      'Compare it with a bass swap. Which suits this pair better?',
    ],
    hear: 'One track shrinking to a whisper as the other grows to full size.',
    mistakes: [
      [
        'Forgetting to reset the filter on the old deck.',
        'Return it to the centre as soon as its fader is down.',
      ],
      [
        'Both tracks lose their bass for a long time.',
        'Plan the moment when the bass moves across.',
      ],
    ],
    quiz: [
      [
        'Which way do you turn the filter on the track that is leaving to make room for the new bass?',
        ['Left', 'Right', 'Keep it central'],
        1,
        'Right removes the low sounds.',
      ],
      [
        'The old track has gone. What is left to do?',
        ['Reset its filter', 'Turn on an effect', 'Raise its gain'],
        0,
        'Otherwise the next track you load there will sound thin.',
      ],
    ],
    done: ['I made a filter transition over 16 bars.', 'Both filters ended in the centre.'],
    sources: ['djuced-mk2', 'hercules-manual', 'djuced-tutorials'],
  }),
  defineLesson('11.5', {
    objective: 'Make a slow, controlled baby scratch with the jog wheel.',
    minutes: 15,
    why: 'Scratching trains your hands and your timing, even if you never use it in a set.',
    explanation: [
      'With Vinyl mode on, touching the top of the jog wheel takes hold of the track. Moving it plays the sound forwards or backwards.',
      'A baby scratch is the simplest kind: forward, back, forward, back, in time with a beat. The crossfader does not move.',
      'Slip mode lets the track carry on silently while you scratch. When you let go, the music is where it would have been.',
    ],
    terms: ['jog-wheel', 'platter', 'cue'],
    controls: [
      ['jog-wheel', 'Rest your index finger lightly on the top.'],
      ['slip', 'Press it for Slip. SHIFT with it switches Vinyl mode.'],
      ['cue', 'Set the start of your scratch sound here.'],
      ['shift', 'Hold it. If SLIP lights up, Vinyl mode is on.'],
    ],
    djuced: ['The large waveform', 'Watch it move back and forth across the start of the sound.'],
    demo: [
      'Here is a baby scratch in time:',
      'The cue point sits at the start of a short, sharp sound.',
      'Beat 1: push forward.',
      'Beat 2: pull back.',
      'Beat 3: forward. Beat 4: back.',
      'Each movement is small, and it returns to the same place.',
    ],
    video: VIDEOS.scratching,
    tracks: 2,
    setup:
      'Play a slow, simple beat on Deck A. On Deck B, set a cue point at the start of a short vocal or snare sound, and check that Vinyl mode is on.',
    safety:
      'Use a light touch. Pressing hard does not improve the sound, and it can strain your wrist.',
    steps: [
      'With Deck B paused on the sound, move the wheel forward and back slowly.',
      'Do one movement on each beat of Deck A for one minute.',
      'Double the speed only when it stays in time.',
      'Try it on Deck B while it plays, with SLIP on, then let go.',
      'Swap hands.',
    ],
    hear: 'A clear "wicka" with every movement the same length and on the beat.',
    mistakes: [
      ['Making large, fast movements.', 'Use a few centimetres at most, and slow down.'],
      ['The top only bends the speed.', 'Vinyl mode is off. Hold SHIFT and press SLIP.'],
      ['Drifting away from the sound.', 'Return to the cue point and start again.'],
    ],
    quiz: [
      [
        'Which part of the jog wheel do you touch to scratch?',
        ['The top', 'The outer ring', 'Neither'],
        0,
        'The top takes hold of the track in Vinyl mode.',
      ],
      [
        'What does Slip do?',
        [
          'Makes the wheel slippery',
          'Speeds the track up',
          'Keeps the track moving in the background',
        ],
        2,
        'When you let go, you are back in time with the song.',
      ],
    ],
    done: [
      'I kept a baby scratch in time for one minute.',
      'I can check whether Vinyl mode is on.',
    ],
    sources: ['hercules-manual', 'djuced-mk2', 'djuced-tutorials'],
  }),
  defineLesson('11.6', {
    objective: 'Decide when to use an effect or a scratch, and when to leave the music alone.',
    minutes: 10,
    why: 'Knowing when to do nothing is a real DJ skill.',
    explanation: [
      'Ask three questions first. Is this the right moment? Does it suit the track? Do I know how it will end?',
      'Good moments are the last bar of a phrase, the end of a breakdown and the exit of a track.',
      'Poor moments are in the middle of a vocal line, and while the drop is already doing the work.',
    ],
    terms: ['phrase', 'drop', 'fx'],
    controls: [
      ['effects', 'Set it up before you need it.'],
      ['filter', 'Often all that you need.'],
      ['pads', 'Keep them in HOT CUE unless you have a plan.'],
    ],
    djuced: ['The waveform', 'Use it to see the next phrase change, and plan one effect for it.'],
    demo: [
      'Here are the same four minutes from two DJs:',
      'DJ one uses nine effects. The song is hard to follow.',
      'DJ two uses one echo, on the last word of the vocal before the next track arrives.',
      'People remember the second one.',
    ],
    tracks: 2,
    setup: 'Prepare a transition between your main practice pair.',
    steps: [
      'Make the transition with no effects at all.',
      'Make it again with exactly one effect, in the last bar before the change.',
      'Make it a third time and use as many as you like.',
      'Record or remember all three. Which would you want to hear again?',
    ],
    hear: 'Whether the effect draws attention to the music or away from it.',
    mistakes: [
      [
        'Using an effect because you are nervous.',
        'Take your hands off the controller for eight bars.',
      ],
      [
        'Not knowing how to end it.',
        'Plan the end first. The "one" of the next phrase is nearly always right.',
      ],
    ],
    quiz: [
      [
        'Where does an effect usually fit best?',
        ['In the last bar of a phrase', 'Over the whole track', 'In the middle of a vocal line'],
        0,
        'It leads the ear into the change.',
      ],
      [
        'The drop sounds great by itself. What do you add?',
        ['An echo', 'Nothing', 'A gate and a flanger'],
        1,
        'Let the music do its work.',
      ],
    ],
    done: [
      'I compared three versions of the same transition.',
      'I can explain why I would use or skip an effect.',
    ],
    sources: ['djuced-manual', 'hercules-manual', 'djuced-tutorials'],
  }),
];
