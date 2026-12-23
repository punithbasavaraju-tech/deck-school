import { Clock, Ear, ListMusic, TriangleAlert } from 'lucide-react';
import { Link } from 'react-router';
import { findExercise } from '../../content/exercises';
import { findMixExample } from '../../content/mixExamples';
import { findTerm } from '../../content/glossary';
import { findLesson } from '../../content/modules';
import { SOURCES, SOURCES_CHECKED } from '../../content/sources';
import type { LessonContent } from '../../types/lesson';
import { ControlExplorer } from '../controller-guide/ControlExplorer';
import { FindControlGame } from '../controller-guide/FindControlGame';
import { DjucedScreen } from '../djuced-screen/DjucedScreen';
import { readRegions } from '../djuced-screen/regions';
import { Exercise } from '../exercises/Exercise';
import { MixExample } from '../mix-example/MixExample';
import { FinishLesson } from './FinishLesson';
import styles from './LessonBody.module.css';
import { LessonSection } from './LessonSection';
import { QuizCard } from './QuizCard';
import { StepPlayer } from './StepPlayer';

function describeTracks(tracks: number): string {
  if (tracks === 0) return 'No music needed';
  return `Uses ${String(tracks)} practice ${tracks === 1 ? 'track' : 'tracks'}`;
}

export function LessonBody({ content }: { content: LessonContent }) {
  const terms = content.termIds.map(findTerm).filter((term) => term !== undefined);
  const prerequisites = content.prerequisites.map(findLesson).filter((item) => item !== undefined);
  const sources = SOURCES.filter((source) => content.sourceIds.includes(source.id));
  const exercise = findExercise(content.lessonId);
  const example = findMixExample(content.lessonId);
  return (
    <>
      <ul className={styles.facts}>
        <li>
          <Clock aria-hidden="true" size={18} /> About {content.estimatedMinutes} minutes
        </li>
        <li>
          <ListMusic aria-hidden="true" size={18} /> {describeTracks(content.practice.tracks)}
        </li>
        {prerequisites.map((lesson) => (
          <li key={lesson.id}>
            Best after <Link to={`/lesson/${lesson.id}`}>lesson {lesson.number}</Link>
          </li>
        ))}
      </ul>

      <LessonSection step={1} title="Learn the idea">
        <p>
          <strong>Why it matters:</strong> {content.why}
        </p>
        {content.explanation.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <details className={styles.more}>
          <summary>Words to know</summary>
          <dl className={styles.pairs}>
            {terms.map((term) => (
              <div key={term.id}>
                <dt>{term.term}</dt>
                <dd>{term.meaning}</dd>
              </div>
            ))}
          </dl>
        </details>
      </LessonSection>

      <LessonSection step={2} title="Find it on your controller">
        <ControlExplorer controls={content.controls} />
        <h3>Now find them yourself</h3>
        <FindControlGame controlIds={content.controls.map(({ controlId }) => controlId)} />
      </LessonSection>

      <LessonSection step={3} title="Find it in DJUCED">
        <p>
          <strong>Where to look:</strong> {content.djuced.location}
        </p>
        <DjucedScreen lit={readRegions(content.djuced.location)} />
        <ul>
          {content.djuced.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
      </LessonSection>

      <LessonSection step={4} title="Hear and see how it is done">
        {example && (
          <>
            <h3>Listen to it</h3>
            <MixExample spec={example} />
            <h3>Step by step</h3>
          </>
        )}
        <p>{content.demonstration.intro}</p>
        <StepPlayer lessonId={content.lessonId} steps={content.demonstration.steps} mode="watch" />
        {content.demonstration.video && (
          <p>
            <a
              className={styles.standaloneLink}
              href={content.demonstration.video.url}
              target="_blank"
              rel="noreferrer"
            >
              {content.demonstration.video.label} (opens a new tab)
            </a>
          </p>
        )}
      </LessonSection>

      <LessonSection step={5} title="Practise">
        {exercise && (
          <>
            <h3>Warm up on this screen</h3>
            <Exercise spec={exercise} />
          </>
        )}
        <h3>Now do it for real</h3>
        {content.practice.safety && (
          <p className={styles.safety}>
            <TriangleAlert aria-hidden="true" size={22} />
            <span>
              <strong>Safety first:</strong> {content.practice.safety}
            </span>
          </p>
        )}
        <p>{content.practice.setup}</p>
        {content.practice.links && (
          <ul>
            {content.practice.links.map((link) => (
              <li key={link.url}>
                <a
                  className={styles.standaloneLink}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.label} (opens a new tab)
                </a>
              </li>
            ))}
          </ul>
        )}
        <StepPlayer lessonId={content.lessonId} steps={content.practice.steps} mode="do" />
        <p className={styles.listen}>
          <Ear aria-hidden="true" size={22} />
          <span>
            <strong>What you should hear:</strong> {content.listenFor}
          </span>
        </p>
        <details className={styles.more}>
          <summary>Something not right? Common mistakes and fixes</summary>
          <dl className={styles.pairs}>
            {content.mistakes.map(({ problem, fix }) => (
              <div key={problem}>
                <dt>{problem}</dt>
                <dd>{fix}</dd>
              </div>
            ))}
          </dl>
        </details>
      </LessonSection>

      <LessonSection step={6} title="Check what you know">
        <p>Try each question as many times as you like.</p>
        {content.quiz.map((question) => (
          <QuizCard key={question.id} question={question} />
        ))}
      </LessonSection>

      <LessonSection step={7} title="Finish the lesson">
        <FinishLesson lessonId={content.lessonId} criteria={content.completion} />
      </LessonSection>

      <details className={styles.sources}>
        <summary>Sources and version notes</summary>
        <p>{content.versionNote}</p>
        <p>Checked against these official pages on {SOURCES_CHECKED}:</p>
        <ul>
          {sources.map((source) => (
            <li key={source.id}>
              <a href={source.url} target="_blank" rel="noreferrer">
                {source.title}
              </a>
            </li>
          ))}
        </ul>
      </details>
    </>
  );
}
