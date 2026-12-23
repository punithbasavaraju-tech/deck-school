import type { QuizQuestion } from '../types/lesson';

type Draft = QuizQuestion extends infer Question
  ? Question extends QuizQuestion
    ? Omit<Question, 'id'>
    : never
  : never;

/** Tap the right part of the drawing. Parts are ids from the drawing, separated by spaces. */
const find = (prompt: string, parts: string, explanation: string): Draft => ({
  kind: 'control',
  prompt,
  parts: parts.split(' '),
  explanation,
});

/** Put the items in order. They are written here in the right order. */
const order = (prompt: string, items: readonly string[], explanation: string): Draft => ({
  kind: 'order',
  prompt,
  items,
  explanation,
});

/** A situation, and what to do about it. */
const scene = (
  situation: string,
  options: readonly string[],
  answer: number,
  explanation: string,
): Draft => ({
  kind: 'scenario',
  situation,
  prompt: 'What do you do?',
  options,
  answer,
  explanation,
});

/** One question per lesson that is more than a choice of words. Keys are lesson numbers. */
const DRAFTS: Readonly<Record<string, Draft>> = {
  '1.1': find(
    'Your speakers need a cable. Tap where it goes.',
    'speakers',
    'The two RCA sockets on the back send the sound to your speakers.',
  ),
  '1.2': find(
    'Tap the button that starts Deck B.',
    'B.play',
    'Deck B is on the right, and its play button is at the bottom left of the deck.',
  ),
  '1.3': find(
    'Too much bass on Deck A. Tap the knob that fixes it.',
    'A.low',
    'LOW controls the bass and the kick drum.',
  ),
  '1.4': find(
    'Tap the part that nudges Deck A without stopping it.',
    'A.jogRing',
    'The outer ring nudges. The top stops the track while you touch it.',
  ),
  '1.5': find(
    'Your headphones are too loud. Tap the knob to turn down.',
    'phonesVolume',
    'HEADPHONES changes only your headphones. MASTER changes the speakers.',
  ),
  '1.6': order(
    'Set up safely. What comes first?',
    [
      'Connect the speaker cables with the speakers off',
      'Connect the USB cable',
      'Open DJUCED',
      'Turn the speakers on',
      'Raise MASTER slowly',
    ],
    'Speakers go on last, so no click or pop reaches them.',
  ),
  '2.1': scene(
    'You turn a knob on the controller and nothing moves in DJUCED.',
    ['Check the USB cable', 'Turn MASTER up', 'Press SYNC'],
    0,
    'If nothing on screen follows your hands, check the connection first.',
  ),
  '2.2': order(
    'Load a track without a surprise.',
    [
      'Lower the channel fader',
      'Select the track with the browser knob',
      'Press LOAD',
      'Press play',
      'Raise the channel fader',
    ],
    'With the fader down first, the room never hears an accident.',
  ),
  '2.3': scene(
    'The small waveform shows that only a short piece of the track is left.',
    ['Wait for silence', 'Get the next track playing now', 'Turn the volume up'],
    1,
    'The small waveform shows the whole track, so it warns you when time is short.',
  ),
  '2.4': find(
    'Tap the control that moves through your list of music.',
    'browser',
    'Turn the browser knob to move, and press it to open a folder.',
  ),
  '2.5': find(
    'Tap the button that sends the full mix to your headphones.',
    'masterPhones',
    'The MASTER button in the centre does this. The deck buttons send one deck.',
  ),
  '2.6': scene(
    'You move a song to another folder. Its playlist entry no longer plays.',
    ['Add the song again from its new folder', 'Buy the song again', 'Press SYNC'],
    0,
    'A playlist only remembers where the file was, so DJUCED needs the new place.',
  ),

  '3.1': scene(
    'You lose the beat while tapping along.',
    [
      'Tap faster until it fits',
      'Stop, listen for the kick drum, and start again',
      'Skip the song',
    ],
    1,
    'The kick drum gives the beat back to you.',
  ),
  '3.2': order(
    'You want to join in on the "one". Put it in order.',
    [
      'Listen for a big change',
      'Call that beat "one"',
      'Count 2, 3, 4',
      'Say "one" again as the next group starts',
    ],
    'Big changes usually land on a "one", so they are a good place to start.',
  ),
  '3.3': order(
    'From shortest to longest.',
    ['One beat', 'One bar', 'A phrase of eight bars', 'The whole track'],
    'Four beats make a bar, and several bars make a phrase.',
  ),
  '3.4': order(
    'Find the BPM by ear.',
    ['Start the track', 'Start a 15-second timer', 'Count the beats', 'Multiply the count by four'],
    'Fifteen seconds is a quarter of a minute, so you multiply by four.',
  ),
  '3.5': scene(
    'You counted 16 bars and nothing changed in the music.',
    ['The song is broken', 'Keep counting and listen for the next change', 'Press CUE'],
    1,
    'Phrases have common lengths but no fixed rule. Your ears decide.',
  ),
  '3.6': order(
    'The parts of a typical dance track.',
    ['Intro', 'Breakdown', 'Drop', 'Outro'],
    'Many tracks follow this order, with other parts in between.',
  ),
  '4.1': scene(
    'You love a song, but its drums speed up and slow down.',
    ['Use it in your first four tracks', 'Leave it for later', 'Play it twice as loud'],
    1,
    'A steady beat makes learning much easier. The song can wait.',
  ),
  '4.2': order(
    'Get music into DJUCED.',
    [
      'Put the files in a folder that stays in place',
      'Import the folder',
      'Look for the tracks in All Songs',
      'Play each one to test it',
    ],
    'DJUCED remembers where files are, so the folder comes first.',
  ),
  '4.3': scene(
    'DJUCED shows 62 BPM for a track that sounds like normal house music.',
    ['Double it: the track is about 124', 'Speed it up with the fader', 'Delete the track'],
    0,
    'Software sometimes counts every second beat. Your ears tell you which number is right.',
  ),
  '4.4': scene(
    'The grid lines sit a little after every kick drum, all through the track.',
    ['The BPM is wrong', 'Move the whole grid so that its start is on a kick', 'Turn on Slip'],
    1,
    'The spacing is right, so only the start of the grid needs to move.',
  ),
  '4.5': order(
    'Put these in an order that builds up.',
    [
      'A calm track, energy 2',
      'A warm track, energy 3',
      'A strong track, energy 4',
      'A huge track, energy 5',
    ],
    'Rising one step at a time feels natural to a crowd.',
  ),
  '4.6': find(
    'Tap the button that shows suggestions for the next track.',
    'assistant',
    'ASSISTANT opens a list of ideas. You still make the choice.',
  ),

  '5.1': scene(
    'You pressed play a little late, after the "one".',
    ['Leave it', 'Go back to the start and try the next "one"', 'Turn the volume up'],
    1,
    'The other track keeps going, so there is always another "one".',
  ),
  '5.2': find(
    'Deck A is playing. Tap the button that stops it and goes back to your marker.',
    'A.cue',
    'CUE returns to the cue point and stops there.',
  ),
  '5.3': order(
    'Set a cue point on the first kick.',
    [
      'Pause near the first kick',
      'Turn the jog wheel to the front edge of the kick',
      'Press CUE to set the point',
      'Press play to test it',
    ],
    'Test it every time. A cue that is a little early leaves a gap.',
  ),
  '5.4': find(
    'Tap the button that puts the pads of Deck A in Hot Cue mode.',
    'A.mode1',
    'HOT CUE is mode 1. Pads then save and play places in the track.',
  ),
  '5.5': order(
    'Find and save the first "one".',
    [
      'Listen for the first strong kick',
      'Count from it in fours',
      'Check that a later change lands on "one"',
      'Save the first beat on pad 1',
    ],
    'The check in the middle saves you from a "one" that is really a "three".',
  ),
  '5.6': order(
    'Prepare the next track.',
    [
      'Lower its channel fader',
      'Load the track',
      'Press its headphone button',
      'Set the cue point and the gain',
    ],
    'The room hears nothing until you raise the fader.',
  ),

  '6.1': find(
    'The speeds match, but Deck B is out of position. Tap the part to use.',
    'B.jogRing',
    'The outer ring moves the position. The tempo fader sets the speed.',
  ),
  '6.2': find(
    'Deck B is too fast for good. Tap the control that sets its speed.',
    'B.tempo',
    'Move the tempo fader up to slow the track down.',
  ),
  '6.3': scene(
    'You try to nudge, and the track stops with a scratching sound.',
    ['You touched the top. Use the outer ring', 'The cable is loose', 'Turn SYNC on'],
    0,
    'With Vinyl mode on, the top holds the track like a hand on a record.',
  ),
  '6.4': find(
    'Tap the button that switches the red arrows on.',
    'guide',
    'BEATMATCH GUIDE is in the middle of the controller.',
  ),
  '6.5': order(
    'Fix a double hit.',
    [
      'Listen for the gap between the two kicks',
      'Nudge the ring a little',
      'Listen again',
      'Go the other way if the gap grew',
    ],
    'Small move, then listen. Your ears tell you if the guess was right.',
  ),
  '6.6': scene(
    'You matched by ear, and after 20 seconds the kicks sound double again.',
    ['Nudge, then change the tempo fader very slightly', 'Start both tracks again', 'Turn LOW up'],
    0,
    'The nudge repairs the position. The small fader move stops it from drifting again.',
  ),
  '6.7': order(
    'Beatmatch by hand.',
    [
      'Set the same BPM with the tempo fader',
      'Start the track on the "one"',
      'Nudge until the kicks are one',
      'Keep listening for drift',
    ],
    'Speed first, then position, then attention.',
  ),
  '7.1': find(
    'Deck B should slowly appear in the mix. Tap the control to raise.',
    'B.volume',
    'The channel fader sets how loud one deck is.',
  ),
  '7.2': find(
    'Tap the control that cuts from Deck A to Deck B in one move.',
    'crossfader',
    'The crossfader moves between the two decks.',
  ),
  '7.3': find(
    'Deck A is quiet although its fader is fully up. Tap the knob to raise.',
    'A.gain',
    'GAIN sets the strength of the track before the fader.',
  ),
  '7.4': find(
    'Tap the lights that warn you when the sound is too strong.',
    'meters',
    'Green is good. Red means that you should lower something.',
  ),
  '7.5': order(
    'The sound is harsh. Check from the track to the room.',
    ['The deck gain', 'The EQ knobs', 'The channel fader', 'The master level'],
    'This is the path the sound takes, so you find the cause where it starts.',
  ),
  '7.6': order(
    'Three things to listen to in one mix.',
    ['The new track alone in your headphones', 'Both decks in your headphones', 'The master'],
    'First prepare, then match, then check what the room hears.',
  ),

  '8.1': order(
    'From the deepest sound to the brightest.',
    ['Kick drum and bass', 'Voice and melody', 'Hi-hats and cymbals'],
    'These are LOW, MID and HIGH.',
  ),
  '8.2': scene(
    'Deck A and Deck B both play full bass, and the sound is muddy.',
    ['Turn LOW up on both', 'Turn LOW down on the new track', 'Turn HIGH up'],
    1,
    'One bass at a time keeps the mix clear.',
  ),
  '8.3': find(
    'Two voices clash. Tap the knob that lowers the voice on Deck B.',
    'B.mid',
    'Most voices sit in MID.',
  ),
  '8.4': order(
    'Make a bass swap.',
    [
      'Bring Deck B in with LOW turned down',
      'Wait for the "one" of a new phrase',
      'Turn LOW down on Deck A and up on Deck B together',
      'Fade Deck A out',
    ],
    'The swap lands on the "one", so it sounds planned.',
  ),
  '8.5': find(
    'One knob can thin out Deck A by taking its bass away. Tap it.',
    'A.filter',
    'Turn FILTER right to remove the bass, or left to remove the bright sounds.',
  ),
  '8.6': scene(
    'After a few EQ boosts, the master is in the red.',
    ['Return the knobs to the centre', 'Turn the speakers down', 'Boost LOW as well'],
    0,
    'Boosts add level. Going back to the centre removes the cause.',
  ),
  '9.1': order(
    'Repair a mix that sounds wrong. What matters first?',
    [
      'The beats are together',
      'The phrases start together',
      'Only one bass is up',
      'The levels match',
    ],
    'Without matched beats, nothing else can sound good.',
  ),
  '9.2': scene(
    'The next phrase starts in four beats, and Deck B is not ready.',
    ['Start it anyway', 'Wait for the phrase after that', 'Stop Deck A'],
    1,
    'A phrase comes round again soon. A bad start stays in the mix.',
  ),
  '9.3': order(
    'An intro-to-outro mix.',
    ['The outro of Deck A begins', 'Start Deck B on the "one"', 'Swap the bass', 'Fade Deck A out'],
    'The simple parts of both tracks overlap, so nothing clashes.',
  ),
  '9.4': scene(
    'You are halfway through a long blend, and you hear the kicks start to separate.',
    ['Nudge the ring of the quieter deck', 'Press CUE', 'Move the crossfader quickly'],
    0,
    'A small nudge on the quieter deck is hard for the room to hear.',
  ),
  '9.5': order(
    'A clean cut.',
    [
      'Match the beats in your headphones',
      'Count to the end of the phrase',
      'Move the crossfader on the "one"',
      'Reset the old deck',
    ],
    'All the work is done before the cut. The cut itself is one move.',
  ),
  '9.6': scene(
    'The room is full of energy, and your next track is very calm.',
    [
      'Choose another strong track for now',
      'Play the calm one louder',
      'Stop the music for a moment',
    ],
    0,
    'A sudden fall in energy empties a dance floor. Come down in steps.',
  ),
  '9.7': order(
    'Rescue a clashing mix.',
    [
      'Lower the incoming track',
      'Match it again in your headphones',
      'Wait for a "one"',
      'Bring it back in',
    ],
    'The room hears one clean track while you repair the other.',
  ),

  '10.1': find(
    'Tap the button to hold when you want modes 5 to 8 on Deck A.',
    'A.shift',
    'Hold SHIFT and press a mode button. The button flashes.',
  ),
  '10.2': scene(
    'The intro is too short for your mix, and pad 1 holds the first beat.',
    ['Press pad 1 on a "one" to play the intro again', 'Slow the track down', 'Delete the hot cue'],
    0,
    'Jumping back on a "one" repeats the intro without a break in the beat.',
  ),
  '10.3': find(
    'Tap the button that lets Deck A leave a normal loop.',
    'A.loopOn',
    'Press loop ON, and the track plays on.',
  ),
  '10.4': order(
    'Use the Slicer.',
    ['Start a loop', 'Press SLICER', 'Hold pads in time', 'Press HOT CUE to go back'],
    'The Slicer cuts up a loop, so the loop comes first.',
  ),
  '10.5': find(
    'Tap the button that puts short sounds on the pads of Deck A.',
    'A.mode4',
    'SAMPLER is mode 4.',
  ),
  '10.6': order(
    'Open Toneplay and play a tune.',
    [
      'Press the hot cue to use',
      'Hold SHIFT and press HOT CUE',
      'Press pad 1 for the original pitch',
      'Try pads 2 to 4 for higher notes',
    ],
    'Toneplay plays the last hot cue you used.',
  ),
  '10.7': scene(
    'You left Pad FX, but the track still echoes.',
    ['An effect is still on. Go back and switch it off', 'Turn GAIN up', 'Load the track again'],
    0,
    'Effects stay on when you change the mode. Always check before you leave.',
  ),
  '10.8': scene(
    'You want to practise the same drum pattern again and again.',
    ['Slicer', 'Slicer Loop', 'Sampler'],
    1,
    'In Slicer Loop the loop stays in place, so each pad keeps its slice.',
  ),
  '10.9': find(
    'You are in Beat Jump on Deck A. Tap the pad that jumps eight beats forward.',
    'A.pad8',
    'Even pads go forward, and pad 8 makes the longest jump.',
  ),
  '11.1': scene(
    'You want the last word of a song to repeat and fade away.',
    ['Echo', 'Reverb', 'Filter'],
    0,
    'Echo repeats the sound, quieter each time.',
  ),
  '11.2': find(
    'Tap the button that switches the effect of Deck A on.',
    'A.fxOn',
    'FX ON is above the jog wheel. With SHIFT it chooses the next effect.',
  ),
  '11.3': order(
    'Bring an effect in without a jump.',
    [
      'Set the amount to its lowest',
      'Switch the effect on',
      'Raise the amount slowly',
      'Bring it back down',
      'Switch the effect off',
    ],
    'Low before on, and low before off. Then nobody hears a switch.',
  ),
  '11.4': scene(
    'The filter transition is over, but Deck A sounds thin when you load the next track.',
    ['Return its FILTER to the centre', 'Turn GAIN up', 'Turn MASTER up'],
    0,
    'The filter stays where you left it, so reset it after every mix.',
  ),
  '11.5': find(
    'Tap the part of Deck A that you touch to scratch.',
    'A.jogTop',
    'The top holds and moves the track. The outer ring only nudges.',
  ),
  '11.6': scene(
    'You used an echo on the last three transitions.',
    ['Use it again, louder', 'Leave the next transition clean', 'Add reverb as well'],
    1,
    'An effect is special only when it is rare.',
  ),
  '12.1': order(
    'Plan a set.',
    [
      'Choose four tracks',
      'Put them in order',
      'Mark where each one starts and ends',
      'Practise each transition',
    ],
    'Each step needs the one before it.',
  ),
  '12.2': order(
    'A simple shape for four tracks.',
    ['Start calm', 'Build up', 'Reach the strongest moment', 'Bring it to a close'],
    'The high point comes near the end but not at the very end.',
  ),
  '12.3': scene(
    'You miss your planned exit point.',
    ['Stop the track', 'Use your backup exit', 'Start the set again'],
    1,
    'That is why your plan has a second exit.',
  ),
  '12.4': find(
    'Your first beats are on pad 1. Tap the pad that starts Deck B there.',
    'B.pad1',
    'The same place on the same pad, for every track.',
  ),
  '12.5': order(
    'Straight after each transition.',
    [
      'Reset the EQ and filter of the old deck',
      'Load the next track',
      'Prepare it in your headphones',
      'Wait for the exit point',
    ],
    'Reset first, or the next track starts with the wrong sound.',
  ),
  '12.6': order(
    'Record your set.',
    [
      'Make a short test recording',
      'Listen to the test',
      'Record the whole set',
      'Listen and write down times',
    ],
    'A test takes a minute and can save a ten-minute take.',
  ),
  '12.7': scene(
    'On the recording, both vocals sing at once during the second mix.',
    ['Start the next track in a part without vocals', 'Turn everything up', 'Use more echo'],
    0,
    'Two voices clash. Choose a start point where only one of them sings.',
  ),
  '12.8': order(
    'A whole transition, from start to end.',
    [
      'Prepare the track in your headphones',
      'Match the speed and the beats',
      'Bring it in on a new phrase',
      'Swap the bass',
      'Fade the old track out and reset its deck',
    ],
    'This is everything you have learned, in one move.',
  ),
};

export function extraQuestion(lessonId: string): QuizQuestion | undefined {
  const key = lessonId.replace('lesson-', '');
  const draft = DRAFTS[key.replace('-', '.')];
  return draft && { ...draft, id: `q-${key}-x` };
}
