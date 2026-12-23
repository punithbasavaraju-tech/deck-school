import { HashRouter } from 'react-router';
import { AppRoutes } from './app/AppRoutes';
import { mountApp } from './app/mountApp';
import { LibraryProvider } from './features/practice-library/LibraryProvider';
import { deviceTrackStorage } from './features/practice-library/trackStorage';
import { startOffline } from './features/offline/appUpdate';
import { ProgressProvider } from './features/progress/ProgressProvider';
import { localProgressStorage } from './features/progress/progressStorage';

mountApp(
  <HashRouter>
    <ProgressProvider storage={localProgressStorage}>
      <LibraryProvider storage={deviceTrackStorage}>
        <AppRoutes />
      </LibraryProvider>
    </ProgressProvider>
  </HashRouter>,
);

if (import.meta.env.PROD) void startOffline();
