import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  error: Error | null;
}

/** Evita que un fallo de render deje la aplicación en blanco. */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Error de render no controlado', error, info.componentStack);
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    return (
      <div className="shell flex min-h-dvh flex-col items-center justify-center gap-4 py-20 text-center">
        <span className="text-4xl" aria-hidden="true">
          💥
        </span>
        <h1 className="text-2xl">Se ha roto algo por aquí</h1>
        <p className="max-w-md text-sm leading-7 text-mist-400">
          La aplicación ha encontrado un error inesperado. Recarga la página para volver a empezar.
        </p>
        <pre className="surface max-w-xl overflow-x-auto p-4 text-left font-mono text-xs text-rose-300">
          {error.message}
        </pre>
        <button type="button" className="btn-primary" onClick={() => window.location.reload()}>
          Recargar
        </button>
      </div>
    );
  }
}
