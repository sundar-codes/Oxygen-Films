import React from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { STUDIO_INFO } from '../data/oxygenData';

interface LegalPageProps {
  onNavigate: (path: string) => void;
  onOpenCookiePreferences?: () => void;
}

export const PrivacyPolicyPage: React.FC<LegalPageProps> = ({ onNavigate }) => {
  return (
    <section className="min-h-screen bg-[#F3EBDD] pt-24 pb-20 text-[#18251F] sm:pt-28 sm:pb-24">
      <div className="mx-auto max-w-[820px] px-5 sm:px-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="group mb-6 inline-flex items-center gap-2 font-sans text-[11px] tracking-[0.2em] text-[#435A50] uppercase transition-colors hover:text-[#075B43]"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#075B43] transition-transform duration-300 group-hover:-translate-x-1" />
          <span>Home</span>
        </a>

        <p className="font-sans text-[11px] font-medium tracking-[0.24em] text-[#075B43] uppercase">
          Legal · Privacy Policy
        </p>
        <h1 className="mt-2 font-serif text-4xl leading-[1.1] font-normal text-[#18251F] sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-3 font-sans text-xs tracking-[0.12em] text-[#435A50] uppercase">
          {STUDIO_INFO.businessName} · {STUDIO_INFO.shortAddress}
        </p>

        <div className="mt-9 space-y-8 border-t border-[#D8CEBC] pt-8 font-sans text-sm leading-relaxed font-light text-[#18251F]/88">
          <div>
            <h2 className="font-serif text-2xl font-normal text-[#18251F]">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              Oxygen Films only collects personal details when you voluntarily submit an enquiry
              through our enquiry form: your full name, Indian mobile number (+91), email address,
              event type, and event location.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-normal text-[#18251F]">
              2. How Your Information Is Used
            </h2>
            <p className="mt-2">
              Enquiry details are transmitted strictly for studio coordination—sending an automated
              confirmation receipt to you and notifying Nithesh at{' '}
              <a
                href={STUDIO_INFO.emailHref}
                className="underline decoration-[#075B43] underline-offset-4 hover:text-[#075B43]"
              >
                {STUDIO_INFO.email}
              </a>{' '}
              so our studio can check schedule availability and respond. Submitting an enquiry does
              not create an automatic booking or mailing-list subscription.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-normal text-[#18251F]">
              3. Data Handling &amp; Service Providers
            </h2>
            <p className="mt-2">
              We do not sell, rent, or trade visitor details. Enquiry emails are delivered using
              Resend under encrypted HTTPS transport, and no extra client database stores submitted
              enquiry records beyond email delivery logs. If you choose &ldquo;Enquire via
              WhatsApp&rdquo;, your filled enquiry text opens directly inside WhatsApp
              (+91 97503 82024).
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-normal text-[#18251F]">
              4. Photography &amp; Film Rights
            </h2>
            <p className="mt-2">
              All wedding photographs, portraits, and motion films showcased on this site are
              original works by Oxygen Films and remain protected copyright material. Casual
              download and hotlink deterrents are active across galleries and film players.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-normal text-[#18251F]">5. Studio Contact</h2>
            <p className="mt-2">
              For privacy questions, corrections, or removal requests, write to{' '}
              <a
                href={STUDIO_INFO.emailHref}
                className="underline decoration-[#075B43] underline-offset-4 hover:text-[#075B43]"
              >
                {STUDIO_INFO.email}
              </a>{' '}
              or contact {STUDIO_INFO.whatsappDisplay} ({STUDIO_INFO.fullAddress}).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export const CookiePolicyPage: React.FC<LegalPageProps> = ({
  onNavigate,
  onOpenCookiePreferences,
}) => {
  return (
    <section className="min-h-screen bg-[#F3EBDD] pt-24 pb-20 text-[#18251F] sm:pt-28 sm:pb-24">
      <div className="mx-auto max-w-[820px] px-5 sm:px-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="group mb-6 inline-flex items-center gap-2 font-sans text-[11px] tracking-[0.2em] text-[#435A50] uppercase transition-colors hover:text-[#075B43]"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#075B43] transition-transform duration-300 group-hover:-translate-x-1" />
          <span>Home</span>
        </a>

        <p className="font-sans text-[11px] font-medium tracking-[0.24em] text-[#075B43] uppercase">
          Legal · Cookie Policy
        </p>
        <h1 className="mt-2 font-serif text-4xl leading-[1.1] font-normal text-[#18251F] sm:text-5xl">
          Cookie Policy
        </h1>
        <p className="mt-3 font-sans text-xs tracking-[0.12em] text-[#435A50] uppercase">
          Transparent browser storage · Zero ad tracking
        </p>

        <div className="mt-9 space-y-8 border-t border-[#D8CEBC] pt-8 font-sans text-sm leading-relaxed font-light text-[#18251F]/88">
          <div>
            <h2 className="font-serif text-2xl font-normal text-[#18251F]">
              1. Minimal Local Browser Storage
            </h2>
            <p className="mt-2">
              Oxygen Films does not load third-party advertising cookies, retargeting pixels, or
              cross-site analytics trackers. We use only lightweight essential browser storage to
              keep your experience smooth:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong className="font-medium text-[#18251F]">Session Storage:</strong> remembers
                whether the opening aperture reveal has played once during your current visit.
              </li>
              <li>
                <strong className="font-medium text-[#18251F]">Local Storage:</strong> stores your
                privacy and screening-room preference state locally on your device.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-normal text-[#18251F]">
              2. Managing Your Preferences
            </h2>
            <p className="mt-2">
              You can review or change your storage preferences at any time without blocking gallery
              browsing or submitting an enquiry.
            </p>

            {onOpenCookiePreferences && (
              <button
                type="button"
                onClick={onOpenCookiePreferences}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#075B43] px-6 py-3 font-sans text-xs font-medium tracking-[0.16em] text-[#F3EBDD] uppercase transition-colors hover:bg-[#12382E]"
              >
                <ShieldCheck className="h-4 w-4 text-[#C6A66B]" />
                <span>Manage Cookie Preferences</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
