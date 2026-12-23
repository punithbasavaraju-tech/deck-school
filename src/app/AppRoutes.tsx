import { Route, Routes } from 'react-router';
import { AppShell } from '../components/layout/AppShell';
import { HomePage } from '../features/home/HomePage';
import { NotFoundPage } from '../features/not-found/NotFoundPage';
import { UpcomingPage } from '../features/placeholders/UpcomingPage';
import { UPCOMING } from '../features/placeholders/upcoming';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route path="learn" element={<UpcomingPage {...UPCOMING.learn} />} />
        <Route path="learn/:moduleId" element={<UpcomingPage {...UPCOMING.module} />} />
        <Route path="lesson/:lessonId" element={<UpcomingPage {...UPCOMING.lesson} />} />
        <Route path="controller" element={<UpcomingPage {...UPCOMING.controller} />} />
        <Route path="controller/:controlId" element={<UpcomingPage {...UPCOMING.controller} />} />
        <Route path="practice-library" element={<UpcomingPage {...UPCOMING.library} />} />
        <Route path="practice" element={<UpcomingPage {...UPCOMING.practice} />} />
        <Route path="glossary" element={<UpcomingPage {...UPCOMING.glossary} />} />
        <Route path="settings" element={<UpcomingPage {...UPCOMING.settings} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
