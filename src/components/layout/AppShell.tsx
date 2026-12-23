import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router';
import { ErrorBoundary } from '../ui/ErrorBoundary';
import { PageError } from '../ui/PageError';
import { pageOf } from '../../app/navigation';
import styles from './AppShell.module.css';
import { Brand } from './Brand';
import { Notices } from './Notices';
import { PhoneNavigation } from './PhoneNavigation';
import { SidebarNavigation } from './SidebarNavigation';

export function AppShell() {
  const page = pageOf(useLocation().pathname);
  const mainRef = useRef<HTMLElement>(null);
  const shownPath = useRef(page);

  // Move screen-reader and keyboard users to the new page, as a full page load would.
  useEffect(() => {
    if (shownPath.current === page) return;
    shownPath.current = page;
    window.scrollTo(0, 0);
    mainRef.current?.focus({ preventScroll: true });
  }, [page]);

  return (
    <div className={styles.shell}>
      <a
        href="#main-content"
        className={styles.skipLink}
        onClick={(event) => {
          // The address after "#" belongs to the router, so move focus directly.
          event.preventDefault();
          mainRef.current?.focus();
        }}
      >
        Skip to main content
      </a>
      <SidebarNavigation />
      <header className={styles.topBar}>
        <Brand />
      </header>
      <main ref={mainRef} id="main-content" className={styles.main} tabIndex={-1}>
        <Notices />
        <ErrorBoundary key={page} fallback={(reset) => <PageError onRetry={reset} />}>
          <Outlet />
        </ErrorBoundary>
      </main>
      <PhoneNavigation />
    </div>
  );
}
