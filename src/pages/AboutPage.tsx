import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageRoute } from '../types';
import { BRAND_IMAGES } from '../data/mockData';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#F4EFE3] py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wider text-[#8A6826] uppercase">
            About the Concept · Port Harcourt, Rivers State
          </p>
          <h1 className="mt-2 font-serif-display text-3xl font-semibold tracking-tight text-[#0C2D22] sm:text-5xl text-balance">
            Rethinking grocery shopping through trust and coordination
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#54635C]">
            Faith Line Groceries is a proposed digital grocery procurement and delivery service
            concept developed for a business innovation competition. Designed around the needs of
            households and busy professionals in Port Harcourt, it connects shoppers with existing
            local vendors—adding structure, transparent checking, and careful packaging to every
            order.
          </p>
        </div>

        <div className="mt-10 aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#26332D]/12 bg-[#EAE4D5]">
          <SafeImage
            src={BRAND_IMAGES.hero}
            alt="Fresh market groceries curated on warm stone"
            className="h-full w-full object-cover"
          />
        </div>

        <section className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 border-t border-[#26332D]/12 pt-10">
          <div>
            <h2 className="font-serif-display text-xl font-semibold text-[#0C2D22]">Our mission</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#54635C]">
              To make everyday grocery procurement calmer, clearer, and more dependable—reducing the
              time burden of market visits while keeping customers informed before final fulfilment.
            </p>
          </div>
          <div>
            <h2 className="font-serif-display text-xl font-semibold text-[#0C2D22]">
              Built for transparency
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#54635C]">
              Rather than hiding weight variations or market price shifts, our proposed FL
              TrustCheck process puts actual weights, photos, and costs in front of the customer for
              explicit approval.
            </p>
          </div>
          <div>
            <h2 className="font-serif-display text-xl font-semibold text-[#0C2D22]">
              Vendor-first approach
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#54635C]">
              The concept focuses on coordinating existing vendors and same-day fulfilment rather
              than building large owned inventory warehouses.
            </p>
          </div>
        </section>

        <section className="mt-12 rounded-xl border border-[#26332D]/12 bg-white p-7 sm:p-9">
          <h2 className="font-serif-display text-2xl font-semibold text-[#0C2D22]">
            Prototype transparency note
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#54635C]">
            This website is strictly a conceptual competition prototype. Faith Line Groceries is not
            operating as a live business through this platform, and we do not list invented company
            history, founder biographies, awards, customer testimonials, vendor partnerships,
            operational statistics, street addresses, or email accounts.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('trustcheck')}
              className="inline-flex items-center gap-2 rounded-md bg-[#0C2D22] px-5 py-2.5 text-sm font-medium text-[#F4EFE3] hover:bg-[#071D16] transition-colors"
            >
              <span>Explore FL TrustCheck</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="rounded-md border border-[#0C2D22]/30 px-5 py-2.5 text-sm font-medium text-[#0C2D22] hover:bg-[#F4EFE3] transition-colors"
            >
              Contact Us
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
