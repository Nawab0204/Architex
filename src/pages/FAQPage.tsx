import React, { useState } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { EditorialImage } from '../components/EditorialImage';
import { Link } from '../context/NavigationContext';
import { FAQ_ITEMS } from '../data/faq';
import { Plus, Minus, ArrowRight } from 'lucide-react';

export function FAQPage() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f1ea] text-[#1a1a1a]">
      <Header isTransparentInitially={false} />

      <main className="flex-1 pt-24 sm:pt-28 pb-20 sm:pb-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-28">
            <header className="space-y-4">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.02em] leading-[1.06]">
                FAQ
              </h1>
              <p className="text-base text-[#5c5850] font-light leading-relaxed max-w-[44ch]">
                Short answers to common questions about working with ARCHITEX.
              </p>
            </header>

            <div className="overflow-hidden border border-[#dcd8cc] bg-[#e8e4da] aspect-[4/3]">
              <EditorialImage
                src="/images/pexels/pexels-cedar-detail.jpg"
                alt="Minimalist timber cladding and dark metal roof fascia detail"
                className="w-full h-full object-cover"
              />
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1a1a1a] hover:text-[#D01020] transition-colors underline underline-offset-4 decoration-[#dcd8cc] hover:decoration-[#D01020]"
            >
              <span>Book your consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#dcd8cc] border-t border-b border-[#dcd8cc]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full py-6 flex items-start justify-between gap-6 text-left cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020]"
                  >
                    <h2 className="font-serif text-xl sm:text-2xl font-normal text-[#1a1a1a] group-hover:text-[#D01020] transition-colors">
                      {item.question}
                    </h2>
                    <span className="pt-1 text-[#736e65] shrink-0" aria-hidden="true">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="pb-6 text-sm sm:text-base text-[#5c5850] font-light leading-relaxed max-w-[62ch]">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
