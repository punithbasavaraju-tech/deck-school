import { type ComponentType, type ReactNode, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AppCrash } from '../components/ui/AppCrash';
import { ErrorBoundary } from '../components/ui/ErrorBoundary';
import '../styles/global.css';
import { AppRoutes } from './AppRoutes';

export function mountApp(Router: ComponentType<{ children?: ReactNode }>) {
  const root = document.getElementById('root');
  if (!root) throw new Error('DECK SCHOOL could not start: #root is missing from the page.');

  createRoot(root).render(
    <StrictMode>
      <ErrorBoundary fallback={() => <AppCrash />}>
        <Router>
          <AppRoutes />
        </Router>
      </ErrorBoundary>
    </StrictMode>,
  );
}
