'use client';

import React from 'react';

interface State { hasError: boolean; message: string; }

export class MapErrorBoundary extends React.Component<
  { children?: React.ReactNode; height?: string },
  State
> {
  constructor(props: { children?: React.ReactNode; height?: string }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: unknown): State {
    return {
      hasError: true,
      message: error instanceof Error ? error.message : String(error),
    };
  }

  componentDidCatch(error: unknown, info: React.ErrorInfo) {
    console.error('[MapErrorBoundary] Map error caught:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          className="flex items-center justify-center bg-[var(--sidebar)] border border-[var(--border)] rounded-lg"
          style={{ height: this.props.height ?? '100%', minHeight: '200px' }}
        >
          <div className="text-center p-6 max-w-xs">
            <div className="text-3xl mb-2">🗺️</div>
            <p className="font-semibold text-[var(--foreground)] mb-1">Map unavailable</p>
            <p className="text-xs text-[var(--muted)] mb-4 font-mono break-all">{this.state.message}</p>
            <button
              onClick={() => this.setState({ hasError: false, message: '' })}
              className="px-4 py-2 bg-forest-600 hover:bg-forest-700 text-white rounded-lg text-sm font-medium transition-colors"
            >
              Retry
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
