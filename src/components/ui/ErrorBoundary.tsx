import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

/**
 * Captura errores de render (lo único que Suspense NO atrapa) para que un fallo
 * puntual no deje el sitio en blanco. Es una clase porque getDerivedStateFromError /
 * componentDidCatch no tienen equivalente en hooks.
 */
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('ErrorBoundary', error, info.componentStack);
  }

  render(): ReactNode {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-papel px-6 text-center">
        <p className="font-serif text-2xl font-semibold text-noche">Algo salió mal</p>
        <p className="max-w-md text-noche/70">Ocurrió un error inesperado. Recargue la página o vuelva al inicio.</p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-lg bg-dorado px-6 py-2.5 font-bold text-noche transition hover:bg-dorado/90"
          >
            Recargar
          </button>
          <a href="/" className="rounded-lg border-2 border-noche px-6 py-2.5 font-bold text-noche transition hover:border-bronce hover:text-bronce">
            Inicio
          </a>
        </div>
      </div>
    );
  }
}
