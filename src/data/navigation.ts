export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export const navigationItems: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'destinations', label: 'Destinations', href: '#destinations' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'process', label: 'Our Process', href: '#process' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];
