import { Route, Routes } from 'react-router';
import { AppShell } from '../components/layout/AppShell';
import { LearningPathPage } from '../features/curriculum/LearningPathPage';
import { LessonPage } from '../features/lesson/LessonPage';
import { ModulePage } from '../features/curriculum/ModulePage';
import { GlossaryPage } from '../features/glossary/GlossaryPage';
import { DashboardPage } from '../features/dashboard/DashboardPage';
import { NotFoundPage } from '../features/not-found/NotFoundPage';
import { PracticeLibraryPage } from '../features/practice-library/PracticeLibraryPage';
import { UpcomingPage } from '../features/placeholders/UpcomingPage';
import { UPCOMING } from '../features/placeholders/upcoming';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<DashboardPage />} />
        <Route path="learn" element={<LearningPathPage />} />
        <Route path="learn/:moduleId" element={<ModulePage />} />
        <Route path="lesson/:lessonId" element={<LessonPage />} />
        <Route path="controller" element={<UpcomingPage {...UPCOMING.controller} />} />
        <Route path="controller/:controlId" element={<UpcomingPage {...UPCOMING.controller} />} />
        <Route path="practice-library" element={<PracticeLibraryPage />} />
        <Route path="practice" element={<UpcomingPage {...UPCOMING.practice} />} />
        <Route path="glossary" element={<GlossaryPage />} />
        <Route path="settings" element={<UpcomingPage {...UPCOMING.settings} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
