import { PageHeader } from '../../components/ui/PageHeader';
import { MAX_PRACTICE_TRACKS } from '../../config/product';
import { findMixExample } from '../../content/mixExamples';
import { COURSE_TRACKS, TRACK_SECTIONS } from '../../content/tracks';
import { MixExample } from '../mix-example/MixExample';
import styles from './PracticeLibraryPage.module.css';

export function PracticeLibraryPage() {
  const tastes = findMixExample('lesson-4-1');
  return (
    <>
      <PageHeader
        title="Practice library"
        intro={`The ${String(MAX_PRACTICE_TRACKS)} tracks used in every lesson. They were made for DECK SCHOOL and fit together in any order.`}
      />
      <ol className={styles.tracks}>
        {COURSE_TRACKS.map(({ id, title, bpm, energy, sound }) => (
          <li key={id}>
            <h2>{title}</h2>
            <p>{sound}</p>
            <p>
              <strong>{bpm} BPM</strong>, energy {energy} of 5
            </p>
          </li>
        ))}
      </ol>
      <section className={styles.section} aria-labelledby="taste-heading">
        <h2 id="taste-heading">Hear them</h2>
        {tastes && <MixExample spec={tastes} />}
      </section>
      <section className={styles.section} aria-labelledby="plan-heading">
        <h2 id="plan-heading">How each track is built</h2>
        <ul>
          {TRACK_SECTIONS.map(({ name, from }) => (
            <li key={name}>
              {name}: from bar {from + 1}
            </li>
          ))}
        </ul>
        <p>Adding your own tracks in place of these arrives with milestone 5.</p>
      </section>
    </>
  );
}
