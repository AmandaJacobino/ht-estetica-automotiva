import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/** Catches render errors and shows a recoverable fallback UI */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('ErrorBoundary caught:', error, info.componentStack);
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="section" role="alert">
          <h1 className="title">Algo deu errado</h1>
          <p>Não foi possível carregar a página. Tente recarregar ou volte em alguns instantes.</p>
          <p>
            <button type="button" className="button" onClick={() => window.location.reload()}>
              Recarregar página
            </button>
          </p>
        </div>
      );
    }

    return this.props.children;
  }
}
