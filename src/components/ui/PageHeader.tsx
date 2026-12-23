import type { ReactNode } from 'react';
import { usePageTitle } from '../../hooks/usePageTitle';
import styles from './PageHeader.module.css';

interface Props {
  title: string;
  intro: ReactNode;
  /** Browser-tab title, when it should differ from the heading. */
  tabTitle?: string;
}

export function PageHeader({ title, intro, tabTitle = title }: Props) {
  usePageTitle(tabTitle);
  return (
    <header className={styles.header}>
      <h1>{title}</h1>
      <p>{intro}</p>
    </header>
  );
}
