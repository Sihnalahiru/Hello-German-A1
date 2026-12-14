import React from 'react';
import { RotateCcw, ShieldAlert } from 'lucide-react';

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
      message: error?.message || 'Unexpected rendering error',
    };
  }

  handleHardReset = async () => {
    try {
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.unregister()));
      }
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
    } catch {
      // Ignore cleanup failures
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F7F9FC] flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-3xl border-2 border-slate-200 bg-white p-6 text-center space-y-4 shadow-lg">
            <div className="w-14 h-14 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
              <ShieldAlert className="w-7 h-7" />
            </div>
            <h1 className="text-xl font-black text-slate-900">
              HelloGerman Recovery Mode
            </h1>
            <p className="text-sm text-slate-600">
              Something interrupted the screen render ({this.state.message}). Tap below to refresh cached app files.
            </p>
            <button
              type="button"
              onClick={this.handleHardReset}
              className="w-full rounded-2xl border-2 border-b-4 border-[#46A302] bg-[#58CC02] px-5 py-3 text-sm font-black text-white hover:brightness-105 cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reload & Clear App Cache</span>
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
