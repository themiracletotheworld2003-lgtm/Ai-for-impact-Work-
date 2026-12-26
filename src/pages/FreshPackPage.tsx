import React from 'react';
import { ArrowRight, PackageCheck, ShieldCheck, Thermometer } from 'lucide-react';
import { PageRoute } from '../types';
import { BRAND_IMAGES, FRESHPACK_SPECIFICATIONS } from '../data/mockData';
import { SafeImage } from '../components/SafeImage';

interface FreshPackPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const FreshPackPage: React.FC<FreshPackPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#F4EFE3] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-wider text-[#8A6826] uppercase">
              Signature Innovation · Packaging &amp; Handling
            </p>
            <h1 className="mt-2 font-serif-display text-3xl font-semibold tracking-tight text-[#0C2D22] sm:text-5xl">
              FL FreshPack
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#54635C]">
              Once a customer approves their FL TrustCheck summary, groceries move to FL FreshPack.
              The goal is simple: protect freshness, prevent cross-contact between items, and
              deliver orders cleanly organised by food category.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('batch-delivery')}
                className="inline-flex items-center gap-2 rounded-md bg-[#0C2D22] px-5 py-3 text-sm font-medium text-[#F4EFE3] hover:bg-[#071D16] transition-colors"
              >
                <span>See Neighbourhood Batch Delivery</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="rounded-md border border-[#0C2D22]/30 px-5 py-3 text-sm font-medium text-[#0C2D22] hover:bg-white transition-colors"
              >
                Browse Sample Catalogue
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#26332D]/12 bg-[#EAE4D5]">
              <SafeImage
                src={BRAND_IMAGES.freshpack}
                alt="Clean grocery packing station with food-grade containers, kraft bags, insulated cooler box, and deep forest green tote bags"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-2 text-xs text-[#54635C]">
              Illustrative visual concept of proposed sorting, food-grade containers, insulated
              boxes, and reusable grocery bags.
            </p>
          </div>
        </div>

        {/* Category-specific packaging table */}
        <section className="mt-14 overflow-hidden rounded-xl border border-[#26332D]/12 bg-white">
          <div className="border-b border-[#26332D]/10 px-6 py-5 sm:px-8">
            <h2 className="font-serif-display text-2xl font-semibold text-[#0C2D22]">
              Proposed packaging by grocery type
            </h2>
            <p className="mt-1 text-sm text-[#54635C]">
              Separation and suitable materials help items arrive intact without odour or moisture
              transfer.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#26332D]/10 bg-[#F4EFE3]/70 text-xs text-[#54635C]">
                <tr>
                  <th className="px-6 py-3.5 font-medium">Grocery type</th>
                  <th className="px-6 py-3.5 font-medium">Proposed packaging approach</th>
                  <th className="px-6 py-3.5 font-medium">Why it matters</th>
                  <th className="px-6 py-3.5 font-medium">Handling stage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#26332D]/10">
                {FRESHPACK_SPECIFICATIONS.map((spec) => (
                  <tr key={spec.id} className="align-top">
                    <td className="px-6 py-4 font-semibold text-[#0C2D22] whitespace-nowrap">
                      {spec.groceryType}
                    </td>
                    <td className="px-6 py-4 text-[#26332D] font-medium">{spec.approach}</td>
                    <td className="px-6 py-4 text-[#54635C] max-w-sm">{spec.detail}</td>
                    <td className="px-6 py-4 text-xs text-[#8A6826] whitespace-nowrap">
                      {spec.handling}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Handling Model Principles */}
        <section className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-[#26332D]/12 bg-white p-7">
            <PackageCheck className="h-5 w-5 text-[#C8A45D]" aria-hidden="true" />
            <h3 className="mt-4 font-serif-display text-xl font-semibold text-[#0C2D22]">
              Small fulfilment point
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#54635C]">
              The concept proposes a compact sorting and temporary holding point for same-day
              procurement and dispatch—not a large-scale stocked warehouse.
            </p>
          </div>
          <div className="rounded-xl border border-[#26332D]/12 bg-white p-7">
            <ShieldCheck className="h-5 w-5 text-[#C8A45D]" aria-hidden="true" />
            <h3 className="mt-4 font-serif-display text-xl font-semibold text-[#0C2D22]">
              Clear dry-goods separation
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#54635C]">
              Rice, beans, garri, cooking oils, and everyday household essentials are staged apart
              from fresh meat, fish, and leafy vegetables to maintain cleanliness.
            </p>
          </div>
          <div className="rounded-xl border border-[#26332D]/12 bg-white p-7">
            <Thermometer className="h-5 w-5 text-[#C8A45D]" aria-hidden="true" />
            <h3 className="mt-4 font-serif-display text-xl font-semibold text-[#0C2D22]">
              Insulated last-mile boxes
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#54635C]">
              Perishables are held appropriately during packing and moved inside insulated cold
              boxes for temperature-sensitive biker delivery.
            </p>
          </div>
        </section>

        {/* Prototype disclaimer */}
        <p className="mt-10 text-xs text-[#54635C] text-center">
          Conceptual handling specification for competition demonstration. Faith Line Groceries does
          not currently operate a live warehouse, cold-chain facility, or packaging centre.
        </p>
      </div>
    </div>
  );
};
