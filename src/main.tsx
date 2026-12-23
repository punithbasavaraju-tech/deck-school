import { HashRouter } from 'react-router';
import { AppRoutes } from './app/AppRoutes';
import { mountApp } from './app/mountApp';
import { ProgressProvider } from './features/progress/ProgressProvider';
import { localProgressStorage } from './features/progress/progressStorage';

mountApp(
  <HashRouter>
    <ProgressProvider storage={localProgressStorage}>
      <AppRoutes />
    </ProgressProvider>
  </HashRouter>,
);
