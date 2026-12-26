import React, { useState } from 'react';
import { ArrowRight, Clock, Layers, MapPin, Truck } from 'lucide-react';
import { DeliveryMethod, PageRoute } from '../types';
import {
  DISTANCE_BANDS,
  formatNaira,
  ILLUSTRATIVE_BATCH_GROUPS,
} from '../data/mockData';

interface BatchDeliveryPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const BatchDeliveryPage: React.FC<BatchDeliveryPageProps> = ({ onNavigate }) => {
  const [selectedMode, setSelectedMode] = useState<DeliveryMethod>('scheduled');

  return (
    <div className="min-h-screen bg-[#F4EFE3] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wider text-[#8A6826] uppercase">
            Signature Innovation · Coordinated Last-Mile Logistics
          </p>
          <h1 className="mt-2 font-serif-display text-3xl font-semibold tracking-tight text-[#0C2D22] sm:text-5xl">
            Neighbourhood Batch Delivery
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#54635C]">
            Instead of sending a separate dispatch trip for every single order, scheduled delivery
            groups nearby households in Port Harcourt into coordinated routes—making fulfilment more
            efficient and potentially lowering individual delivery costs.
          </p>
        </div>

        {/* Two delivery options interactive toggle */}
        <section className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <button
            type="button"
            onClick={() => setSelectedMode('scheduled')}
            className={`rounded-xl border p-7 text-left transition-all ${
              selectedMode === 'scheduled'
                ? 'border-[#0C2D22] bg-[#0C2D22] text-[#F4EFE3]'
                : 'border-[#26332D]/12 bg-white text-[#26332D] hover:border-[#0C2D22]/50'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium tracking-wider uppercase text-[#DEC07E]">
                Option 01 · Recommended Concept
              </span>
              <Layers
                className={`h-5 w-5 ${selectedMode === 'scheduled' ? 'text-[#DEC07E]' : 'text-[#0C2D22]'}`}
                aria-hidden="true"
              />
            </div>
            <h2 className="mt-3 font-serif-display text-2xl font-semibold">
              Scheduled Delivery (Batch Route)
            </h2>
            <p
              className={`mt-2 text-sm leading-relaxed ${
                selectedMode === 'scheduled' ? 'text-[#F4EFE3]/80' : 'text-[#54635C]'
              }`}
            >
              Select a scheduled window. Orders heading to nearby areas are grouped so
              procurement, packing, and rider dispatch happen in a coordinated sequence.
            </p>
            <p
              className={`mt-4 text-xs ${
                selectedMode === 'scheduled' ? 'text-[#DEC07E]' : 'text-[#8A6826]'
              }`}
            >
              May offer lower delivery costs (no specific saving promised)
            </p>
          </button>

          <button
            type="button"
            onClick={() => setSelectedMode('on-demand')}
            className={`rounded-xl border p-7 text-left transition-all ${
              selectedMode === 'on-demand'
                ? 'border-[#0C2D22] bg-[#0C2D22] text-[#F4EFE3]'
                : 'border-[#26332D]/12 bg-white text-[#26332D] hover:border-[#0C2D22]/50'
            }`}
          >
            <div className="flex items-center justify-between">
              <span
                className={`text-xs font-medium tracking-wider uppercase ${
                  selectedMode === 'on-demand' ? 'text-[#DEC07E]' : 'text-[#8A6826]'
                }`}
              >
                Option 02 · Direct Trip
              </span>
              <Clock
                className={`h-5 w-5 ${selectedMode === 'on-demand' ? 'text-[#DEC07E]' : 'text-[#0C2D22]'}`}
                aria-hidden="true"
              />
            </div>
            <h2 className="mt-3 font-serif-display text-2xl font-semibold">On-Demand Delivery</h2>
            <p
              className={`mt-2 text-sm leading-relaxed ${
                selectedMode === 'on-demand' ? 'text-[#F4EFE3]/80' : 'text-[#54635C]'
              }`}
            >
              A direct individual rider dispatch option outside a scheduled batch window, intended
              for urgent household needs when riders are available.
            </p>
            <p
              className={`mt-4 text-xs ${
                selectedMode === 'on-demand' ? 'text-[#F4EFE3]/75' : 'text-[#54635C]'
              }`}
            >
              Subject to availability · Standard illustrative distance bands
            </p>
          </button>
        </section>

        {/* Illustrative Route Grouping Visual */}
        <section className="mt-12 rounded-xl border border-[#26332D]/12 bg-white p-6 sm:p-8">
          <div className="flex flex-col gap-2 border-b border-[#26332D]/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#8A6826] uppercase">
                Illustrative Visual · Port Harcourt Examples Only
              </p>
              <h2 className="mt-1 font-serif-display text-2xl font-semibold text-[#0C2D22]">
                {selectedMode === 'scheduled'
                  ? 'How orders are grouped into a batch route'
                  : 'How a direct on-demand dispatch operates'}
              </h2>
            </div>
            <span className="text-xs text-[#54635C]">
              Not confirmed coverage zones or live schedules
            </span>
          </div>

          {selectedMode === 'scheduled' ? (
            <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
              {ILLUSTRATIVE_BATCH_GROUPS.map((group) => (
                <div
                  key={group.cluster}
                  className="rounded-lg border border-[#26332D]/12 bg-[#F4EFE3]/60 p-5"
                >
                  <div className="flex items-center gap-2 text-xs font-medium text-[#8A6826]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{group.cluster}</span>
                  </div>
                  <h3 className="mt-2 font-serif-display text-lg font-semibold text-[#0C2D22]">
                    {group.areaExample}
                  </h3>
                  <ul className="mt-4 space-y-2 border-y border-[#26332D]/10 py-3 text-xs text-[#26332D]">
                    {group.orders.map((order) => (
                      <li key={order} className="flex items-center justify-between font-mono tabular-nums">
                        <span>{order}</span>
                        <span className="text-[#54635C]">Grouped</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-[#0C2D22]">
                    <Truck className="h-3.5 w-3.5 text-[#C8A45D]" aria-hidden="true" />
                    <span>1 coordinated rider assignment</span>
                  </p>
                  <p className="mt-1.5 text-[11px] text-[#54635C]">{group.note}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-7 rounded-lg border border-[#26332D]/12 bg-[#F4EFE3]/60 p-6">
              <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
                <div className="max-w-lg">
                  <h3 className="font-serif-display text-xl font-semibold text-[#0C2D22]">
                    Single-order direct fulfilment
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#54635C]">
                    In the on-demand concept, once FL TrustCheck approval and balance settlement are
                    complete, one rider proceeds directly from the sorting point to the customer&apos;s
                    address without waiting for nearby batch orders.
                  </p>
                </div>
                <div className="flex items-center gap-3 text-xs font-medium text-[#0C2D22] whitespace-nowrap">
                  <span className="rounded border border-[#26332D]/15 bg-white px-3 py-2">
                    FL FreshPack
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#C8A45D]" aria-hidden="true" />
                  <span className="rounded border border-[#26332D]/15 bg-white px-3 py-2">
                    Direct Rider
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#C8A45D]" aria-hidden="true" />
                  <span className="rounded bg-[#0C2D22] px-3 py-2 text-[#F4EFE3]">Doorstep</span>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Illustrative distance fee table from PRD */}
        <section className="mt-10 overflow-hidden rounded-xl border border-[#26332D]/12 bg-white">
          <div className="border-b border-[#26332D]/10 px-6 py-4 sm:px-8">
            <h2 className="font-serif-display text-xl font-semibold text-[#0C2D22]">
              Illustrative delivery distance bands
            </h2>
            <p className="text-xs text-[#54635C]">
              Prototype assumptions from the PRD — not verified market tariffs.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#26332D]/10 bg-[#F4EFE3]/70 text-xs text-[#54635C]">
                <tr>
                  <th className="px-6 py-3 font-medium">Distance band</th>
                  <th className="px-6 py-3 font-medium">Description</th>
                  <th className="px-6 py-3 font-medium text-right">Illustrative fee</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#26332D]/10">
                {DISTANCE_BANDS.map((band) => (
                  <tr key={band.id}>
                    <td className="px-6 py-3.5 font-medium text-[#0C2D22]">{band.label}</td>
                    <td className="px-6 py-3.5 text-[#54635C]">{band.rangeText}</td>
                    <td className="px-6 py-3.5 text-right font-mono font-medium tabular-nums text-[#0C2D22]">
                      {band.fee === null ? 'Custom quote' : formatNaira(band.fee)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-[#54635C]">
            Illustrative concept only · No live rider fleet or GPS tracking is implemented.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="inline-flex items-center gap-2 rounded-md bg-[#0C2D22] px-5 py-3 text-sm font-medium text-[#F4EFE3] hover:bg-[#071D16] transition-colors"
          >
            <span>Try Ordering Demo</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
