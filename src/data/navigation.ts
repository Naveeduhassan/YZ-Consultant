import type { AppRoute } from '../lib/router';

export interface NavItem {
  label: string;
  href: string;
  route: AppRoute;
  id: string;
}

export const navigationItems: NavItem[] = [
  { id: 'home', label: 'Home', href: '/', route: '/' },
  { id: 'about', label: 'About', href: '/about', route: '/about' },
  { id: 'destinations', label: 'Destinations', href: '/destinations', route: '/destinations' },
  { id: 'services', label: 'Services', href: '/services', route: '/services' },
  { id: 'process', label: 'Our Process', href: '/process', route: '/process' },
  { id: 'contact', label: 'Contact', href: '/contact', route: '/contact' },
];
