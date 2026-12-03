import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ShieldCheck, SlidersHorizontal, X } from 'lucide-react';

const CONSENT_STORAGE_KEY = 'oxygen_privacy_consent_v1';

interface ConsentPreferences {
  essential: true;
  mediaEmbeds: boolean;
  updatedAt: string;
}

interface PrivacyCookieBannerProps {
  externalModalOpen: boolean;
  onCloseExternalModal: () => void;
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
      // Ignore storage quota errors in private browsing mode
    }
    setMediaEmbeds(allowMediaEmbeds);
    setBannerVisible(false);
    closeModal();
  };

  return (
    <>
      {/* Non-blocking Cookie & Privacy Banner */}
      <AnimatePresence>
        {bannerVisible && !modalOpen && (
          <motion.aside
            key="privacy-banner"
            aria-label="Cookie and Privacy Notice"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-4 bottom-4 left-4 z-40 rounded-3xl border border-[#C5A477]/40 bg-[#131316]/96 p-5 text-[#F4F0E8] shadow-[0_24px_60px_rgba(0,0,0,0.55)] backdrop-blur-md sm:left-auto sm:max-w-[440px] sm:p-6"
          >
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#C5A477]/45 bg-[#0B0B0D] text-[#C5A477]">
                <ShieldCheck className="h-4 w-4" strokeWidth={1.6} />
              </span>
              <div>
                <h2 className="font-serif text-xl font-normal text-[#F4F0E8]">
                  Privacy & Cookie Notice
                </h2>
                <p className="mt-1.5 font-sans text-xs leading-relaxed font-light text-[#8C8982]">
                  OXYGEN Films uses essential browser storage for site preferences and optional
                  embedded media streaming. We do not use advertising trackers.
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <motion.button
                type="button"
                onClick={() => persistConsent(true)}
                whileTap={{ scale: 0.96 }}
                className="rounded-full border border-[#C5A477] bg-[#C5A477] px-4 py-2 font-sans text-[11px] font-medium tracking-[0.14em] text-[#0B0B0D] uppercase transition-colors hover:bg-[#F4F0E8] hover:border-[#F4F0E8]"
              >
                Accept All
              </motion.button>

              <motion.button
                type="button"
                onClick={() => persistConsent(false)}
                whileTap={{ scale: 0.96 }}
                className="rounded-full border border-[#F4F0E8]/25 bg-transparent px-4 py-2 font-sans text-[11px] tracking-[0.14em] text-[#F4F0E8] uppercase transition-colors hover:border-[#C5A477] hover:text-[#C5A477]"
              >
                Reject Optional
              </motion.button>

              <motion.button
                type="button"
                onClick={() => setModalOpen(true)}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 font-sans text-[11px] tracking-[0.14em] text-[#C5A477] uppercase transition-colors hover:text-[#F4F0E8]"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.6} />
                <span>Manage Preferences</span>
              </motion.button>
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0D]/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl border border-[#C5A477]/40 bg-[#FAF8F4] p-6 text-[#0B0B0D] shadow-[0_32px_90px_rgba(0,0,0,0.45)] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#0B0B0D]/12 pb-4">
                <div>
                  <p className="font-sans text-[10px] tracking-[0.22em] text-[#8C8982] uppercase">
                    OXYGEN Films · Privacy Center
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-normal text-[#0B0B0D]">
                    Privacy & Cookie Preferences
                  </h3>
                </div>
                <motion.button
                  type="button"
                  onClick={closeModal}
                  whileHover={{ rotate: 90 }}
                  whileTap={{ scale: 0.92 }}
                  aria-label="Close privacy preferences"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0B0B0D]/20 text-[#0B0B0D] hover:border-[#0B0B0D]"
                >
                  <X className="h-4 w-4" />
                </motion.button>
              </div>

              <div className="mt-5 space-y-4">
                {/* Essential Storage */}
                <div className="rounded-2xl border border-[#0B0B0D]/12 bg-[#F4F0E8] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-sans text-xs font-medium tracking-[0.14em] text-[#0B0B0D] uppercase">
                      Essential Storage
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#0B0B0D] px-3 py-1 font-sans text-[10px] tracking-[0.14em] text-[#C5A477] uppercase">
                      <Check className="h-3 w-3" />
                      Always Active
                    </span>
                  </div>
                  <p className="mt-2 font-sans text-xs leading-relaxed font-light text-[#0B0B0D]/75">
                    Remembers your session shutter intro state and saves your privacy preference
                    locally in your browser.
                  </p>
                </div>

                {/* Optional Video Streaming Embeds */}
                <div className="rounded-2xl border border-[#0B0B0D]/12 bg-[#F4F0E8] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <label
                      htmlFor="toggle-media-embeds"
                      className="cursor-pointer font-sans text-xs font-medium tracking-[0.14em] text-[#0B0B0D] uppercase"
                    >
                      Cinema Player Preferences
                    </label>
                    <button
                      id="toggle-media-embeds"
                      type="button"
                      role="switch"
                      aria-checked={mediaEmbeds}
                      onClick={() => setMediaEmbeds((v) => !v)}
                      className={`relative h-7 w-12 rounded-full border transition-colors ${
                        mediaEmbeds
                          ? 'border-[#C5A477] bg-[#0B0B0D]'
                          : 'border-[#0B0B0D]/25 bg-[#FAF8F4]'
                      }`}
                    >
                      <span
                        className={`block h-5 w-5 rounded-full transition-transform ${
                          mediaEmbeds
                            ? 'translate-x-5.5 bg-[#C5A477]'
                            : 'translate-x-1 bg-[#8C8982]'
                        }`}
                      />
                    </button>
                  </div>
                  <p className="mt-2 font-sans text-xs leading-relaxed font-light text-[#0B0B0D]/75">
                    Allows embedded streaming players inside the Cinema modal when you choose to
                    screen a wedding film. No third-party ad networks or tracking pixels are used.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#0B0B0D]/10 bg-[#FAF8F4] px-4 py-3 font-sans text-[11px] leading-relaxed font-light text-[#8C8982]">
                  Enquiry details submitted via the contact form (name, mobile number, email, event
                  type, and location) are used solely to respond to your wedding enquiry.
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5 border-t border-[#0B0B0D]/12 pt-4">
                <motion.button
                  type="button"
                  onClick={() => persistConsent(false)}
                  whileTap={{ scale: 0.96 }}
                  className="rounded-full border border-[#0B0B0D]/25 px-4 py-2.5 font-sans text-[11px] tracking-[0.14em] text-[#0B0B0D] uppercase transition-colors hover:border-[#0B0B0D]"
                >
                  Reject Optional
                </motion.button>

                <motion.button
                  type="button"
                  onClick={() => persistConsent(mediaEmbeds)}
                  whileTap={{ scale: 0.96 }}
                  className="rounded-full border border-[#0B0B0D] bg-[#0B0B0D] px-5 py-2.5 font-sans text-[11px] font-medium tracking-[0.14em] text-[#F4F0E8] uppercase transition-colors hover:border-[#C5A477] hover:bg-[#C5A477] hover:text-[#0B0B0D]"
                >
                  Save Preferences
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
