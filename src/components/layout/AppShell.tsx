import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router';
import { ErrorBoundary } from '../ui/ErrorBoundary';
import { PageError } from '../ui/PageError';
import styles from './AppShell.module.css';
import { Brand } from './Brand';
import { PhoneNavigation } from './PhoneNavigation';
import { SidebarNavigation } from './SidebarNavigation';

export function AppShell() {
  const { pathname } = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const shownPath = useRef(pathname);

  // Move screen-reader and keyboard users to the new page, as a full page load would.
  useEffect(() => {
    if (shownPath.current === pathname) return;
    shownPath.current = pathname;
    window.scrollTo(0, 0);
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname]);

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
        <ErrorBoundary key={pathname} fallback={(reset) => <PageError onRetry={reset} />}>
          <Outlet />
        </ErrorBoundary>
      </main>
      <PhoneNavigation />
    </div>
  );
}
