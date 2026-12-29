import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { SITE } from '../data/site';

export function LegalPage({ type }: { type: 'privacy' | 'cookies' | 'terms' }) {
  const titles = {
    privacy: 'Privacy Policy',
    cookies: 'Cookie Policy',
    terms: 'Terms',
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f1ea] text-[#1a1a1a]">
      <Header isTransparentInitially={false} />

      <main className="flex-1">
        <section className="relative overflow-hidden border-b border-[#dcd8cc] bg-[#f4f1ea] pt-28 sm:pt-32 pb-12">
          <img
            src="/images/pexels/pexels-curved-modern.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.07] grayscale pointer-events-none select-none"
            loading="lazy"
            decoding="async"
          />
          <div className="relative z-10 max-w-[860px] mx-auto px-5 sm:px-8 space-y-2">
            <h1 className="font-serif text-4xl sm:text-5xl font-normal tracking-[-0.02em]">
              {titles[type]}
            </h1>
            <p className="text-xs text-[#736e65] font-mono">
              {SITE.brandName} · {SITE.domain}
            </p>
          </div>
        </section>

        <div className="max-w-[860px] mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-10">

          <div className="space-y-6 text-sm sm:text-base text-[#5c5850] font-light leading-relaxed max-w-[65ch]">
            {type === 'privacy' && (
              <>
                <div className="space-y-2">
                  <h2 className="font-serif text-2xl font-normal text-[#1a1a1a]">
                    Information you share with us
                  </h2>
                  <p>
                    When you email or call {SITE.brandName} about a project, we use the contact details and property information you provide only to respond to your enquiry and discuss potential architectural services.
                  </p>
                </div>
                <div className="space-y-2">
                  <h2 className="font-serif text-2xl font-normal text-[#1a1a1a]">
                    Data protection
                  </h2>
                  <p>
                    We handle personal information in accordance with UK data protection legislation and do not sell your details to third parties.
                  </p>
                </div>
              </>
            )}

            {type === 'cookies' && (
              <div className="space-y-2">
                <h2 className="font-serif text-2xl font-normal text-[#1a1a1a]">
                  Essential site functionality
                </h2>
                <p>
                  This website is designed to operate without intrusive advertising trackers. You can manage or disable cookies at any time through your browser settings.
                </p>
              </div>
            )}

            {type === 'terms' && (
              <>
                <div className="space-y-2">
                  <h2 className="font-serif text-2xl font-normal text-[#1a1a1a]">
                    Website content
                  </h2>
                  <p>
                    Drawings, images and written material displayed on this website belong to {SITE.brandName} or are used with permission and must not be reproduced without written consent.
                  </p>
                </div>
                <div className="space-y-2">
                  <h2 className="font-serif text-2xl font-normal text-[#1a1a1a]">
                    Informational nature
                  </h2>
                  <p>
                    Information published here is provided as general guidance only. Formal architectural appointments, fees and scope are agreed separately in writing.
                  </p>
                </div>
              </>
            )}

            <p className="pt-6 border-t border-[#dcd8cc] text-sm">
              For questions about these notices, please contact{' '}
              <a
                href={`mailto:${SITE.contact.email}`}
                className="text-[#1a1a1a] hover:text-[#D01020] underline underline-offset-4 decoration-[#dcd8cc]"
              >
                {SITE.contact.email}
              </a>
              .
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
