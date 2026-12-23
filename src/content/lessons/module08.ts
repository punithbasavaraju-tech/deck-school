import { VIDEOS } from '../videos';
import { defineLesson } from './defineLesson';

export const MODULE_08 = [
  defineLesson('8.1', {
    objective: 'Tell low, middle and high sounds apart in a track.',
    minutes: 8,
    why: 'Two tracks clash when they fill the same space. You need to hear the spaces before you can share them.',
    explanation: [
      'Low sounds are the ones you feel: the kick drum and bass.',
      'Middle sounds carry most vocals, melodies and chords.',
      'High sounds are bright and crisp: hi-hats and cymbals.',
      'Most instruments spread over more than one area, so the borders are not sharp.',
    ],
    terms: ['low', 'mid', 'high', 'eq'],
    controls: [['eq', 'HIGH is at the top, then MID, then LOW, on each side of the mixer.']],
    djuced: [
      'HI, MID and LOW in the mixer',
      'Each has a small button that switches that band off completely.',
      'Waveform colours help too: red and orange are usually low.',
    ],
    demo: [
      'Here is one track with one band at a time:',
      'Only LOW: a deep thump and a rumble.',
      'Only MID: voices and synths, like a small radio.',
      'Only HIGH: ticks and hiss.',
    ],
    video: VIDEOS.eqFilter,
    tracks: 1,
    setup: 'Play a track with drums, bass and a vocal or melody. Set all EQ knobs to the centre.',
    steps: [
      'Turn MID and HIGH all the way down and listen to LOW. Return them to the centre.',
      'Turn LOW and HIGH down and listen to MID. Return them.',
      'Turn LOW and MID down and listen to HIGH. Return them.',
      'With everything centred, name one instrument in each band.',
    ],
    hear: 'A thump, then a radio-like middle, then crisp ticking.',
    mistakes: [
      ['Forgetting to return a knob.', 'Check all three before you move on.'],
      [
        'Listening on laptop speakers.',
        'They play very little bass. Use headphones or proper speakers.',
      ],
    ],
    quiz: [
      ['Where is a bass line mostly heard?', ['LOW', 'MID', 'HIGH'], 0, 'Bass is a deep sound.'],
      [
        'Where are most vocals heard?',
        ['LOW', 'HIGH', 'MID'],
        2,
        'Voices sit mainly in the middle.',
      ],
    ],
    done: ['I listened to each band alone.', 'I named an instrument in each band.'],
    sources: ['hercules-manual', 'djuced-manual'],
  }),
  defineLesson('8.2', {
    objective: 'Use the LOW knob to remove and return the bass.',
    minutes: 10,
    why: 'Bass causes most messy mixes. Controlling it is the single most useful EQ skill.',
    explanation: [
      'LOW controls the kick drum and bass. The centre leaves them unchanged, and turning left reduces them.',
      'Two bass lines at once sound muddy and push the level up. So only one track should have full bass at a time.',
      'Removing the bass makes a track lighter, but you can still hear its rhythm in the hi-hats and claps.',
    ],
    terms: ['low', 'eq', 'clipping'],
    controls: [
      ['eq', 'LOW is the lowest of the three EQ knobs.'],
      ['level-meters', 'Watch the level drop as the bass goes.'],
    ],
    djuced: ['LOW in each mixer column', 'It moves with the knob on your controller.'],
    demo: [
      'Here is the difference bass makes:',
      'Two matched tracks play with full bass. The sound is thick and unclear.',
      'The DJ turns LOW down on Deck B.',
      'At once, both tracks are easier to hear.',
    ],
    video: VIDEOS.eqFilter,
    tracks: 2,
    setup: 'Match your practice pair, with both channel faders up and all EQ centred.',
    steps: [
      'On one deck alone, turn LOW slowly to the left, then back to the centre.',
      'Play both decks with full bass and listen.',
      'Turn LOW down on Deck B and listen again.',
      'Swap: return LOW on Deck B and turn it down on Deck A.',
    ],
    hear: 'Mud with two bass lines, then clarity with one.',
    mistakes: [
      [
        'Turning LOW up for more power.',
        'It quickly causes distortion. Reduce the other track instead.',
      ],
      [
        'Leaving both tracks without bass.',
        'The music loses its weight. One track should always carry it.',
      ],
    ],
    quiz: [
      [
        'How many tracks should have full bass during a mix?',
        ['None', 'One', 'Two'],
        1,
        'One bass line at a time keeps the mix clear.',
      ],
      [
        'The mix sounds muddy. What do you try first?',
        ['Turn LOW down on one deck', 'Turn HIGH up on both', 'Speed up a deck'],
        0,
        'Clashing bass is the usual cause.',
      ],
    ],
    done: [
      'I heard the difference between one bass line and two.',
      'I can remove and return the bass without a sudden jump.',
    ],
    sources: ['djuced-mk2', 'hercules-manual', 'djuced-manual'],
  }),
  defineLesson('8.3', {
    objective: 'Use MID and HIGH to make space for vocals and hi-hats.',
    minutes: 10,
    why: 'Once the bass is clear, clashes in the middle and top are what remain.',
    explanation: [
      'MID affects vocals and melodies the most. Turn it down slightly on one track when two melodies compete.',
      'HIGH affects hi-hats and brightness. Two sets of hi-hats can sound hissy, so soften one of them.',
      'Small moves are enough. A quarter turn is often plenty.',
    ],
    terms: ['mid', 'high', 'eq'],
    controls: [['eq', 'HIGH and MID are the top two EQ knobs.']],
    djuced: [
      'HI and MID in each mixer column',
      'Compare them with the knobs on your controller as you move.',
    ],
    demo: [
      'Here is a DJ making space:',
      'Deck A has a vocal. Deck B brings in a synth melody.',
      'The two compete, so the DJ lowers MID on Deck B.',
      'The vocal is clear again.',
      'When the vocal ends, MID on Deck B returns to the centre.',
    ],
    video: VIDEOS.eqFilter,
    tracks: 2,
    setup:
      'Match your practice pair. Turn LOW down on Deck B so that the bass does not distract you.',
    steps: [
      'Lower HIGH on Deck B, then bring it back slowly. Listen to the hi-hats join.',
      'Find a part where both tracks have a melody or vocal. Lower MID on one.',
      'Find the smallest change that solves the clash.',
      'Return every knob to the centre.',
    ],
    hear: 'One track stepping back without disappearing.',
    mistakes: [
      ['Turning MID all the way down.', 'The track sounds hollow. Use less.'],
      ['Changing three knobs at once.', 'Change one, listen, then decide on the next.'],
    ],
    quiz: [
      [
        'Two melodies are fighting. Which knob helps the most?',
        ['LOW', 'MID', 'Gain'],
        1,
        'Melodies sit mostly in the middle.',
      ],
      [
        'The top of the mix sounds hissy. What do you do?',
        ['Lower HIGH on one deck', 'Raise HIGH on both', 'Lower LOW'],
        0,
        'Two sets of hi-hats add up, so soften one.',
      ],
    ],
    done: ['I fixed a clash with MID or HIGH.', 'I returned all the knobs to the centre.'],
    sources: ['djuced-mk2', 'djuced-manual'],
  }),
  defineLesson('8.4', {
    objective: 'Swap the bass from one track to the other at the start of a phrase.',
    minutes: 15,
    why: 'The bass swap is the classic move in house and techno. It makes one track take over cleanly.',
    explanation: [
      'Bring in the new track with its LOW turned down. The old track keeps the bass.',
      'At the start of a new phrase, turn LOW down on the old track and up to the centre on the new one, at the same time.',
      'Because it happens on the "one", it sounds like part of the music.',
    ],
    terms: ['low', 'phrase', 'downbeat'],
    controls: [
      ['eq', 'One hand on each LOW knob.'],
      ['channel-fader', 'Both up during the swap.'],
      ['level-meters', 'The level should stay about the same.'],
    ],
    djuced: [
      'LOW in both mixer columns, and both waveforms',
      'Use the waveforms to see the next phrase coming.',
    ],
    demo: [
      'Here is a bass swap:',
      'Deck A plays with full bass. Deck B is matched, with LOW down.',
      'Deck B rises over 16 bars.',
      'The DJ counts the last bar: 1, 2, 3, 4.',
      'On "one", both LOW knobs turn together. Deck B now has the bass.',
      'Deck A fades out over the next 16 bars.',
    ],
    video: VIDEOS.eqFilter,
    tracks: 2,
    setup:
      'Match your practice pair, starting Deck B at the start of a phrase. Turn LOW down on Deck B.',
    steps: [
      'With the music paused, practise turning both LOW knobs in opposite directions together.',
      'Bring in Deck B without bass.',
      'Swap the bass on the "one" of the next phrase.',
      'Fade out Deck A, then return its LOW to the centre.',
      'Repeat five times.',
    ],
    hear: 'The bass line changing character on the "one", with no gap and no overlap.',
    mistakes: [
      [
        'Both tracks have bass for a few beats.',
        'Turn the old one down first if you cannot do both at once.',
      ],
      ['Swapping in the middle of a phrase.', 'Count bars, and wait for the next "one".'],
      ['Leaving LOW down on the old deck.', 'Reset it before you load the next track.'],
    ],
    quiz: [
      [
        'When should you swap the bass?',
        ['At any time', 'On the "one" of a new phrase', 'During a vocal'],
        1,
        'The change then feels like part of the song.',
      ],
      [
        'The new track is coming in. Where is its LOW knob before the swap?',
        ['Turned down', 'In the centre', 'Turned up'],
        0,
        'The old track keeps the bass until the swap.',
      ],
    ],
    done: ['I made a bass swap on a phrase change.', 'I reset the EQ afterwards.'],
    sources: ['djuced-mk2', 'djuced-manual'],
  }),
  defineLesson('8.5', {
    objective: 'Use the filter to thin a track out and bring it back.',
    minutes: 10,
    why: 'The filter changes the whole character of a track with one hand.',
    explanation: [
      'The centre does nothing. Turning left removes the high sounds first, so the track seems to move into the next room. This is called a low-pass filter.',
      'Turning right removes the low sounds first, so the track becomes thin and light. This is called a high-pass filter.',
      'The further you turn, the more is removed.',
    ],
    terms: ['filter', 'low', 'high'],
    controls: [
      ['filter', 'Below the EQ knobs. Move it slowly, and always come back to the centre.'],
    ],
    djuced: [
      'The filter knob in each mixer column',
      'It can also be set to a Filter FX, which adds an extra effect. For this lesson, choose the plain filter.',
      'If the knob does something strange, hold SHIFT and press that deck’s headphone button to step through the options.',
    ],
    demo: [
      'Here is a filter used to leave a track:',
      'Deck B has taken over.',
      'The DJ slowly turns the Deck A filter to the right.',
      'Its bass goes, then its body, until only a whisper is left.',
      'The DJ closes the Deck A fader and returns the filter to the centre.',
    ],
    video: VIDEOS.eqFilter,
    tracks: 1,
    setup: 'Play one track on Deck A with the EQ centred.',
    steps: [
      'Turn the filter slowly to the left over eight bars, then back over eight bars.',
      'Do the same to the right.',
      'Try to land exactly in the centre on a "one".',
      'Compare the filter turned right with LOW turned down. How are they different?',
    ],
    hear: 'A muffled sound to the left, and a thin, bright sound to the right.',
    mistakes: [
      [
        'Leaving the filter slightly off centre.',
        'The track will sound dull or thin for no clear reason. Check it when you reset.',
      ],
      ['Using it in every mix.', 'Like any trick, it works best when it is rare.'],
    ],
    quiz: [
      [
        'Which way do you turn it to remove the bass?',
        ['Left', 'Right', 'Neither'],
        1,
        'Right removes the low sounds first.',
      ],
      [
        'A track sounds muffled, although the EQ is centred. What do you check?',
        ['The filter', 'The tempo', 'The playlist'],
        0,
        'It may be turned slightly to the left.',
      ],
    ],
    done: ['I used the filter in both directions.', 'I returned it to the centre on a "one".'],
    sources: ['hercules-manual', 'djuced-mk2', 'djuced-manual'],
  }),
  defineLesson('8.6', {
    objective: 'Shape a mix by turning things down, not up.',
    minutes: 8,
    why: 'Turning knobs up feels powerful, but it causes most distortion and harsh sound.',
    explanation: [
      'Music is already balanced by the people who made it. The centre is a good place to be.',
      'If something is hard to hear, ask what is covering it. Turn that down.',
      'After a mix, return everything to the centre so that the next track starts clean.',
    ],
    terms: ['eq', 'clipping', 'gain'],
    controls: [
      ['eq', 'Left of the centre is the safe side.'],
      ['level-meters', 'Watch them rise when you turn a knob up.'],
      ['gain', 'Do not use it to hide an EQ problem.'],
    ],
    djuced: [
      'The mixer and its level meters',
      'Check that every knob on screen points to the centre when no mix is happening.',
    ],
    demo: [
      'Here are two answers to "I can’t hear the vocal":',
      'Turning MID up on the vocal track makes it harsh, and the meter hits red.',
      'Turning MID down on the other track lets the vocal come through, with room to spare.',
    ],
    tracks: 2,
    setup: 'Match your practice pair and set everything to the centre.',
    steps: [
      'Turn LOW, MID and HIGH up on one deck, one at a time. Watch the meter each time and turn it back.',
      'Find a clash between the tracks and solve it only by turning something down.',
      'Do a complete transition without any knob going past the centre.',
      'Reset both mixer columns.',
    ],
    hear: 'A mix that stays clear and never turns harsh.',
    mistakes: [
      [
        'Boosting to make up for small speakers.',
        'Small speakers cannot play deep bass. More LOW only adds distortion.',
      ],
      ['Leaving knobs where they ended up.', 'Reset after every transition.'],
    ],
    quiz: [
      [
        'A melody is hard to hear in a mix. What is the best first move?',
        ['Raise its gain', 'Raise MASTER', 'Lower what is covering it'],
        2,
        'Making space is cleaner than adding level.',
      ],
      [
        'What should you do with the EQ after a transition?',
        ['Return it to the centre', 'Leave it', 'Turn it all up'],
        0,
        'The next track then starts with its natural sound.',
      ],
    ],
    done: ['I made a transition with only cuts.', 'I reset the EQ and filter on both decks.'],
    sources: ['djuced-mk2', 'djuced-manual'],
  }),
];
