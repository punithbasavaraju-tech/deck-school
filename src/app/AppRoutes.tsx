import { Route, Routes } from 'react-router';
import { AppShell } from '../components/layout/AppShell';
import { ControllerGuidePage } from '../features/controller-guide/ControllerGuidePage';
import { LearningPathPage } from '../features/curriculum/LearningPathPage';
import { LessonPage } from '../features/lesson/LessonPage';
import { ModulePage } from '../features/curriculum/ModulePage';
import { GlossaryPage } from '../features/glossary/GlossaryPage';
import { DashboardPage } from '../features/dashboard/DashboardPage';
import { NotFoundPage } from '../features/not-found/NotFoundPage';
import { PracticeLibraryPage } from '../features/practice-library/PracticeLibraryPage';
import { PracticePage } from '../features/practice/PracticePage';
import { SessionPage } from '../features/practice/SessionPage';
import { QuickQuizPage } from '../features/quiz/QuickQuizPage';
import { SettingsPage } from '../features/settings/SettingsPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<DashboardPage />} />
        <Route path="learn" element={<LearningPathPage />} />
        <Route path="learn/:moduleId" element={<ModulePage />} />
        <Route path="lesson/:lessonId" element={<LessonPage />} />
        <Route path="controller/:controlId?" element={<ControllerGuidePage />} />
        <Route path="practice-library" element={<PracticeLibraryPage />} />
        <Route path="practice" element={<PracticePage />} />
        <Route path="practice/quick-quiz" element={<QuickQuizPage />} />
        <Route path="practice/:sessionId" element={<SessionPage />} />
        <Route path="glossary" element={<GlossaryPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
