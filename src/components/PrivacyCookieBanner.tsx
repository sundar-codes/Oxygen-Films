import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';

const CONSENT_STORAGE_KEY = 'oxygen_privacy_consent_v1';

interface ConsentPreferences {
  essential: true;
  mediaEmbeds: boolean;
  updatedAt: string;
}

interface PrivacyCookieBannerProps {
  externalModalOpen: boolean;
  onCloseExternalModal: () => void;
  onNavigate?: (path: string) => void;
}

const readStoredConsent = (): ConsentPreferences | null => {
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
    if (typeof parsed.mediaEmbeds !== 'boolean') return null;
    return {
      essential: true,
      mediaEmbeds: parsed.mediaEmbeds,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : '',
    };
  } catch {
    return null;
  }
};

export const PrivacyCookieBanner: React.FC<PrivacyCookieBannerProps> = ({
  externalModalOpen,
  onCloseExternalModal,
  onNavigate,
}) => {
  const [bannerVisible, setBannerVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [mediaEmbeds, setMediaEmbeds] = useState(true);

  useEffect(() => {
    const stored = readStoredConsent();
    if (!stored) {
      setBannerVisible(true);
      setMediaEmbeds(true);
    } else {
      setBannerVisible(false);
      setMediaEmbeds(stored.mediaEmbeds);
    }
  }, []);

  useEffect(() => {
    if (externalModalOpen) {
      const stored = readStoredConsent();
      if (stored) setMediaEmbeds(stored.mediaEmbeds);
      setModalOpen(true);
    }
  }, [externalModalOpen]);

  const closeModal = () => {
    setModalOpen(false);
    if (externalModalOpen) onCloseExternalModal();
  };

  const persistConsent = (allowMediaEmbeds: boolean) => {
    const record: ConsentPreferences = {
      essential: true,
      mediaEmbeds: allowMediaEmbeds,
      updatedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore private browsing storage restriction
    }
    setMediaEmbeds(allowMediaEmbeds);
    setBannerVisible(false);
    closeModal();
  };

  return (
    <>
      {/* Compact Unobtrusive Bottom Consent Notification */}
      <AnimatePresence>
        {bannerVisible && !modalOpen && (
          <motion.aside
            key="privacy-banner"
            aria-label="Cookie and Privacy Notice"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-3 bottom-3 left-3 z-40 rounded-xl border border-[#C6A66B]/28 bg-[#12382E]/96 px-4 py-3.5 text-[#F3EBDD] shadow-[0_18px_48px_rgba(6,20,16,0.48)] backdrop-blur-md sm:right-5 sm:bottom-5 sm:left-auto sm:max-w-[390px] sm:rounded-2xl"
          >
            <p className="font-sans text-xs leading-relaxed font-light text-[#C6D4CC]">
              Essential storage keeps site preferences; optional consent covers embedded video
              screening. No advertising trackers are used.
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => persistConsent(true)}
                className="rounded-full bg-[#F3EBDD] px-3.5 py-1.5 font-sans text-[10px] font-medium tracking-[0.14em] text-[#18251F] uppercase transition-colors hover:bg-[#FFFFFF]"
              >
                Accept all
              </button>

              <button
                type="button"
                onClick={() => persistConsent(false)}
                className="rounded-full border border-[#F3EBDD]/32 bg-transparent px-3.5 py-1.5 font-sans text-[10px] tracking-[0.14em] text-[#F3EBDD] uppercase transition-colors hover:border-[#C6A66B]"
              >
                Reject optional
              </button>

              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="px-2 py-1 font-sans text-[10px] tracking-[0.14em] text-[#C6A66B] uppercase underline underline-offset-4 transition-colors hover:text-[#FFFFFF]"
              >
                Manage preferences
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Preferences & Privacy Policy Dialog */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            key="privacy-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Privacy & Cookie Preferences"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B221C]/82 p-4 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-[#D8CEBC] bg-[#F3EBDD] p-6 text-[#18251F] shadow-[0_28px_80px_rgba(6,20,16,0.45)] sm:p-7"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#D8CEBC] pb-4">
                <div>
                  <p className="font-sans text-[10px] font-medium tracking-[0.2em] text-[#075B43] uppercase">
                    Oxygen Films · Privacy
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-normal text-[#18251F]">
                    Privacy &amp; Cookie Preferences
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close privacy preferences"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#12382E]/25 text-[#18251F] hover:bg-[#075B43] hover:text-[#F3EBDD]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-3.5">
                <div className="rounded-xl border border-[#D8CEBC] bg-[#F9F5EC] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-sans text-xs font-medium tracking-[0.12em] text-[#18251F] uppercase">
                      Essential Storage
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#075B43] px-2.5 py-0.5 font-sans text-[10px] tracking-[0.12em] text-[#F3EBDD] uppercase">
                      <Check className="h-3 w-3 text-[#C6A66B]" />
                      Active
                    </span>
                  </div>
                  <p className="mt-1.5 font-sans text-xs leading-relaxed font-light text-[#435A50]">
                    Stores intro session state and your consent preference locally.
                  </p>
                </div>

                <div className="rounded-xl border border-[#D8CEBC] bg-[#F9F5EC] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <label
                      htmlFor="toggle-media-embeds"
                      className="cursor-pointer font-sans text-xs font-medium tracking-[0.12em] text-[#18251F] uppercase"
                    >
                      Embedded Film Player
                    </label>
                    <button
                      id="toggle-media-embeds"
                      type="button"
                      role="switch"
                      aria-checked={mediaEmbeds}
                      onClick={() => setMediaEmbeds((v) => !v)}
                      className={`relative h-6 w-11 rounded-full border transition-colors ${
                        mediaEmbeds
                          ? 'border-[#075B43] bg-[#075B43]'
                          : 'border-[#789487]/60 bg-[#E5DBC8]'
                      }`}
                    >
                      <span
                        className={`block h-4.5 w-4.5 rounded-full transition-transform ${
                          mediaEmbeds
                            ? 'translate-x-5.5 bg-[#C6A66B]'
                            : 'translate-x-0.5 bg-[#789487]'
                        }`}
                      />
                    </button>
                  </div>
                  <p className="mt-1.5 font-sans text-xs leading-relaxed font-light text-[#435A50]">
                    Remembers your preference for screening films inside the player modal. No
                    tracking pixels or advertising cookies are loaded.
                  </p>
                </div>

                {onNavigate && (
                  <div className="flex flex-wrap items-center gap-4 pt-1 font-sans text-xs text-[#18251F]">
                    <a
                      href="/privacy-policy"
                      onClick={(e) => {
                        e.preventDefault();
                        closeModal();
                        onNavigate('/privacy-policy');
                      }}
                      className="underline decoration-[#075B43] underline-offset-4 hover:text-[#075B43]"
                    >
                      Read Privacy Policy
                    </a>
                    <a
                      href="/cookie-policy"
                      onClick={(e) => {
                        e.preventDefault();
                        closeModal();
                        onNavigate('/cookie-policy');
                      }}
                      className="underline decoration-[#075B43] underline-offset-4 hover:text-[#075B43]"
                    >
                      Read Cookie Policy
                    </a>
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5 border-t border-[#D8CEBC] pt-4">
                <button
                  type="button"
                  onClick={() => persistConsent(false)}
                  className="rounded-full border border-[#12382E]/28 px-4 py-2 font-sans text-[11px] tracking-[0.14em] text-[#18251F] uppercase transition-colors hover:border-[#075B43]"
                >
                  Reject optional
                </button>

                <button
                  type="button"
                  onClick={() => persistConsent(mediaEmbeds)}
                  className="rounded-full bg-[#075B43] px-5 py-2 font-sans text-[11px] font-medium tracking-[0.14em] text-[#F3EBDD] uppercase transition-colors hover:bg-[#12382E]"
                >
                  Save preferences
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
