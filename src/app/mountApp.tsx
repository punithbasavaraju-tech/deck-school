import { type ReactNode, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AppCrash } from '../components/ui/AppCrash';
import { ErrorBoundary } from '../components/ui/ErrorBoundary';
import '../styles/global.css';

export function mountApp(app: ReactNode) {
  const root = document.getElementById('root');
  if (!root) throw new Error('DECK SCHOOL could not start: #root is missing from the page.');

  createRoot(root).render(
    <StrictMode>
      <ErrorBoundary fallback={() => <AppCrash />}>{app}</ErrorBoundary>
    </StrictMode>,
  );
}
