import React from 'react';
import { ArrowRight, CheckCircle2, ClipboardList, ShieldCheck } from 'lucide-react';
import { CUSTOMER_JOURNEY_STAGES, EIGHT_STEP_OVERVIEW } from '../data/mockData';
import { PageRoute } from '../types';

interface HowItWorksPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const HowItWorksPage: React.FC<HowItWorksPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#F4EFE3]">
      {/* Page Hero */}
      <section className="emerald-hero-surface text-[#F4EFE3] py-16 sm:py-20 border-b border-[#C8A45D]/35">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-[0.2em] text-[#DEC07E] uppercase">
            End-to-End Concept Workflow
          </p>
          <h1 className="mt-3 font-serif-display text-4xl sm:text-5xl font-semibold max-w-3xl leading-tight">
            How Faith Line Groceries Works
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#F4EFE3]/85 leading-relaxed">
            A transparent procurement-to-delivery process connecting Port Harcourt households with
            existing vendors — built around digital weighing, customer approval, careful packaging,
            and coordinated dispatch.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('trustcheck')}
              className="btn-luxury-gold inline-flex items-center gap-2 rounded-sm px-6 py-3 text-sm font-semibold"
            >
              <ShieldCheck className="h-4 w-4" />
              Inspect FL TrustCheck
            </button>
            <button
              type="button"
              onClick={() => onNavigate('checkout')}
              className="inline-flex items-center gap-2 rounded-sm border border-[#C8A45D]/55 px-6 py-3 text-sm font-medium text-[#F4EFE3] hover:bg-[#154233] transition-colors"
            >
              Try Simulated Order Flow
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 8-Step High-Level Overview */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium tracking-[0.18em] text-[#8A6826] uppercase">
              At a Glance
            </p>
            <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl font-semibold text-[#0C2D22]">
              Eight Clear Steps From List to Doorstep
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {EIGHT_STEP_OVERVIEW.map((item) => (
              <div
                key={item.step}
                className="rounded-sm bg-white border border-[#0C2D22]/12 p-6 flex flex-col justify-between shadow-sm"
              >
                <div>
                  <span className="font-mono text-2xl font-semibold text-[#8A6826] tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-serif-display text-lg font-semibold text-[#0C2D22] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#506059] leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11-Stage Complete PRD Table */}
      <section className="py-16 bg-white border-y border-[#0C2D22]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.18em] text-[#8A6826] uppercase">
                Detailed Customer &amp; Platform Journey
              </p>
              <h2 className="mt-2 font-serif-display text-3xl font-semibold text-[#0C2D22]">
                Proposed 11-Stage Operating Sequence
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('custom-list')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0C2D22] hover:text-[#8A6826] transition-colors"
            >
              <ClipboardList className="h-4 w-4" />
              Try Custom Shopping List
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="overflow-x-auto rounded-sm border border-[#0C2D22]/15">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#0C2D22] text-[#F4EFE3]">
                <tr>
                  <th className="px-5 py-3.5 text-xs font-medium uppercase tracking-wider">Stage</th>
                  <th className="px-5 py-3.5 text-xs font-medium uppercase tracking-wider">Phase</th>
                  <th className="px-5 py-3.5 text-xs font-medium uppercase tracking-wider">
                    Step Title
                  </th>
                  <th className="px-5 py-3.5 text-xs font-medium uppercase tracking-wider">
                    Customer / Platform Experience
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0C2D22]/10 bg-[#FAF8F2]">
                {CUSTOMER_JOURNEY_STAGES.map((row) => (
                  <tr key={row.stage} className="hover:bg-[#F4EFE3] transition-colors">
                    <td className="px-5 py-4 font-mono font-semibold text-[#8A6826] tabular-nums whitespace-nowrap">
                      {String(row.stage).padStart(2, '0')}
                    </td>
                    <td className="px-5 py-4 text-xs font-medium uppercase tracking-wider text-[#506059] whitespace-nowrap">
                      {row.phase}
                    </td>
                    <td className="px-5 py-4 font-serif-display font-semibold text-[#0C2D22] whitespace-nowrap">
                      {row.title}
                    </td>
                    <td className="px-5 py-4 text-[#26332D] leading-relaxed">{row.shortDesc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 rounded-sm border border-[#C8A45D]/40 bg-[#F4EFE3] p-5 flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#8A6826] mt-0.5" />
            <p className="text-sm text-[#26332D] leading-relaxed">
              <strong>Prototype Disclosure:</strong> Stages such as deposit payment, vendor
              procurement, FL TrustCheck inspection logs, balance settlement, and dispatch routing
              are simulated strictly for demonstration. No live payments or operational deliveries
              are conducted through this site.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif-display text-3xl font-semibold text-[#0C2D22]">
            Explore the Sample Experience
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#506059]">
            Start with our sample catalogue or submit a custom shopping list to walk through the
            full simulated checkout flow.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="btn-luxury-gold inline-flex items-center gap-2 rounded-sm px-7 py-3.5 text-sm font-semibold"
            >
              Shop Groceries
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('freshpack')}
              className="inline-flex items-center gap-2 rounded-sm border border-[#0C2D22]/25 bg-white px-7 py-3.5 text-sm font-medium text-[#0C2D22] hover:border-[#C8A45D] transition-colors"
            >
              View FL FreshPack
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
