import { describe, expect, it } from 'vitest';
import { CONTROLS } from '../../content/controls';
import { LESSON_CONTENT } from '../../content/lessons';
import { findSession } from '../../content/sessions';
import { STEP_PICTURES } from '../../content/stepPictures';
import { findPart, frameFor, nearestPart, PARTS, WHOLE } from './layout';
import { pictureSteps, readStep } from './readStep';

const parts = (text: string) =>
  readStep(text).highlights.map(({ partId, motion }) => (motion ? `${partId}:${motion}` : partId));

describe('readStep', () => {
  it.each([
    ['Press the right LOAD button.', ['B.load']],
    ['Slowly raise the Deck B channel fader.', ['B.volume:up']],
    ['Turn LOW down and listen to HIGH.', ['A.low:counterclockwise', 'A.high']],
    ['Turn the outer ring gently clockwise.', ['A.jogRing:clockwise']],
    ['Press pads 2 to 4.', ['A.pad2', 'A.pad3', 'A.pad4']],
    ['Hold SHIFT and press CUE.', ['A.shift', 'A.cue']],
    ['Slide the crossfader fully left.', ['crossfader:left']],
  ])('finds the controls in "%s"', (text, expected) => {
    expect(parts(text)).toEqual(expected);
  });

  it('finds a length of time to count down', () => {
    expect(readStep('Count beats for 15 seconds.').seconds).toBe(15);
    expect(readStep('Tap the table for one minute.').seconds).toBe(60);
    expect(readStep('Press play.').seconds).toBeUndefined();
  });
});

describe('step pictures', () => {
  it('only names steps and parts that exist, and each start matches once', () => {
    for (const [lessonId, entries] of Object.entries(STEP_PICTURES)) {
      const lesson = LESSON_CONTENT.find((content) => content.lessonId === lessonId);
      const steps = [
        ...(lesson?.demonstration.steps ?? []),
        ...(lesson?.practice.steps ?? []),
        ...(findSession(lessonId)?.steps ?? []),
      ];
      for (const [start, chosen] of entries) {
        const matches = steps.filter((step) => step.startsWith(start)).length;
        expect(`${lessonId} "${start}" ${String(matches)}`).toBe(`${lessonId} "${start}" 1`);
        for (const part of chosen.split(' '))
          expect(findPart(part.split(':')[0] ?? '')).toBeDefined();
      }
    }
  });

  it('lights only real parts in every step of every lesson', () => {
    for (const { lessonId, demonstration, practice } of LESSON_CONTENT) {
      for (const steps of [demonstration.steps, practice.steps]) {
        for (const { highlights } of pictureSteps(lessonId, steps)) {
          expect(highlights.every(({ partId }) => findPart(partId))).toBe(true);
        }
      }
    }
  });
});

describe('controller layout', () => {
  it('draws every control in the content, and nothing else', () => {
    const drawn = new Set(PARTS.map((part) => part.controlId));
    expect([...drawn].sort()).toEqual(CONTROLS.map((control) => control.id).sort());
  });

  it('zooms in on one control and out for controls far apart', () => {
    expect(frameFor(['A.cue']).w).toBeLessThan(WHOLE.w / 2);
    expect(frameFor(['A.cue', 'B.tempo'])).toBe(WHOLE);
  });

  it('accepts a tap close to a small button', () => {
    expect(nearestPart(58, 520)?.id).toBe('A.cue');
    expect(nearestPart(194, 233)?.id).toBe('A.jogTop');
    expect(nearestPart(194 + 132, 233)?.id).toBe('A.jogRing');
  });
});
