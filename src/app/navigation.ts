import {
  BookOpenText,
  GraduationCap,
  House,
  ListMusic,
  type LucideIcon,
  Settings,
  SlidersHorizontal,
  Timer,
} from 'lucide-react';

export interface NavItem {
  id: string;
  path: string;
  label: string;
  /** Used where space is tight: the tablet rail and the phone tab bar. */
  shortLabel: string;
  icon: LucideIcon;
  /** Other first path segments that belong to this section. */
  alsoActiveFor?: readonly string[];
  /** Shown directly in the phone tab bar; the rest sit under "More". */
  onPhoneBar: boolean;
}

export const NAV_ITEMS: readonly NavItem[] = [
  {
    id: 'home',
    path: '/',
    label: 'Dashboard',
    shortLabel: 'Home',
    icon: House,
    onPhoneBar: true,
  },
  {
    id: 'learn',
    path: '/learn',
    label: 'Learning path',
    shortLabel: 'Learn',
    icon: GraduationCap,
    alsoActiveFor: ['lesson'],
    onPhoneBar: true,
  },
  {
    id: 'controller',
    path: '/controller',
    label: 'Controller guide',
    shortLabel: 'Controller',
    icon: SlidersHorizontal,
    onPhoneBar: true,
  },
  {
    id: 'practice-library',
    path: '/practice-library',
    label: 'Practice library',
    shortLabel: 'Library',
    icon: ListMusic,
    onPhoneBar: true,
  },
  {
    id: 'practice',
    path: '/practice',
    label: 'Practice sessions',
    shortLabel: 'Practice',
    icon: Timer,
    onPhoneBar: false,
  },
  {
    id: 'glossary',
    path: '/glossary',
    label: 'Glossary',
    shortLabel: 'Glossary',
    icon: BookOpenText,
    onPhoneBar: false,
  },
  {
    id: 'settings',
    path: '/settings',
    label: 'Settings',
    shortLabel: 'Settings',
    icon: Settings,
    onPhoneBar: false,
  },
];

/** Compares whole path segments, so "/practice" never matches "/practice-library". */
export function isNavItemActive(item: NavItem, pathname: string): boolean {
  const segment = pathname.split('/')[1] ?? '';
  return segment === item.path.slice(1) || (item.alsoActiveFor?.includes(segment) ?? false);
}

/** The controls of the guide are one page with many addresses, so opening one keeps the reader's place. */
export function pageOf(pathname: string): string {
  return pathname.startsWith('/controller/') ? '/controller' : pathname;
}
