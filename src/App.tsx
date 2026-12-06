import { Suspense, lazy } from 'react';
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import { RouterProvider } from './components/layout/RouterProvider';
import { Navbar } from './components/navigation/Navbar';
import { SunsetAtmosphere } from './components/ui/SunsetAtmosphere';
import { useRouter } from './lib/router';
import { HomePage } from './pages/HomePage';

const Footer = lazy(() =>
  import('./components/layout/Footer').then((m) => ({ default: m.Footer })),
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })),
);
const DestinationsPage = lazy(() =>
  import('./pages/DestinationsPage').then((m) => ({ default: m.DestinationsPage })),
);
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage })),
);
const ProcessPage = lazy(() =>
  import('./pages/ProcessPage').then((m) => ({ default: m.ProcessPage })),
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })),
);

function RouteFallback() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-[#071A35] text-sm text-[#A5B0C0]">
      Loading page…
    </div>
  );
}

function ActivePage() {
  const { route } = useRouter();

  switch (route) {
    case '/about':
      return <AboutPage />;
    case '/destinations':
      return <DestinationsPage />;
    case '/services':
      return <ServicesPage />;
    case '/process':
      return <ProcessPage />;
    case '/contact':
      return <ContactPage />;
    case '/':
    default:
      return <HomePage />;
  }
}

export function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <RouterProvider>
          <div className="relative min-h-screen bg-[#071A35] text-white">
            <SunsetAtmosphere />

            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-[#C6A15B] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#071A35]"
            >
              Skip to main content
            </a>

            <Navbar />

            <main id="main-content" className="relative z-10">
              <Suspense fallback={<RouteFallback />}>
                <ActivePage />
              </Suspense>
            </main>

            <Suspense fallback={<div className="min-h-[260px] bg-[#071A35]" aria-hidden="true" />}>
              <Footer />
            </Suspense>
          </div>
        </RouterProvider>
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;
