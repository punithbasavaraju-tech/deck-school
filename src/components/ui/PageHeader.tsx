import { usePageTitle } from '../../hooks/usePageTitle';
import styles from './PageHeader.module.css';

interface Props {
  title: string;
  intro: string;
}

export function PageHeader({ title, intro }: Props) {
  usePageTitle(title);
  return (
    <header className={styles.header}>
      <h1>{title}</h1>
      <p>{intro}</p>
    </header>
  );
}
