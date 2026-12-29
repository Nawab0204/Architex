import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { EditorialImage } from '../components/EditorialImage';
import { ContactForm } from '../components/ContactForm';
import { SITE } from '../data/site';

export function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f4f1ea] text-[#1a1a1a]">
      <Header isTransparentInitially={true} />

      <main className="flex-1">
        {/* Full-bleed contact banner */}
        <section className="relative min-h-[44vh] sm:min-h-[50vh] flex items-end overflow-hidden bg-[#141413]">
          <EditorialImage
            src="/images/pexels/pexels-studio-lounge.jpg"
            alt="ARCHITEX consultation studio environment with exposed concrete and timber shelving"
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.62]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/78 via-black/40 to-black/32 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-12 sm:pb-16 pt-28">
            <div className="max-w-2xl space-y-3">
              <h1 className="font-serif text-[clamp(2.6rem,5.5vw,4.75rem)] font-normal text-white leading-[1.05] tracking-[-0.02em]">
                Contact
              </h1>
              <p className="text-base sm:text-lg text-white/90 font-light leading-relaxed max-w-[50ch]">
                Share a brief outline of your property and plans to arrange your consultation.
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 pb-28 sm:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-8">
              <div className="overflow-hidden border border-[#dcd8cc] bg-[#e8e4da] aspect-[16/10]">
                <EditorialImage
                  src="/images/pexels/pexels-floor-plan-desk.jpg"
                  alt="Residential floor plan drawing sheet laid out on a timber studio desk"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-6 border-t border-b border-[#dcd8cc] py-6 text-sm">
                <div className="space-y-1">
                  <span className="text-xs text-[#736e65] block">Email</span>
                  <a
                    href={`mailto:${SITE.contact.email}`}
                    className="text-base text-[#1a1a1a] hover:text-[#D01020] transition-colors underline underline-offset-4 decoration-[#dcd8cc] hover:decoration-[#D01020] break-all"
                  >
                    {SITE.contact.email}
                  </a>
                </div>

                <div className="space-y-1">
                  <span className="text-xs text-[#736e65] block">Telephone</span>
                  <a
                    href={SITE.contact.phoneHref}
                    className="text-base text-[#1a1a1a] hover:text-[#D01020] transition-colors tabular-nums"
                  >
                    {SITE.contact.phoneDisplay}
                  </a>
                </div>

                <div className="space-y-1">
                  <span className="text-xs text-[#736e65] block">WhatsApp</span>
                  <a
                    href={SITE.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base text-[#1a1a1a] hover:text-[#1b7a46] transition-colors underline underline-offset-4 decoration-[#dcd8cc] hover:decoration-[#1b7a46]"
                  >
                    Message ARCHITEX on WhatsApp
                  </a>
                </div>

                <div className="space-y-1">
                  <span className="text-xs text-[#736e65] block">Address</span>
                  <p className="text-[#1a1a1a] font-light">
                    {SITE.contact.addressLine1}
                    <br />
                    {SITE.contact.addressLine2}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <span className="text-xs text-[#736e65] block">Opening hours</span>
                  <dl className="space-y-1 text-xs sm:text-sm text-[#5c5850] font-light">
                    {SITE.contact.hours.map((row) => (
                      <div key={row.days} className="flex justify-between gap-4">
                        <dt>{row.days}</dt>
                        <dd className="text-[#1a1a1a] tabular-nums">{row.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
