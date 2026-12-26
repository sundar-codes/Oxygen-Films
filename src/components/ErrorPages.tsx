import React from 'react';
import { ArrowLeft, Compass, RefreshCw, WifiOff } from 'lucide-react';
import { OxygenLogo } from './OxygenLogo';

interface ErrorViewProps {
  onReturnHome: () => void;
  onRetry?: () => void;
  onBrowseCollections?: () => void;
}

export const ServerErrorPage: React.FC<ErrorViewProps> = ({
  onReturnHome,
  onRetry,
  onBrowseCollections,
}) => {
  return (
    <section
      aria-labelledby="server-error-heading"
      className="relative flex min-h-[82vh] items-center justify-center overflow-hidden bg-[#12382E] px-6 py-28 text-[#F3EBDD]"
    >
      <div className="film-grain pointer-events-none absolute inset-0 opacity-25" />
      <div className="relative z-10 mx-auto max-w-xl text-center">
        <div className="mx-auto mb-7 inline-flex items-center justify-center opacity-95">
          <OxygenLogo showTagline={false} className="h-9 w-auto" />
        </div>

        <p className="font-sans text-[11px] tracking-[0.26em] text-[#C6A66B] uppercase">
          500 · Service Interrupted
        </p>

        <h1
          id="server-error-heading"
          className="mt-4 font-serif text-4xl leading-[1.1] font-normal text-[#F3EBDD] sm:text-5xl"
        >
          Something interrupted the page.
        </h1>

        <p className="mx-auto mt-4 max-w-md font-sans text-sm leading-relaxed font-light text-[#C6D4CC] sm:text-base">
          An unexpected issue prevented this view from loading cleanly. Try refreshing once, or
          return to the Oxygen Films homepage.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F3EBDD] px-7 py-3.5 font-sans text-xs font-medium tracking-[0.16em] text-[#18251F] uppercase transition-colors hover:bg-[#FFFFFF] sm:w-auto"
            >
              <RefreshCw className="h-4 w-4 text-[#075B43] transition-transform duration-300 group-hover:rotate-180" />
              <span>Try Again</span>
            </button>
          )}

          <button
            type="button"
            onClick={onReturnHome}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#F3EBDD]/35 bg-[#075B43]/50 px-7 py-3.5 font-sans text-xs font-medium tracking-[0.16em] text-[#F3EBDD] uppercase transition-colors hover:border-[#C6A66B] sm:w-auto"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            <span>Return Home</span>
          </button>

          {onBrowseCollections && (
            <button
              type="button"
              onClick={onBrowseCollections}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#C6A66B]/30 bg-transparent px-6 py-3.5 font-sans text-xs font-medium tracking-[0.16em] text-[#C6D4CC] uppercase transition-colors hover:border-[#C6A66B] hover:text-[#FFFFFF] sm:w-auto"
            >
              <Compass className="h-4 w-4 text-[#C6A66B]" />
              <span>Collections</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export const OfflinePage: React.FC<{ onRetry: () => void; onReturnHome: () => void }> = ({
  onRetry,
  onReturnHome,
}) => {
  return (
    <section
      aria-labelledby="offline-heading"
      className="relative flex min-h-[82vh] items-center justify-center overflow-hidden bg-[#12382E] px-6 py-28 text-[#F3EBDD]"
    >
      <div className="film-grain pointer-events-none absolute inset-0 opacity-25" />
      <div className="relative z-10 mx-auto max-w-xl text-center">
        <div className="mx-auto mb-7 inline-flex items-center justify-center opacity-95">
          <OxygenLogo showTagline={false} className="h-9 w-auto" />
        </div>

        <p className="inline-flex items-center justify-center gap-2 font-sans text-[11px] tracking-[0.26em] text-[#C6A66B] uppercase">
          <WifiOff className="h-3.5 w-3.5" />
          <span>Offline · Connection Lost</span>
        </p>

        <h1
          id="offline-heading"
          className="mt-4 font-serif text-4xl leading-[1.1] font-normal text-[#F3EBDD] sm:text-5xl"
        >
          You are currently offline.
        </h1>

        <p className="mx-auto mt-4 max-w-md font-sans text-sm leading-relaxed font-light text-[#C6D4CC] sm:text-base">
          Check your internet connection to continue viewing wedding photographs and films cleanly.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <button
            type="button"
            onClick={onRetry}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F3EBDD] px-7 py-3.5 font-sans text-xs font-medium tracking-[0.16em] text-[#18251F] uppercase transition-colors hover:bg-[#FFFFFF] sm:w-auto"
          >
            <RefreshCw className="h-4 w-4 text-[#075B43] transition-transform duration-300 group-hover:rotate-180" />
            <span>Retry Connection</span>
          </button>

          <button
            type="button"
            onClick={onReturnHome}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#F3EBDD]/35 bg-[#075B43]/50 px-7 py-3.5 font-sans text-xs font-medium tracking-[0.16em] text-[#F3EBDD] uppercase transition-colors hover:border-[#C6A66B] sm:w-auto"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            <span>Return Home</span>
          </button>
        </div>
      </div>
    </section>
  );
};

interface BoundaryProps {
  children: React.ReactNode;
  onReturnHome: () => void;
}

interface BoundaryState {
  hasError: boolean;
  isOfflineError: boolean;
}

export class AppErrorBoundary extends React.Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { hasError: false, isOfflineError: false };

  static getDerivedStateFromError(): BoundaryState {
    const offline = typeof navigator !== 'undefined' && navigator.onLine === false;
    return { hasError: true, isOfflineError: offline };
  }

  componentDidMount(): void {
    window.addEventListener('online', this.handleOnline);
  }

  componentWillUnmount(): void {
    window.removeEventListener('online', this.handleOnline);
  }

  handleOnline = () => {
    if (this.state.hasError && this.state.isOfflineError) {
      this.setState({ hasError: false, isOfflineError: false });
    }
  };

  handleRetry = () => {
    const offline = typeof navigator !== 'undefined' && navigator.onLine === false;
    if (offline) {
      this.setState({ hasError: true, isOfflineError: true });
      return;
    }
    this.setState({ hasError: false, isOfflineError: false });
  };

  handleHome = () => {
    this.setState({ hasError: false, isOfflineError: false });
    this.props.onReturnHome();
  };

  render(): React.ReactNode {
    if (this.state.hasError) {
      if (this.state.isOfflineError) {
        return <OfflinePage onRetry={this.handleRetry} onReturnHome={this.handleHome} />;
      }
      return <ServerErrorPage onRetry={this.handleRetry} onReturnHome={this.handleHome} />;
    }
    return this.props.children;
  }
}
