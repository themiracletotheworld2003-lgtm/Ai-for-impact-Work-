import React from 'react';
import { ArrowRight, Handshake, ShieldCheck, Sprout } from 'lucide-react';
import { BRAND_IMAGES } from '../data/mockData';
import { PageRoute } from '../types';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

const CORE_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Transparency Before Dispatch',
    description:
      'Through FL TrustCheck, customers see requested versus verified weights, condition notes, and actual purchase prices before approving final fulfilment.',
  },
  {
    icon: Handshake,
    title: 'Vendor-First Procurement',
    description:
      'Rather than building heavy warehouse stock, the proposed model coordinates directly with existing Port Harcourt vendors to support freshness and flexibility.',
  },
  {
    icon: Sprout,
    title: 'Careful, Organised Delivery',
    description:
      'FL FreshPack separates proteins, produce, dry goods, and household supplies, paired with on-demand or scheduled neighbourhood batch delivery options.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#F4EFE3]">
      {/* Hero Banner */}
      <section className="emerald-hero-surface text-[#F4EFE3] py-16 sm:py-20 border-b border-[#C8A45D]/35">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.2em] text-[#DEC07E] uppercase">
                About the Concept
              </p>
              <h1 className="mt-3 font-serif-display text-4xl sm:text-5xl font-semibold leading-tight">
                Your Market. Your Choice. Delivered.
              </h1>
              <p className="mt-5 max-w-2xl text-base text-[#F4EFE3]/85 leading-relaxed">
                Faith Line Groceries is a proposed digital grocery procurement and delivery service
                conceptualised for households and busy professionals in Port Harcourt, Rivers State,
                Nigeria.
              </p>
              <p className="mt-3 max-w-2xl text-sm text-[#DEC07E]/90 leading-relaxed">
                Our central proposition is simple: convenience backed by transparent procurement and
                clear customer approval — not just another online catalogue.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-sm border border-[#C8A45D]/40 p-2 bg-[#071D16]/60">
                <SafeImage
                  src={BRAND_IMAGES.hero}
                  alt="Curated fresh groceries basket representing Faith Line Groceries"
                  className="aspect-[4/3] w-full rounded-sm object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Pillars */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.18em] text-[#8A6826] uppercase">
              Mission &amp; Principles
            </p>
            <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl font-semibold text-[#0C2D22]">
              Built Around Trust, Freshness, and Reliable Coordination
            </h2>
            <p className="mt-4 text-base text-[#506059] leading-relaxed">
              Grocery shopping often carries uncertainty around product condition, actual weights,
              and market pricing. Faith Line Groceries explores a structured way to coordinate
              sourcing through existing vendors while giving customers clear visibility at every
              step.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CORE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-sm bg-white border border-[#0C2D22]/12 p-7 shadow-sm"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-[#0C2D22] text-[#DEC07E]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-serif-display text-xl font-semibold text-[#0C2D22]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#506059] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Honesty / Prototype Transparency Note */}
      <section className="py-16 bg-white border-y border-[#0C2D22]/10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="border-b border-[#C8A45D]/40 pb-4">
            <p className="text-xs font-medium tracking-[0.18em] text-[#8A6826] uppercase">
              Prototype Transparency
            </p>
            <h2 className="mt-2 font-serif-display text-3xl font-semibold text-[#0C2D22]">
              Important Project Status
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 text-sm text-[#26332D] leading-relaxed">
            <div className="rounded-sm bg-[#FAF8F2] border border-[#0C2D22]/12 p-6 space-y-2">
              <h3 className="font-semibold text-[#0C2D22]">Competition Website Prototype</h3>
              <p>
                This website is a conceptual prototype developed for a business competition. It is
                not a live operating grocery business. All product prices, service fee bands,
                delivery distance estimates, deposit calculations (50% illustrative assumption),
                order references, and FL TrustCheck verification examples are illustrative demo
                records.
              </p>
            </div>
            <div className="rounded-sm bg-[#FAF8F2] border border-[#0C2D22]/12 p-6 space-y-2">
              <h3 className="font-semibold text-[#0C2D22]">No Unverified Claims</h3>
              <p>
                Founder biography, company history, awards, customer testimonials, vendor
                partnerships, certifications, physical street address, and email accounts have not
                been supplied and are intentionally omitted rather than invented.
              </p>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('how-it-works')}
              className="btn-luxury-gold inline-flex items-center gap-2 rounded-sm px-6 py-3 text-sm font-semibold"
            >
              See How Faith Line Works
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 rounded-sm border border-[#0C2D22]/25 bg-white px-6 py-3 text-sm font-medium text-[#0C2D22] hover:border-[#C8A45D] transition-colors"
            >
              Contact &amp; WhatsApp
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
