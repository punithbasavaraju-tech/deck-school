type MakeEffect = (context: AudioContext, input: AudioNode, output: AudioNode) => void;

/** Repeats that fade, half a beat apart. */
export const echo: MakeEffect = (context, input, output) => {
  const delay = context.createDelay(1);
  delay.delayTime.value = 0.375;
  const feedback = context.createGain();
  feedback.gain.value = 0.5;
  input.connect(delay).connect(feedback).connect(delay);
  delay.connect(output);
};

/** A large room, made from fading noise. */
export const reverb: MakeEffect = (context, input, output) => {
  const room = context.createConvolver();
  const length = context.sampleRate * 1.8;
  const buffer = context.createBuffer(1, length, context.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) samples[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 3;
  room.buffer = buffer;
  input.connect(room).connect(output);
};

/** A slow sweep, like a jet passing. */
export const flanger: MakeEffect = (context, input, output) => {
  const delay = context.createDelay(0.05);
  delay.delayTime.value = 0.005;
  const sweep = context.createOscillator();
  sweep.frequency.value = 0.3;
  const depth = context.createGain();
  depth.gain.value = 0.004;
  sweep.connect(depth).connect(delay.delayTime);
  sweep.start();
  const feedback = context.createGain();
  feedback.gain.value = 0.6;
  input.connect(delay).connect(feedback).connect(delay);
  delay.connect(output);
  input.connect(output);
};

/** Chops the sound into short pieces, four to a beat. */
export const gate: MakeEffect = (context, input, output) => {
  const chop = context.createGain();
  chop.gain.value = 0.5;
  const pulse = context.createOscillator();
  pulse.type = 'square';
  pulse.frequency.value = 8;
  const depth = context.createGain();
  depth.gain.value = 0.5;
  pulse.connect(depth).connect(chop.gain);
  pulse.start();
  input.connect(chop).connect(output);
};
