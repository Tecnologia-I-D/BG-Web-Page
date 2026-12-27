import { Suspense } from 'react';
import App from './App';
import ErrorBoundary from './components/ui/ErrorBoundary';
import Logo from './components/ui/Logo';

function Loader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-noche">
      <Logo className="animate-pulse" />
    </div>
  );
}

/**
 * Árbol común al cliente (main.tsx) y al prerender (entry-server.tsx). Debe ser
 * idéntico en ambos lados para que la hidratación coincida con el HTML del build.
 */
export default function Root() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<Loader />}>
        <App />
      </Suspense>
    </ErrorBoundary>
  );
}
