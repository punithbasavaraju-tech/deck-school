import { Clock, Ear, ListMusic, TriangleAlert } from 'lucide-react';
import { Link } from 'react-router';
import { findTerm } from '../../content/glossary';
import { findLesson } from '../../content/modules';
import { SOURCES, SOURCES_CHECKED } from '../../content/sources';
import type { LessonContent } from '../../types/lesson';
import { ControllerMap } from '../controller-guide/ControllerMap';
import { FinishLesson } from './FinishLesson';
import styles from './LessonBody.module.css';
import { LessonSection } from './LessonSection';
import { QuizCard } from './QuizCard';

function describeTracks(tracks: number): string {
  if (tracks === 0) return 'No music needed';
  return `Uses ${String(tracks)} practice ${tracks === 1 ? 'track' : 'tracks'}`;
}

export function LessonBody({ content }: { content: LessonContent }) {
  const terms = content.termIds.map(findTerm).filter((term) => term !== undefined);
  const prerequisites = content.prerequisites.map(findLesson).filter((item) => item !== undefined);
  const sources = SOURCES.filter((source) => content.sourceIds.includes(source.id));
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
        <h3>Words to know</h3>
        <dl className={styles.pairs}>
          {terms.map((term) => (
            <div key={term.id}>
              <dt>{term.term}</dt>
              <dd>{term.meaning}</dd>
            </div>
          ))}
        </dl>
      </LessonSection>

      <LessonSection step={2} title="Find it on your controller">
        <ControllerMap controls={content.controls} />
      </LessonSection>

      <LessonSection step={3} title="Find it in DJUCED">
        <p>
          <strong>Where to look:</strong> {content.djuced.location}
        </p>
        <ul>
          {content.djuced.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
      </LessonSection>

      <LessonSection step={4} title="See how it is done">
        <p>{content.demonstration.intro}</p>
        <ol>
          {content.demonstration.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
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
        <ol>
          {content.practice.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className={styles.listen}>
          <Ear aria-hidden="true" size={22} />
          <span>
            <strong>What you should hear:</strong> {content.listenFor}
          </span>
        </p>
        <h3>Common mistakes</h3>
        <dl className={styles.pairs}>
          {content.mistakes.map(({ problem, fix }) => (
            <div key={problem}>
              <dt>{problem}</dt>
              <dd>{fix}</dd>
            </div>
          ))}
        </dl>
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
