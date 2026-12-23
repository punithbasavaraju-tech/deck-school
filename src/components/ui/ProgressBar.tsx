import styles from './ProgressBar.module.css';

interface Props {
  label: string;
  percent: number;
  /** Spoken in place of the bare percentage, such as "3 of 79 lessons complete". */
  description: string;
}

export function ProgressBar({ label, percent, description }: Props) {
  return (
    <div
      className={styles.track}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      aria-valuetext={description}
    >
      <div className={styles.fill} style={{ width: `${String(percent)}%` }} />
    </div>
  );
}
