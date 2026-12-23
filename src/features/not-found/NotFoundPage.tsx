import { Link } from 'react-router';
import { PageHeader } from '../../components/ui/PageHeader';
import styles from './NotFoundPage.module.css';

export function NotFoundPage() {
  return (
    <>
      <PageHeader title="Page not found" intro="This address does not match anything in the app." />
      <Link className={`button ${styles.action ?? ''}`} to="/">
        Go to the dashboard
      </Link>
    </>
  );
}
