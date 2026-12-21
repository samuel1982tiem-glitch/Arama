import { CourseLevel, Lesson } from './types';
import { LEVELS_1_TO_3 } from './curriculum-levels-1-3';
import { LEVELS_4_TO_6 } from './curriculum-levels-4-6';

export const COURSE_LEVELS: CourseLevel[] = [...LEVELS_1_TO_3, ...LEVELS_4_TO_6];

export const ALL_LESSONS: Lesson[] = COURSE_LEVELS.flatMap((level) => level.lessons);

export function getLessonById(id: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.id === id);
}

export function getLevelById(id: number): CourseLevel | undefined {
  return COURSE_LEVELS.find((l) => l.id === id);
}

export function getNextLesson(completedIds: Set<string>, unlockedMaxLevel: number): Lesson | null {
  for (const level of COURSE_LEVELS) {
    if (level.id > unlockedMaxLevel) continue;
    for (const lesson of level.lessons) {
      if (!completedIds.has(lesson.id)) {
        return lesson;
      }
    }
  }
  return ALL_LESSONS[ALL_LESSONS.length - 1] ?? null;
}
