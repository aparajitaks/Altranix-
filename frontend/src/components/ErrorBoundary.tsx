"use client";

import React from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error): void {
    console.error("UI ErrorBoundary caught:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="mx-auto my-8 max-w-lg rounded-card border border-surface-border bg-white p-8 text-center shadow-card"
        >
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-semantic-danger">
            <AlertTriangle className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="font-heading text-xl font-bold text-navy-900">
            Something went wrong displaying this section
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            Please refresh or try again. You can also contact our team directly on
            WhatsApp or email.
          </p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-card bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-900"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Retry</span>
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
