import { Link } from 'react-router';
import { PageHeader } from '../../components/ui/PageHeader';
import { MAX_PRACTICE_TRACKS, PRODUCT } from '../../config/product';
import { MODULES } from '../../content/modules';
import { ModuleCard } from '../curriculum/ModuleCard';
import { useLibrary } from '../practice-library/libraryContext';
import { LibraryStatus } from '../practice-library/LibraryStatus';
import { suggestSession } from '../practice/suggestSession';
import { useProgress } from '../progress/progressContext';
import { ContinueCard } from './ContinueCard';
import styles from './DashboardPage.module.css';
import { greetingFor } from './greeting';

const SETUP = [
  { term: 'Controller', detail: PRODUCT.controller },
  { term: 'Software', detail: PRODUCT.software },
  { term: 'Computer', detail: PRODUCT.computer },
  { term: 'Practice tracks', detail: `Up to ${String(MAX_PRACTICE_TRACKS)} at a time` },
];

export function DashboardPage() {
  const { progress, saveFailed } = useProgress();
  const { slots } = useLibrary();
  const session = suggestSession(progress);
  return (
    <>
      <PageHeader
        title={`${greetingFor(new Date().getHours())}. Ready to mix?`}
        tabTitle="Dashboard"
        intro={PRODUCT.tagline}
      />
      {saveFailed && (
        <p className={styles.warning} role="status">
          Your browser is not letting DECK SCHOOL save. Your place will be lost when you close this
          page. A private window or full storage can cause this.
        </p>
      )}
      <ContinueCard progress={progress} />
      {session && (
        <p className={styles.practise}>
          Ready to practise? <Link to={`/practice/${session.id}`}>{session.title}</Link> takes about{' '}
          {session.minutes} minutes at your controller.
        </p>
      )}

      <section className={styles.section} aria-labelledby="modules-heading">
        <h2 id="modules-heading">Your {MODULES.length} modules</h2>
        <p className={styles.soft}>
          Follow the order for the best results. You can look inside any module at any time.
        </p>
        <ol className={styles.modules}>
          {MODULES.map((module) => (
            <li key={module.id}>
              <ModuleCard module={module} progress={progress} />
            </li>
          ))}
        </ol>
      </section>

      <div className={styles.section}>
        <LibraryStatus slots={slots} />
      </div>

      <section className={styles.section} aria-labelledby="setup-heading">
        <h2 id="setup-heading">What this course is made for</h2>
        <dl className={styles.setup}>
          {SETUP.map(({ term, detail }) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
        <p className={styles.soft}>
          DECK SCHOOL is a learning companion. You practise in DJUCED on your own controller and
          tick off what you have done. The app does not control DJUCED or read your controller.
        </p>
      </section>
    </>
  );
}
