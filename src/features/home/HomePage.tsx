import { Link } from 'react-router';
import { NAV_ITEMS } from '../../app/navigation';
import { PageHeader } from '../../components/ui/PageHeader';
import { MAX_PRACTICE_TRACKS, PRODUCT } from '../../config/product';
import styles from './HomePage.module.css';

const SETUP = [
  { term: 'Controller', detail: PRODUCT.controller },
  { term: 'Software', detail: PRODUCT.software },
  { term: 'Computer', detail: PRODUCT.computer },
  { term: 'Practice tracks', detail: `Up to ${String(MAX_PRACTICE_TRACKS)} at a time` },
];

export function HomePage() {
  return (
    <>
      <PageHeader
        title={PRODUCT.tagline}
        intro="Learn your controller and DJUCED together, starting from zero."
      />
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
        <p className={styles.note}>
          DECK SCHOOL is a learning companion. You practise in DJUCED on your own controller and
          tick off what you have done. The app does not control DJUCED or read your controller.
        </p>
      </section>
      <section className={styles.section} aria-labelledby="explore-heading">
        <h2 id="explore-heading">Look around</h2>
        <ul className={styles.links}>
          {NAV_ITEMS.filter((item) => item.path !== '/').map((item) => (
            <li key={item.id}>
              <Link to={item.path}>
                <item.icon aria-hidden="true" size={22} />
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
