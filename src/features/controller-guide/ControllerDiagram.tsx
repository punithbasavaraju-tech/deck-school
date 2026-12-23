import type { KeyboardEvent, MouseEvent } from 'react';
import styles from './ControllerDiagram.module.css';
import { type Box, boxOf, frameFor, nearestPart, type Part, PARTS, WHOLE } from './layout';

export type Motion = 'up' | 'down' | 'left' | 'right' | 'clockwise' | 'counterclockwise' | 'turn';

export interface Highlight {
  partId: string;
  /** Shown in a badge beside the part. */
  badge?: string;
  motion?: Motion;
}

interface Props {
  highlights: readonly Highlight[];
  /** A sentence that says what the picture shows. */
  description: string;
  /** Defaults to a close-up of the highlighted parts. */
  frame?: Box;
  /** Makes every part a button. A tap answers with the nearest part. */
  onPick?: (part: Part | undefined) => void;
}

const MOTIONS: Record<Motion, string> = {
  up: 'M0 16V-14M-10-4 0-15 10-4',
  down: 'M0-16V14M-10 4 0 15 10 4',
  left: 'M16 0H-14M-4-10-15 0-4 10',
  right: 'M-16 0H14M4-10 15 0 4 10',
  clockwise: 'M-13 7A15 15 0 1 1 12 8M12-4V9H0',
  counterclockwise: 'M13 7A15 15 0 1 0-12 8M-12-4V9H0',
  turn: 'M-14-3A15 15 0 0 1 14-3M14-14V-2H3M14 5A15 15 0 0 1-14 5M-14 16V4H-3',
};

const MOTION_WORDS: Record<Motion, string> = {
  up: 'move up',
  down: 'move down',
  left: 'slide left',
  right: 'slide right',
  clockwise: 'turn right',
  counterclockwise: 'turn left',
  turn: 'turn',
};

const ARROWS = {
  up: 'M-9 7 0-8 9 7Z',
  down: 'M-9-7 0 8 9-7Z',
  left: 'M-9 0 8-8 6 9Z',
  right: 'M9 0-8-8-6 9Z',
};

function Face({ part }: { part: Part }) {
  switch (part.kind) {
    case 'button':
    case 'pad':
    case 'port':
      return (
        <>
          <rect
            className={styles.body}
            x={part.x}
            y={part.y}
            width={part.w}
            height={part.h}
            rx={4}
          />
          <text
            className={part.kind === 'pad' ? styles.padLabel : styles.label}
            x={part.x + part.w / 2}
            y={part.y + part.h / 2}
          >
            {part.label}
          </text>
        </>
      );
    case 'round':
      return (
        <>
          <circle className={styles.body} cx={part.x} cy={part.y} r={part.r} />
          <text
            className={styles.label}
            x={part.x}
            y={part.label === 'ON' || part.label === 'Q' ? part.y : part.y + part.r + 7}
          >
            {part.label}
          </text>
        </>
      );
    case 'knob':
      return (
        <>
          <circle className={styles.body} cx={part.x} cy={part.y} r={part.r} />
          <path
            className={styles.pointer}
            d={`M${String(part.x)} ${String(part.y - 4)}v${String(8 - part.r)}`}
          />
          <text className={styles.label} x={part.x} y={part.y + part.r + 8}>
            {part.label}
          </text>
        </>
      );
    case 'jogRing':
      return <circle className={styles.body} cx={part.x} cy={part.y} r={part.r} />;
    case 'jogTop':
      return (
        <>
          <circle className={styles.body} cx={part.x} cy={part.y} r={part.r} />
          <circle className={styles.detail} cx={part.x} cy={part.y} r={part.r * 0.52} />
          <text className={styles.deckName} x={part.x} y={part.y}>
            {part.deck}
          </text>
        </>
      );
    case 'fader': {
      const middleX = part.x + part.w / 2;
      const middleY = part.y + part.h / 2;
      return (
        <>
          <rect
            className={styles.body}
            x={part.x}
            y={part.y}
            width={part.w}
            height={part.h}
            rx={5}
          />
          <path
            className={styles.pointer}
            d={
              part.sideways
                ? `M${String(part.x + 12)} ${String(middleY)}H${String(part.x + part.w - 12)}`
                : `M${String(middleX)} ${String(part.y + 10)}V${String(part.y + part.h - 10)}`
            }
          />
          <rect
            className={styles.cap}
            x={part.sideways ? middleX - 8 : part.x + 5}
            y={part.sideways ? part.y + 5 : middleY - 8}
            width={part.sideways ? 16 : part.w - 10}
            height={part.sideways ? part.h - 10 : 16}
            rx={3}
          />
        </>
      );
    }
    case 'meter':
      return (
        <>
          <rect
            className={styles.body}
            x={part.x}
            y={part.y}
            width={part.w}
            height={part.h}
            rx={4}
          />
          {[0, 1, 2].map((column) =>
            Array.from({ length: 8 }, (_, row) => (
              <rect
                key={`${String(column)}-${String(row)}`}
                className={row === 0 ? styles.meterRed : styles.meterLight}
                x={part.x + 9 + column * 15}
                y={part.y + 7 + row * 10.5}
                width={10}
                height={7}
              />
            )),
          )}
        </>
      );
    case 'arrow':
      return (
        <path
          className={styles.body}
          d={ARROWS[part.points]}
          transform={`translate(${String(part.x)} ${String(part.y)})`}
        />
      );
  }
}

/** Says in words what is lit, so that nobody has to know the drawing. */
function nameLit(highlights: readonly Highlight[]): string {
  const lit = highlights.flatMap(({ partId, motion }) => {
    const part = PARTS.find(({ id }) => id === partId);
    return part ? [{ part, motion }] : [];
  });
  if (lit.length <= 3) {
    return lit
      .map(({ part, motion }) => (motion ? `${part.name}: ${MOTION_WORDS[motion]}` : part.name))
      .join(' · ');
  }
  const places = lit.map(({ part }) =>
    /^[AB]\./.test(part.id) ? `Deck ${part.id.slice(0, 1)}` : 'the middle',
  );
  return `${String(lit.length)} controls on ${[...new Set(places)].join(' and ')}`;
}

function insideOf(part: Part, frame: Box): boolean {
  const box = boxOf(part);
  const x = box.x + box.w / 2;
  const y = box.y + box.h / 2;
  return x > frame.x && x < frame.x + frame.w && y > frame.y && y < frame.y + frame.h;
}

function markPosition(part: Part, frame: Box): { x: number; y: number } {
  const box = boxOf(part);
  const right = box.x + box.w;
  const x = part.kind.startsWith('jog') ? part.x + ('r' in part ? part.r * 0.72 : 0) : right;
  const y = part.kind.startsWith('jog') ? part.y - ('r' in part ? part.r * 0.72 : 0) : box.y;
  const inset = frame.w * 0.035;
  return {
    x: Math.min(x, frame.x + frame.w - inset),
    y: Math.max(y, frame.y + inset),
  };
}

export function ControllerDiagram({ highlights, description, frame, onPick }: Props) {
  const view = frame ?? frameFor(highlights.map(({ partId }) => partId));
  const zoomed = view.w < WHOLE.w;
  const scale = view.w / 390;
  const lit = new Set(highlights.map(({ partId }) => partId));

  function pick(event: MouseEvent<SVGSVGElement>) {
    const area = event.currentTarget.getBoundingClientRect();
    onPick?.(
      nearestPart(
        view.x + ((event.clientX - area.left) / area.width) * view.w,
        view.y + ((event.clientY - area.top) / area.height) * view.h,
      ),
    );
  }

  return (
    <div className={styles.frame}>
      <svg
        className={styles.diagram}
        viewBox={`${String(view.x)} ${String(view.y)} ${String(view.w)} ${String(view.h)}`}
        role={onPick ? 'group' : 'img'}
        aria-label={description}
        onClick={onPick && pick}
        data-pickable={onPick ? true : undefined}
      >
        <rect className={styles.case} x={0} y={-14} width={1000} height={624} rx={18} />
        <path className={styles.divider} d="M378 14V574M622 14V574" />
        {PARTS.map((part) => (
          <g
            key={part.id}
            data-kind={part.kind}
            data-lit={lit.has(part.id) || undefined}
            {...(onPick &&
              insideOf(part, view) && {
                role: 'button',
                tabIndex: 0,
                'aria-label': part.name,
                onKeyDown: (event: KeyboardEvent) => {
                  if (event.key !== 'Enter' && event.key !== ' ') return;
                  event.preventDefault();
                  onPick(part);
                },
              })}
          >
            <Face part={part} />
          </g>
        ))}
        {highlights.map(({ partId, badge, motion }) => {
          const part = PARTS.find(({ id }) => id === partId);
          if (!part) return null;
          const mark = markPosition(part, view);
          const box = boxOf(part);
          const middle = { x: box.x + box.w / 2, y: box.y + box.h / 2 };
          return (
            <g key={partId}>
              {motion && (
                <g transform={`translate(${String(middle.x)} ${String(middle.y)})`}>
                  <circle className={styles.motionDisc} r={24} />
                  <path className={styles.motion} d={MOTIONS[motion]} />
                </g>
              )}
              {badge && (
                <g
                  transform={`translate(${String(mark.x)} ${String(mark.y)}) scale(${String(scale)})`}
                >
                  <circle className={styles.badge} r={12} />
                  <text className={styles.badgeText}>{badge}</text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
      {zoomed && !onPick && (
        <div className={styles.where}>
          <svg className={styles.locator} viewBox="-20 -34 1040 664" aria-hidden="true">
            <rect className={styles.case} x={0} y={-14} width={1000} height={624} rx={40} />
            <circle className={styles.detail} cx={194} cy={233} r={140} />
            <circle className={styles.detail} cx={806} cy={233} r={140} />
            <path className={styles.divider} d="M378 14V574M622 14V574" />
            <rect className={styles.window} x={view.x} y={view.y} width={view.w} height={view.h} />
          </svg>
          <span>{nameLit(highlights)}</span>
        </div>
      )}
    </div>
  );
}
