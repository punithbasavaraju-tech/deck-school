import { type ReactNode, useId } from 'react';
import styles from './LessonSection.module.css';

interface Props {
  step: number;
  title: string;
  children: ReactNode;
}

export function LessonSection({ step, title, children }: Props) {
  const headingId = useId();
  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <h2 id={headingId}>
        <span className={styles.step}>
          <span className="visuallyHidden">Step </span>
          {step}
        </span>{' '}
        {title}
      </h2>
      <div className={styles.content}>{children}</div>
    </section>
  );
}
