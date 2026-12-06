import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { SITE_TITLE_DEFAULT } from '../../constants/seo';
import {
  RouterContext,
  type AppRoute,
  type NavigationOptions,
} from '../../lib/router';

const VALID_ROUTES: readonly AppRoute[] = [
  '/',
  '/about',
  '/destinations',
  '/services',
  '/process',
  '/contact',
];

const ROUTE_TITLES: Record<AppRoute, string> = {
  '/': SITE_TITLE_DEFAULT,
  '/about': 'About Us | YZ Consultant',
  '/destinations': 'Proposed Destinations | YZ Consultant',
  '/services': 'Advisory Services | YZ Consultant',
  '/process': 'Our Process | YZ Consultant',
  '/contact': 'Contact Us | YZ Consultant',
};

function normalizePath(pathname: string): AppRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  return (VALID_ROUTES.includes(cleaned as AppRoute) ? cleaned : '/') as AppRoute;
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/',
  );
  const [preselectedDestination, setPreselectedDestination] = useState('');

  useEffect(() => {
    document.title = ROUTE_TITLES[route];
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: AppRoute, options?: NavigationOptions) => {
    if (options?.preselectedDestination !== undefined) {
      setPreselectedDestination(options.preselectedDestination);
    }

    const normalized = normalizePath(to);
    if (typeof window !== 'undefined') {
      if (window.location.pathname !== normalized) {
        window.history.pushState({}, '', normalized);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    setRoute(normalized);
  }, []);

  return (
    <RouterContext.Provider
      value={{ route, preselectedDestination, setPreselectedDestination, navigate }}
    >
      {children}
    </RouterContext.Provider>
  );
}
