import { createContext, useContext } from 'react';

export type AppRoute =
  | '/'
  | '/about'
  | '/destinations'
  | '/services'
  | '/process'
  | '/contact';

export interface NavigationOptions {
  preselectedDestination?: string;
}

export interface RouterContextValue {
  route: AppRoute;
  preselectedDestination: string;
  setPreselectedDestination: (country: string) => void;
  navigate: (to: AppRoute, options?: NavigationOptions) => void;
}

export const RouterContext = createContext<RouterContextValue | null>(null);

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside a RouterProvider');
  }
  return ctx;
}
