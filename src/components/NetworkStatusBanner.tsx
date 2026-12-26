import React, { useCallback, useEffect, useState } from 'react';
import { RefreshCw, Wifi, WifiOff } from 'lucide-react';

export const NetworkStatusBanner: React.FC = () => {
  const [isOffline, setIsOffline] = useState(() =>
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );
  const [justRestored, setJustRestored] = useState(false);
  const [checking, setChecking] = useState(false);

  const markRestored = useCallback(() => {
    setIsOffline(false);
    setJustRestored(true);
    window.setTimeout(() => setJustRestored(false), 3200);
  }, []);

  useEffect(() => {
    const onOffline = () => {
      setIsOffline(true);
      setJustRestored(false);
    };
    const onOnline = () => {
      markRestored();
    };
    window.addEventListener('offline', onOffline);
    window.addEventListener('online', onOnline);
    return () => {
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('online', onOnline);
    };
  }, [markRestored]);

  const handleRetryCheck = async () => {
    setChecking(true);
    try {
      const res = await fetch(`/favicon.svg?ping=${Date.now()}`, {
        method: 'GET',
        cache: 'no-store',
      });
      if (res.ok) {
        markRestored();
      }
    } catch {
      setIsOffline(true);
    } finally {
      setChecking(false);
    }
  };

  if (!isOffline && !justRestored) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2"
    >
      {isOffline ? (
        <div className="flex items-center justify-between gap-3 rounded-full border border-[#C6A66B]/30 bg-[#12382E]/96 px-4 py-2.5 text-[#F3EBDD] shadow-[0_18px_40px_rgba(6,20,16,0.65)] backdrop-blur-md">
          <div className="flex min-w-0 items-center gap-2.5">
            <WifiOff className="h-4 w-4 shrink-0 text-[#C6A66B]" strokeWidth={1.7} />
            <span className="truncate font-sans text-xs tracking-wide text-[#F3EBDD]">
              No internet connection
            </span>
          </div>
          <button
            type="button"
            onClick={handleRetryCheck}
            disabled={checking}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#F3EBDD]/32 bg-[#075B43] px-3.5 py-1 font-sans text-[10px] font-medium tracking-[0.14em] text-[#F3EBDD] uppercase transition-colors hover:border-[#C6A66B] disabled:opacity-60"
          >
            <RefreshCw className={`h-3 w-3 ${checking ? 'animate-spin' : ''}`} />
            <span>{checking ? 'Checking' : 'Retry'}</span>
          </button>
        </div>
      ) : (
        <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-[#C6A66B]/45 bg-[#12382E]/96 px-4 py-2 text-[#F3EBDD] shadow-lg backdrop-blur-md">
          <Wifi className="h-3.5 w-3.5 text-[#C6A66B]" strokeWidth={1.8} />
          <span className="font-sans text-xs tracking-wide">Connection restored</span>
        </div>
      )}
    </div>
  );
};
