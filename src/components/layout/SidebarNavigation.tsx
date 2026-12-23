import { Link, useLocation } from 'react-router';
import { isNavItemActive, NAV_ITEMS } from '../../app/navigation';
import { PRODUCT } from '../../config/product';
import { Brand } from './Brand';
import styles from './SidebarNavigation.module.css';

/** Full sidebar on laptops, compact icon rail on tablets, hidden on phones. */
export function SidebarNavigation() {
  const { pathname } = useLocation();
  return (
    <header className={styles.sidebar}>
      <Brand />
      <nav aria-label="Main">
        <ul className={styles.list}>
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <Link
                to={item.path}
                className={styles.link}
                aria-current={isNavItemActive(item, pathname) ? 'page' : undefined}
              >
                <item.icon aria-hidden="true" size={22} />
                <span className={styles.fullLabel}>{item.label}</span>
                <span className={styles.shortLabel}>{item.shortLabel}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <p className={styles.setup}>
        {PRODUCT.controller}
        <br />
        {PRODUCT.software}
      </p>
    </header>
  );
}
