import { describe, expect, it } from 'vitest';
import { MAX_PRACTICE_TRACKS } from '../config/product';
import { CONTROLS, findControl } from './controls';
import { findTerm, GLOSSARY } from './glossary';
import { LESSON_CONTENT } from './lessons';
import { findLesson, LESSONS, MODULES } from './modules';
import { findPart } from '../features/controller-guide/layout';
import { pictureSteps } from '../features/controller-guide/readStep';
import { SESSIONS } from './sessions';
import { SOURCES } from './sources';

const unique = (ids: readonly string[]) => new Set(ids).size === ids.length;

describe('lesson content', () => {
  it('covers every lesson in the course, once each and in order', () => {
    const written = LESSON_CONTENT.map((content) => content.lessonId);
    expect(written).toEqual(LESSONS.map((lesson) => lesson.id));
  });

  it.each(LESSON_CONTENT.map((content) => [content.lessonId, content] as const))(
    '%s is complete and refers only to things that exist',
    (_, content) => {
      expect(content.estimatedMinutes).toBeGreaterThan(0);
      expect(content.controls.every(({ controlId }) => findControl(controlId))).toBe(true);
      expect(unique(content.controls.map(({ controlId }) => controlId))).toBe(true);
      expect(content.termIds.every(findTerm)).toBe(true);
      expect(content.prerequisites.every(findLesson)).toBe(true);
      const sourceIds = SOURCES.map((source) => source.id);
      expect(content.sourceIds.every((id) => sourceIds.includes(id))).toBe(true);

      for (const list of [
        content.explanation,
        content.termIds,
        content.controls,
        content.djuced.details,
        content.demonstration.steps,
        content.practice.steps,
        content.mistakes,
        content.quiz,
        content.completion,
        content.sourceIds,
      ]) {
        expect(list.length).toBeGreaterThan(0);
      }
    },
  );

  it('never asks for more than four practice tracks', () => {
    for (const { practice } of LESSON_CONTENT) {
      expect(practice.tracks).toBeLessThanOrEqual(MAX_PRACTICE_TRACKS);
    }
  });

  it('gives every question a unique id, distinct options and a real answer', () => {
    const questions = LESSON_CONTENT.flatMap((content) => content.quiz);
    expect(unique(questions.map((question) => question.id))).toBe(true);
    for (const question of questions) {
      if (question.kind === 'order') {
        expect(question.items.length).toBeGreaterThan(2);
        expect(unique(question.items)).toBe(true);
      } else if (question.kind === 'control') {
        expect(question.parts.map(findPart)).not.toContain(undefined);
      } else {
        expect(unique(question.options)).toBe(true);
        expect(question.options[question.answer]).toBeDefined();
        if (question.kind === 'scenario') expect(question.situation).toBeTruthy();
      }
    }
  });

  it('asks something other than a plain choice in every lesson, in three different ways', () => {
    const kinds = LESSON_CONTENT.map(({ quiz }) => quiz.at(-1)?.kind);
    expect(new Set(kinds)).toEqual(new Set(['scenario', 'order', 'control']));
  });
});

describe('practice sessions', () => {
  it('has one for every module, in course order', () => {
    expect(SESSIONS.map(({ moduleId }) => moduleId)).toEqual(MODULES.map(({ id }) => id));
    expect(unique(SESSIONS.map(({ id }) => id))).toBe(true);
  });

  it.each(SESSIONS)('$id has results to check and pictures of real controls', (session) => {
    expect(session.tracks).toBeLessThanOrEqual(MAX_PRACTICE_TRACKS);
    expect(session.results.length).toBeGreaterThan(1);
    const lit = pictureSteps(session.id, session.steps).flatMap(({ highlights }) => highlights);
    expect(lit.length).toBeGreaterThan(0);
    for (const { partId } of lit) expect(findPart(partId), partId).toBeDefined();
  });
});

describe('reference lists', () => {
  it('has unique ids and an alphabetical glossary', () => {
    expect(unique(CONTROLS.map((control) => control.id))).toBe(true);
    expect(unique(GLOSSARY.map((entry) => entry.id))).toBe(true);
    const terms = GLOSSARY.map((entry) => entry.term);
    expect(terms).toEqual([...terms].sort((a, b) => a.localeCompare(b)));
  });
});
