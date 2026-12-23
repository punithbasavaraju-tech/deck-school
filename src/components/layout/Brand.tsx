import { Link } from 'react-router';
import styles from './Brand.module.css';

export function Brand() {
  return (
    <Link to="/" className={styles.brand} aria-label="DECK SCHOOL, go to the dashboard">
      <span>DECK</span> <span className={styles.school}>SCHOOL</span>
    </Link>
  );
}
