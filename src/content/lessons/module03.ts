import { VIDEOS } from '../videos';
import { defineLesson } from './defineLesson';

export const MODULE_03 = [
  defineLesson('3.1', {
    objective: 'Find the beat in a track and tap along steadily.',
    minutes: 8,
    why: 'Every mix is built on the beat. If you can feel it, you can match it.',
    explanation: [
      'The beat is the steady pulse in the music. It is what makes you nod your head.',
      'In most dance music, the kick drum plays on every beat: boom, boom, boom, boom.',
      'The beat keeps going in your head even when the drums stop for a moment.',
    ],
    terms: ['beat', 'low'],
    controls: [
      ['play', 'Start the track, then listen without touching anything.'],
      ['eq', 'Turn HIGH and MID down for a moment to hear the kick drum more clearly.'],
    ],
    djuced: [
      'The large waveform',
      'Each kick drum shows as a tall spike.',
      'The spikes are evenly spaced because the beat is steady.',
    ],
    demo: [
      'Here is how to find the beat in any track:',
      'Listen for the lowest, heaviest drum.',
      'Nod your head with it.',
      'Tap a finger each time your head goes down.',
      'Keep tapping through quiet parts.',
    ],
    video: VIDEOS.beatmatchingIntro,
    tracks: 1,
    setup: 'Load a track with a clear, steady drum on Deck A. House or techno works well.',
    steps: [
      'Play the track and tap the table on every beat for one minute.',
      'Turn HIGH and MID down and listen to the kick drum alone. Then return both to the centre.',
      'Look away from the screen and keep tapping.',
      'Keep tapping through a part with no drums. Check that you are still in time when they return.',
    ],
    hear: 'Your tap and the kick drum landing together, so they sound like one hit.',
    mistakes: [
      ['Tapping along with the melody or words.', 'Listen lower. Follow the kick drum.'],
      [
        'Tapping twice as fast.',
        'If you are tapping the hi-hat between the kicks, slow down to the kick drum.',
      ],
    ],
    quiz: [
      [
        'Which sound usually marks the beat in dance music?',
        ['The vocals', 'The kick drum', 'The cymbals'],
        1,
        'The kick drum usually lands on every beat.',
      ],
      [
        'The drums stop for a few seconds. What happens to the beat?',
        ['It carries on silently', 'It gets faster', 'It starts again from one'],
        0,
        'The pulse continues, so keep counting or tapping through the gap.',
      ],
    ],
    done: [
      'I can tap the beat for one minute without losing it.',
      'I stayed in time through a part without drums.',
    ],
    sources: ['djuced-tutorials', 'djuced-manual'],
  }),
  defineLesson('3.2', {
    objective: 'Count 1, 2, 3, 4 with the music and find the "one".',
    minutes: 10,
    why: 'Tracks sound right together when their "ones" land together, not just any two beats.',
    explanation: [
      'Beats come in groups of four. Count them out loud: 1, 2, 3, 4, then start again.',
      'The first beat of each group is the downbeat. Changes in the music usually happen there.',
      'A clap or snare often lands on 2 and 4, which helps you find where you are.',
    ],
    terms: ['beat', 'downbeat', 'bar'],
    controls: [
      ['play', 'Press it exactly on "one" to practise your timing.'],
      ['cue', 'Returns you to your starting point so that you can try again.'],
    ],
    djuced: [
      'The beatgrid on the large waveform, and the beat lights in the deck',
      'The grid lines mark each beat that DJUCED has found.',
      'Use them to check yourself after you have counted by ear.',
    ],
    demo: [
      'Here is how to find the "one":',
      'Wait for a big change, such as the bass coming in.',
      'Say "one" on the first kick of that change.',
      'Carry on: 2, 3, 4, 1, 2, 3, 4.',
      'If the next change also lands on your "one", you have it.',
    ],
    video: VIDEOS.countBeats,
    tracks: 1,
    setup: 'Use the same steady track on Deck A.',
    steps: [
      'Play from the start and count 1, 2, 3, 4 out loud for one minute.',
      'Clap only on 2 and 4.',
      'Clap only on 1.',
      'Jump to the middle of the track and find the "one" again.',
    ],
    hear: 'New sounds arriving on your "one", and a clap or snare on 2 and 4 in many tracks.',
    mistakes: [
      [
        'Starting to count on any kick drum.',
        'Wait for a clear change in the music, then start on "one".',
      ],
      ['Counting past four.', 'Go back to one after every four.'],
    ],
    quiz: [
      [
        'What is the first beat of a group of four called?',
        ['The breakdown', 'The outro', 'The downbeat'],
        2,
        'The downbeat is the "one".',
      ],
      [
        'Where do big changes in a track usually happen?',
        ['On beat 3', 'On beat 1', 'Anywhere at random'],
        1,
        'Producers normally start new parts on the downbeat.',
      ],
    ],
    done: [
      'I can count in fours for one minute.',
      'I can find the "one" from the middle of a track.',
    ],
    sources: ['djuced-tutorials', 'djuced-manual'],
  }),
  defineLesson('3.3', {
    objective: 'Count bars and recognise 4/4 time.',
    minutes: 8,
    why: 'Counting bars tells you how long you have until the music changes.',
    explanation: [
      'One group of four beats is a bar. Almost all dance music is built this way, which is called 4/4 time.',
      'To count bars, change the first number each time: 1, 2, 3, 4, then 2, 2, 3, 4, then 3, 2, 3, 4.',
      'Some music uses other patterns. A waltz has three beats in a bar, which makes it hard to mix with 4/4 music.',
    ],
    terms: ['bar', 'downbeat'],
    controls: [
      ['play', 'Start on the downbeat to make counting easier.'],
      ['pads', 'Leave them alone for now. In Module 10 you will jump by exact numbers of beats.'],
    ],
    djuced: [
      'The large waveform',
      'Zoom out until you can see several bars at once.',
      'Look for a pattern that repeats every four spikes.',
    ],
    demo: [
      'Here is a count of four bars:',
      'One, 2, 3, 4.',
      'Two, 2, 3, 4.',
      'Three, 2, 3, 4.',
      'Four, 2, 3, 4. That is 16 beats.',
    ],
    tracks: 1,
    setup: 'Use the same steady track.',
    steps: [
      'Find the "one" and count four bars out loud.',
      'Count eight bars without stopping.',
      'Raise one finger for each bar and count eight bars silently.',
      'Try the same with a second track in a different style.',
    ],
    hear: 'Small changes, such as an extra drum hit, at the end of every four or eight bars.',
    mistakes: [
      ['Losing track of which bar you are on.', 'Use your fingers. Many working DJs do.'],
      ['Mixing up beats and bars.', 'Four beats make one bar, so eight bars are 32 beats.'],
    ],
    quiz: [
      [
        'How many beats are in one bar of 4/4 music?',
        ['Four', 'Eight', 'Sixteen'],
        0,
        'The first 4 in 4/4 is the number of beats in a bar.',
      ],
      [
        'How many beats are in eight bars?',
        ['8', '16', '32'],
        2,
        'Eight bars of four beats each make 32 beats.',
      ],
    ],
    done: [
      'I can count eight bars without losing my place.',
      'I can explain the difference between a beat and a bar.',
    ],
    sources: ['djuced-tutorials', 'djuced-manual'],
  }),
  defineLesson('3.4', {
    objective: 'Work out the BPM of a track by ear and compare it with DJUCED.',
    minutes: 10,
    why: 'Two tracks with a similar BPM are much easier to mix.',
    explanation: [
      'BPM means beats per minute. A track at 120 BPM has two beats every second.',
      'Many styles have a usual range. House is often around 120 to 130, and drum and bass is often around 170 to 180.',
      'DJUCED works out the BPM for you, but it can be wrong. A common mistake is showing half or double the real speed.',
    ],
    terms: ['bpm', 'tempo-fader'],
    controls: [
      [
        'tempo-fader',
        'Move it and watch the BPM change. The green light shows the original speed.',
      ],
      ['play', 'Keep the track playing while you count.'],
    ],
    djuced: [
      'The BPM number on each deck',
      'The number changes as you move the tempo fader.',
      'In the beatgrid tools there are HALF and DOUBLE buttons for fixing a wrong result.',
    ],
    demo: [
      'Here is how to measure BPM with a phone timer:',
      'Start the track and a timer together.',
      'Count the beats for 15 seconds.',
      'Multiply by four. For example, 31 beats gives about 124 BPM.',
    ],
    tracks: 2,
    setup: 'Load a track on each deck. Cover the BPM numbers with a piece of paper.',
    steps: [
      'Count beats on the first track for 15 seconds and multiply by four.',
      'Uncover its BPM and compare. Within four is a good result.',
      'Do the same with the second track.',
      'Move a tempo fader up and down and listen to the change. Return it to the middle.',
    ],
    hear: 'The track getting slower as the tempo fader goes up, and faster as it goes down.',
    mistakes: [
      [
        'Your answer is about half or double.',
        'You may be counting every second beat, or DJUCED may be wrong. Tap along and decide which feels natural.',
      ],
      [
        'Leaving the tempo fader off centre.',
        'Return it to the middle so the green light is on before you compare numbers.',
      ],
    ],
    quiz: [
      [
        'You count 32 beats in 15 seconds. What is the BPM?',
        ['64', '128', '32'],
        1,
        '32 multiplied by four is 128.',
      ],
      [
        'Two tracks are 124 and 126 BPM. Are they easy to mix?',
        ['Yes, they are close', 'No, they must be identical', 'BPM does not matter'],
        0,
        'A small difference is easy to close with the tempo fader.',
      ],
    ],
    done: [
      'I measured the BPM of two tracks by ear.',
      'My answers were close to the numbers in DJUCED, or I know why not.',
    ],
    sources: ['djuced-manual', 'hercules-manual'],
  }),
  defineLesson('3.5', {
    objective: 'Hear when one phrase ends and the next begins.',
    minutes: 12,
    why: 'Starting a new track at the start of a phrase is one of the biggest steps from messy to smooth.',
    explanation: [
      'A phrase is a musical sentence. It is made of several bars, and something changes when a new one starts.',
      'Phrases of 8, 16 or 32 bars are common in dance music. They are habits and not rules, so always listen.',
      'Listen for a sound being added or taken away, a drum fill, or a crash cymbal.',
    ],
    terms: ['phrase', 'bar', 'downbeat'],
    controls: [
      ['play', 'Restart the track when you lose count.'],
      ['jog-wheel', 'With the track paused, hold SHIFT and turn it to jump back quickly.'],
    ],
    djuced: [
      'The small waveform',
      'Blocks of different height or colour often mark different phrases.',
      'Click just before a change to hear it again.',
    ],
    demo: [
      'Here is a typical start to a house track:',
      'Bars 1 to 8: only drums.',
      'Bar 9: a hi-hat joins. That is a new phrase.',
      'Bar 17: the bass joins. That is another.',
      'Bar 33: the vocal starts.',
    ],
    tracks: 1,
    setup: 'Choose a dance track with a clear structure. Have paper and a pen ready.',
    steps: [
      'Play from the start and count bars.',
      'Each time something changes, write down the bar number and what changed.',
      'Look at your numbers. Are the gaps mostly 8, 16 or 32 bars?',
      'Play the track again and say "now" just before each change.',
    ],
    hear: 'A small build-up or drum fill just before a phrase ends, then something new on the "one".',
    mistakes: [
      [
        'Expecting every phrase to be the same length.',
        'Some tracks add or drop a few bars. Trust what you hear over your count.',
      ],
      ['Missing small changes.', 'Listen for one instrument at a time, starting with the hi-hats.'],
    ],
    quiz: [
      [
        'What tells you a new phrase has started?',
        ['The BPM changes', 'A sound is added or taken away', 'The volume knob moves'],
        1,
        'New phrases usually bring a change in the music.',
      ],
      [
        'Are phrases always 16 bars long?',
        ['Yes, in all music', 'Yes, in DJUCED', 'No, 8, 16 and 32 are common but not fixed'],
        2,
        'They are patterns that most tracks follow, so check by ear.',
      ],
    ],
    done: [
      'I wrote down at least four phrase changes in one track.',
      'I can predict a change just before it happens.',
    ],
    sources: ['djuced-manual', 'djuced-tutorials'],
  }),
  defineLesson('3.6', {
    objective: 'Name the main parts of a track and spot good places to mix.',
    minutes: 12,
    why: 'Knowing the parts of a track tells you when to bring in the next one and when to leave it alone.',
    explanation: [
      'Most dance tracks follow a similar shape. The intro starts simply, often with drums only.',
      'The drop is where the full beat and bass arrive. The breakdown is a calmer section, and often leads to another drop.',
      'The outro winds down, again often with drums only.',
      'Intros and outros are the easiest places to mix, because there is space for another track.',
    ],
    terms: ['intro', 'drop', 'breakdown', 'outro', 'phrase'],
    controls: [
      ['play', 'Listen to a whole track once without stopping.'],
      ['jog-wheel', 'Hold SHIFT and turn it to move between sections while paused.'],
    ],
    djuced: [
      'The small waveform',
      'Intros and outros often look thinner or simpler.',
      'A breakdown is often a clear dip. A drop is a sudden tall block after it.',
    ],
    demo: [
      'Here is a map of a typical club track:',
      'Intro: drums only.',
      'Main part: bass and melody join.',
      'Breakdown: the drums drop away.',
      'Drop: everything returns.',
      'Outro: back to drums. This is where the next track comes in.',
    ],
    tracks: 2,
    setup: 'Load your two practice tracks, one on each deck.',
    steps: [
      'Look at the first waveform and guess the intro, breakdown, drop and outro.',
      'Click each section, listen, and correct your guesses.',
      'Write down the time where the outro starts.',
      'Do the same for the second track, and write down how long its intro is.',
    ],
    hear: 'Simple drums in the intro and outro, and a clear lift in energy at the drop.',
    mistakes: [
      [
        'A track has no drum intro.',
        'Radio versions often start straight away. Look for an "extended" or "club" version when you choose practice tracks.',
      ],
      ['Mixing during a vocal.', 'Two vocals at once are hard to follow. Wait for the outro.'],
    ],
    quiz: [
      [
        'Which part is usually best for bringing in the next track?',
        ['The drop', 'The outro', 'The first vocal'],
        1,
        'The outro is simple, so the new track has space.',
      ],
      [
        'The drums disappear in the middle of a track. What is this part called?',
        ['The breakdown', 'The intro', 'The bar'],
        0,
        'A breakdown is a calmer section, often before a drop.',
      ],
    ],
    done: [
      'I marked the main parts of two tracks.',
      'I know when the outro of my first track starts.',
    ],
    sources: ['djuced-manual'],
  }),
];
