import { PageHeader } from '../../components/ui/PageHeader';
import type { UpcomingContent } from './upcoming';
import styles from './UpcomingPage.module.css';

export function UpcomingPage({ title, intro, planned, milestone }: UpcomingContent) {
  return (
    <>
      <PageHeader title={title} intro={intro} />
      <section className={styles.panel} aria-labelledby="planned-heading">
        <h2 id="planned-heading">Not built yet</h2>
        <p>Planned for Milestone {milestone}:</p>
        <ul>
          {planned.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
