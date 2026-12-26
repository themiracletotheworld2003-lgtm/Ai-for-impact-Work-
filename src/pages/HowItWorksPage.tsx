import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageRoute } from '../types';
import { CUSTOMER_JOURNEY_STAGES, EIGHT_STEP_OVERVIEW } from '../data/mockData';

interface HowItWorksPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const HowItWorksPage: React.FC<HowItWorksPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#F4EFE3] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wider text-[#8A6826] uppercase">
            End-to-End Customer Journey
          </p>
          <h1 className="mt-2 font-serif-display text-3xl font-semibold tracking-tight text-[#0C2D22] sm:text-5xl">
            How Faith Line works
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#54635C]">
            Every step is designed to balance convenience with transparent procurement and clear
            customer approval—so you always know what is being purchased before it reaches your
            door.
          </p>
        </div>

        {/* 8-Step Summary Grid */}
        <section className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {EIGHT_STEP_OVERVIEW.map((step) => (
            <div key={step.step} className="rounded-xl border border-[#26332D]/12 bg-white p-6">
              <span className="font-mono text-xs font-semibold text-[#8A6826] tabular-nums">
                Step {step.step}
              </span>
              <h2 className="mt-2 font-serif-display text-lg font-semibold text-[#0C2D22] leading-snug">
                {step.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#54635C]">{step.detail}</p>
            </div>
          ))}
        </section>

        {/* Full 11-Stage PRD Journey Table */}
        <section className="mt-14 overflow-hidden rounded-xl border border-[#26332D]/12 bg-white">
          <div className="border-b border-[#26332D]/10 px-6 py-5 sm:px-8">
            <h2 className="font-serif-display text-2xl font-semibold text-[#0C2D22]">
              Complete 11-stage proposed workflow
            </h2>
            <p className="mt-1 text-sm text-[#54635C]">
              Detailed progression from discovery to simulated proof of delivery.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#26332D]/10 bg-[#F4EFE3]/70 text-xs text-[#54635C]">
                <tr>
                  <th className="px-6 py-3 font-medium">Stage</th>
                  <th className="px-4 py-3 font-medium">Phase</th>
                  <th className="px-6 py-3 font-medium">Customer / Platform Experience</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#26332D]/10">
                {CUSTOMER_JOURNEY_STAGES.map((item) => (
                  <tr key={item.stage}>
                    <td className="px-6 py-3.5 font-semibold text-[#0C2D22] whitespace-nowrap">
                      <span className="font-mono text-xs text-[#8A6826] mr-2 tabular-nums">
                        {String(item.stage).padStart(2, '0')}
                      </span>
                      {item.title}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#54635C] whitespace-nowrap">
                      {item.phase}
                    </td>
                    <td className="px-6 py-3.5 text-[#26332D]">{item.shortDesc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* CTAs */}
        <div className="mt-12 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('checkout')}
            className="inline-flex items-center gap-2 rounded-md bg-[#0C2D22] px-6 py-3 text-sm font-medium text-[#F4EFE3] hover:bg-[#071D16] transition-colors"
          >
            <span>Walk Through Interactive Order Demo</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('trustcheck')}
            className="rounded-md border border-[#0C2D22]/30 bg-white px-6 py-3 text-sm font-medium text-[#0C2D22] hover:bg-[#EAE4D5] transition-colors"
          >
            Inspect FL TrustCheck
          </button>
        </div>
      </div>
    </div>
  );
};
