import type { LessonContent } from '../../types/lesson';
import { extraQuestion } from '../extraQuestions';
import { MODULE_01 } from './module01';
import { MODULE_02 } from './module02';
import { MODULE_03 } from './module03';
import { MODULE_04 } from './module04';
import { MODULE_05 } from './module05';
import { MODULE_06 } from './module06';
import { MODULE_07 } from './module07';
import { MODULE_08 } from './module08';
import { MODULE_09 } from './module09';
import { MODULE_10 } from './module10';
import { MODULE_11 } from './module11';
import { MODULE_12 } from './module12';

const WRITTEN: readonly LessonContent[] = [
  ...MODULE_01,
  ...MODULE_02,
  ...MODULE_03,
  ...MODULE_04,
  ...MODULE_05,
  ...MODULE_06,
  ...MODULE_07,
  ...MODULE_08,
  ...MODULE_09,
  ...MODULE_10,
  ...MODULE_11,
  ...MODULE_12,
];

export const LESSON_CONTENT: readonly LessonContent[] = WRITTEN.map((content) => {
  const extra = extraQuestion(content.lessonId);
  return extra ? { ...content, quiz: [...content.quiz, extra] } : content;
});

export function findLessonContent(lessonId: string | undefined): LessonContent | undefined {
  return LESSON_CONTENT.find((content) => content.lessonId === lessonId);
}
