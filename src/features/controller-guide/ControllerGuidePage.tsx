import { useEffect, useId, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { PageHeader } from '../../components/ui/PageHeader';
import { entryForPart, findGuideEntry, type GuideEntry } from '../../content/controlGuide';
import { CONTROLS } from '../../content/controls';
import { NotFoundPage } from '../not-found/NotFoundPage';
import { ControlDetail } from './ControlDetail';
import styles from './ControllerGuidePage.module.css';
import { DiagramPicker } from './DiagramPicker';
import { FindControlGame } from './FindControlGame';
import { GuideIndex } from './GuideIndex';
import { GuideSearch } from './GuideSearch';
import type { Deck, Part } from './layout';
import { partsOfEntry } from './partsOfEntry';
import { shuffle } from './shuffle';
import { type View, viewOfEntry } from './views';

const GAME_ROUNDS = 6;

export function ControllerGuidePage() {
  const { controlId } = useParams();
  const navigate = useNavigate();
  const entry = findGuideEntry(controlId);
  const [view, setView] = useState<View>(entry ? viewOfEntry(entry) : 'left');
  const [deck, setDeck] = useState<Deck>('A');
  const [gameControls] = useState(() => shuffle(CONTROLS.map(({ id }) => id)));
  const [jumps, setJumps] = useState(0);
  const pictureRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLElement>(null);
  const headingId = useId();

  // A choice from a list shows the drawing and moves the reader to the answer.
  useEffect(() => {
    if (jumps === 0) return;
    pictureRef.current?.scrollIntoView();
    detailRef.current?.focus({ preventScroll: true });
  }, [jumps]);

  if (controlId && !entry) return <NotFoundPage />;

  function open(next: GuideEntry) {
    // Replacing keeps Back as one step out of the guide, however many controls were opened.
    void navigate(`/controller/${next.id}`, { replace: true });
  }

  function choose(next: GuideEntry) {
    setDeck('A');
    setView(viewOfEntry(next));
    setJumps(jumps + 1);
    open(next);
  }

  function pick(part: Part | undefined) {
    const next = part && entryForPart(part);
    if (!next) return;
    if (part.deck) setDeck(part.deck);
    open(next);
  }

  return (
    <>
      <PageHeader
        title="Controller guide"
        intro="Tap any control on the drawing to learn what it does."
        {...(entry && { tabTitle: entry.title })}
      />
      <GuideSearch onChoose={choose} />

      <div className={styles.guide} ref={pictureRef}>
        <div className={styles.drawing}>
          <DiagramPicker
            view={view}
            onView={setView}
            highlights={entry ? partsOfEntry(entry, deck).map((partId) => ({ partId })) : []}
            hint="Tap a control to learn what it does."
            onPick={pick}
          />
          <div className={styles.answer} role="status">
            {entry && (
              <>
                <p>
                  <strong>{entry.title}</strong> {entry.does}
                </p>
                <button
                  type="button"
                  className="button buttonQuiet"
                  onClick={() => {
                    detailRef.current?.scrollIntoView();
                    detailRef.current?.focus({ preventScroll: true });
                  }}
                >
                  More
                </button>
              </>
            )}
          </div>
        </div>
        <section
          ref={detailRef}
          className={styles.detail}
          tabIndex={-1}
          aria-labelledby={headingId}
        >
          {entry ? (
            <ControlDetail entry={entry} headingId={headingId} onChoose={choose} />
          ) : (
            <>
              <h2 id={headingId}>Nothing chosen yet</h2>
              <p>
                Tap a button, knob or fader. You will see what it does, when to use it, what SHIFT
                changes and which lessons teach it.
              </p>
            </>
          )}
        </section>
      </div>

      <section className={styles.section} aria-labelledby={`${headingId}-all`}>
        <h2 id={`${headingId}-all`}>All controls</h2>
        <GuideIndex current={entry} onChoose={choose} />
      </section>

      <section className={styles.section} aria-labelledby={`${headingId}-game`}>
        <h2 id={`${headingId}-game`}>Test yourself</h2>
        <FindControlGame controlIds={gameControls} limit={GAME_ROUNDS} />
      </section>
    </>
  );
}
