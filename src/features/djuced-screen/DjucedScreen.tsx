import styles from './DjucedScreen.module.css';
import type { Region } from './regions';

interface Area {
  region: Region;
  x: number;
  y: number;
  w: number;
  h: number;
}

const AREAS: readonly Area[] = [
  { region: 'top bar', x: 8, y: 8, w: 784, h: 34 },
  { region: 'large waveforms', x: 8, y: 50, w: 784, h: 84 },
  { region: 'deck headings', x: 8, y: 142, w: 292, h: 38 },
  { region: 'deck headings', x: 500, y: 142, w: 292, h: 38 },
  { region: 'small waveforms', x: 8, y: 184, w: 292, h: 26 },
  { region: 'small waveforms', x: 500, y: 184, w: 292, h: 26 },
  { region: 'decks', x: 8, y: 142, w: 292, h: 186 },
  { region: 'decks', x: 500, y: 142, w: 292, h: 186 },
  { region: 'pads', x: 152, y: 236, w: 140, h: 66 },
  { region: 'pads', x: 508, y: 236, w: 140, h: 66 },
  { region: 'mixer', x: 308, y: 142, w: 184, h: 186 },
  { region: 'sources', x: 8, y: 336, w: 170, h: 156 },
  { region: 'search box', x: 186, y: 336, w: 606, h: 28 },
  { region: 'track list', x: 186, y: 370, w: 606, h: 122 },
];

/** A made-up waveform: loud and quiet blocks with a beat on top. */
function wave(x: number, y: number, w: number, h: number, step: number, seed: number): string {
  let path = '';
  for (let i = 0; i * step < w; i += 1) {
    const block = 0.45 + 0.4 * Math.abs(Math.sin(i / 23 + seed));
    const beat = i % 6 === 0 ? 1 : 0.35 + 0.3 * Math.abs(Math.sin(i * 1.7 + seed));
    const size = Math.max(2, h * block * beat);
    path += `M${String(x + i * step)} ${String(y - size / 2)}v${String(size)}`;
  }
  return path;
}

function DeckPicture({ x, name, mirrored }: { x: number; name: string; mirrored?: boolean }) {
  const jogX = x + (mirrored ? 220 : 72);
  const padX = x + (mirrored ? 12 : 148);
  return (
    <>
      <rect className={styles.panel} x={x} y={142} width={292} height={186} rx={6} />
      <text className={styles.title} x={x + 10} y={158}>
        Track on Deck {name}
      </text>
      <text className={styles.small} x={x + 10} y={173}>
        02:14 left
      </text>
      <text className={styles.title} x={x + 282} y={166} textAnchor="end">
        124.0 BPM
      </text>
      <path className={styles.wave} d={wave(x + 8, 197, 276, 22, 4, mirrored ? 2 : 0)} />
      <circle className={styles.line} cx={jogX} cy={268} r={44} />
      <path className={styles.playhead} d={`M${String(jogX)} 228v18`} />
      {Array.from({ length: 8 }, (_, pad) => (
        <rect
          key={pad}
          className={styles.block}
          x={padX + (pad % 4) * 33}
          y={240 + Math.floor(pad / 4) * 30}
          width={28}
          height={24}
          rx={3}
        />
      ))}
      <text className={styles.small} x={padX} y={318}>
        CUE ▶ SYNC
      </text>
    </>
  );
}

/** Our own simplified drawing of DJUCED's two-deck view. It is not a screenshot. */
export function DjucedScreen({ lit }: { lit: readonly Region[] }) {
  const areas = AREAS.filter(({ region }) => lit.includes(region));
  return (
    <figure className={styles.figure}>
      <svg
        viewBox="0 0 800 500"
        role="img"
        aria-label={`Simplified drawing of the DJUCED window${
          lit.length > 0 ? ` with the ${lit.join(' and the ')} lit` : ''
        }.`}
      >
        <rect className={styles.window} width={800} height={500} rx={10} />
        <rect className={styles.panel} x={8} y={8} width={784} height={34} rx={6} />
        <text className={styles.title} x={20} y={30}>
          ☰ Layout ▾
        </text>
        <text className={styles.title} x={780} y={30} textAnchor="end">
          Mixer&ensp;FX&ensp;Record&ensp;⚙
        </text>
        <rect className={styles.panel} x={8} y={50} width={784} height={84} rx={6} />
        <path className={styles.wave} d={wave(14, 71, 772, 34, 7, 0)} />
        <path className={styles.waveB} d={wave(14, 113, 772, 34, 7, 2)} />
        <path className={styles.playhead} d="M400 52v80" />
        <DeckPicture x={8} name="A" />
        <DeckPicture x={500} name="B" mirrored />
        <rect className={styles.panel} x={308} y={142} width={184} height={186} rx={6} />
        {['HI', 'MID', 'LOW', 'FILTER'].map((name, row) => (
          <g key={name}>
            <circle className={styles.line} cx={342} cy={164 + row * 26} r={9} />
            <circle className={styles.line} cx={458} cy={164 + row * 26} r={9} />
            <text className={styles.small} x={400} y={168 + row * 26} textAnchor="middle">
              {name}
            </text>
          </g>
        ))}
        <path className={styles.line} d="M342 258v40M458 258v40M350 314h100" />
        <path className={styles.knobs} d="M332 270h20M448 280h20M400 305v18" />
        <path className={styles.meter} d="M392 298v-32M408 298v-26" />
        <rect className={styles.panel} x={8} y={336} width={170} height={156} rx={6} />
        {['Explorer', 'Playlists', '  All Songs', '  My practice', 'Recording'].map((name, row) => (
          <text key={name} className={styles.list} x={20} y={360 + row * 27} xmlSpace="preserve">
            {name}
          </text>
        ))}
        <rect className={styles.panel} x={186} y={336} width={606} height={28} rx={6} />
        <text className={styles.list} x={198} y={355}>
          🔍 Search
        </text>
        <rect className={styles.panel} x={186} y={370} width={606} height={122} rx={6} />
        {[
          'Title',
          'Practice track 1',
          'Practice track 2',
          'Practice track 3',
          'Practice track 4',
        ].map((name, row) => (
          <g key={name} className={row === 0 ? styles.heading : undefined}>
            <text className={styles.list} x={198} y={389 + row * 23}>
              {name}
            </text>
            <text className={styles.list} x={610} y={389 + row * 23}>
              {row === 0 ? 'BPM' : 122 + row}
            </text>
            <text className={styles.list} x={710} y={389 + row * 23}>
              {row === 0 ? 'Time' : `4:${String(10 + row * 7)}`}
            </text>
          </g>
        ))}
        {areas.map((area) => (
          <rect
            key={`${area.region}-${String(area.x)}`}
            className={styles.lit}
            x={area.x}
            y={area.y}
            width={area.w}
            height={area.h}
            rx={8}
          />
        ))}
      </svg>
      <figcaption>
        A simplified drawing. Your screen has more on it
        {lit.length > 0 && (
          <>
            . Look at the <strong>{lit.join(' and the ')}</strong>
          </>
        )}
        .
      </figcaption>
    </figure>
  );
}
