import { Ellipsis } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { isNavItemActive, NAV_ITEMS, type NavItem } from '../../app/navigation';
import styles from './PhoneNavigation.module.css';

const BAR_ITEMS = NAV_ITEMS.filter((item) => item.onPhoneBar);
const MORE_ITEMS = NAV_ITEMS.filter((item) => !item.onPhoneBar);

export function PhoneNavigation() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const moreButtonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const moreIsCurrent = MORE_ITEMS.some((item) => isNavItemActive(item, pathname));

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      moreButtonRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  const renderLink = (item: NavItem, label: string) => (
    <li key={item.id}>
      <Link
        to={item.path}
        className={styles.item}
        aria-current={isNavItemActive(item, pathname) ? 'page' : undefined}
        onClick={() => {
          setOpen(false);
        }}
      >
        <item.icon aria-hidden="true" size={22} />
        <span>{label}</span>
      </Link>
    </li>
  );

  return (
    <nav ref={navRef} className={styles.nav} aria-label="Phone">
      <ul className={styles.bar}>
        {BAR_ITEMS.map((item) => renderLink(item, item.shortLabel))}
        <li>
          <button
            ref={moreButtonRef}
            type="button"
            className={styles.item}
            aria-expanded={open}
            aria-controls={menuId}
            data-current={moreIsCurrent || undefined}
            onClick={() => {
              setOpen((wasOpen) => !wasOpen);
            }}
          >
            <Ellipsis aria-hidden="true" size={22} />
            <span>More</span>
          </button>
        </li>
      </ul>
      <ul id={menuId} className={styles.menu} hidden={!open}>
        {MORE_ITEMS.map((item) => renderLink(item, item.label))}
      </ul>
    </nav>
  );
}
