import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('React error boundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 px-6">
          <div className="max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-soft">
            <h2 className="text-xl font-semibold text-navy-950">Something went wrong</h2>
            <p className="mt-3 text-sm text-slate-600">
              The app hit an unexpected error. Please refresh the page or return home.
            </p>
            <a href="/" className="btn-primary mt-6 inline-flex">
              Go home
            </a>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
