import { useState } from 'react';
import { MemoryRouter } from 'react-router';
import { AppRoutes } from '../../src/app/AppRoutes';
import { LESSONS } from '../../src/content/modules';
import { LibraryProvider } from '../../src/features/practice-library/LibraryProvider';
import { deviceTrackStorage } from '../../src/features/practice-library/trackStorage';
import { ProgressProvider } from '../../src/features/progress/ProgressProvider';
import {
  localProgressStorage,
  type ProgressStorage,
} from '../../src/features/progress/progressStorage';
import './preview.css';

function sample(completed: number): ProgressStorage {
  const completedLessonIds = LESSONS.slice(0, completed).map((lesson) => lesson.id);
  const currentLessonId = LESSONS[completed]?.id;
  return {
    load: () => ({ completedLessonIds, ...(currentLessonId && { currentLessonId }) }),
    save: () => true,
  };
}

const VIEWS = [
  { label: 'My own progress', storage: localProgressStorage },
  { label: 'Sample: midway learner', storage: sample(32) },
  { label: 'Sample: course finished', storage: sample(LESSONS.length) },
];

/**
 * The review copy: the real app plus a switch for sample learners, which the release
 * build does not have. It keeps its route in memory because hosted previews run in a
 * frame where the address bar cannot follow the app.
 */
export function PreviewApp() {
  const [index, setIndex] = useState(0);
  const view = VIEWS[index];
  return (
    <>
      <aside aria-label="Preview options">
        <label className="previewSwitch">
          Preview as
          <select
            value={index}
            onChange={(event) => {
              setIndex(Number(event.target.value));
            }}
          >
            {VIEWS.map(({ label }, option) => (
              <option key={label} value={option}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </aside>
      {view && (
        <MemoryRouter key={index}>
          <ProgressProvider storage={view.storage}>
            <LibraryProvider storage={deviceTrackStorage}>
              <AppRoutes />
            </LibraryProvider>
          </ProgressProvider>
        </MemoryRouter>
      )}
    </>
  );
}
