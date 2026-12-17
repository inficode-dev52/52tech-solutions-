import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected rendering error occurred.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('52 Tech Solutions render boundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-canvas px-6 py-16 text-center text-ink">
          <div className="max-w-md space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-8">
            <div className="font-mono text-xs font-medium text-accent">
              52 TECH SOLUTIONS
            </div>
            <h1 className="font-display text-2xl font-semibold text-ink">
              Unable to display this view
            </h1>
            <p className="text-sm text-slate-600">{this.state.message}</p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="min-h-[42px] rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-white hover:bg-cta"
              >
                Reload Page
              </button>
              <a
                href="/"
                className="inline-flex min-h-[42px] items-center rounded-lg border border-slate-300 bg-canvas px-4 py-2 text-xs font-semibold text-ink hover:border-slate-400"
              >
                Return Home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
