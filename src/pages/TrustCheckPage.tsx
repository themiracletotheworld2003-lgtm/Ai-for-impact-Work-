import React, { useState } from 'react';
import {
  ArrowRight,
  Camera,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Scale,
  AlertCircle,
} from 'lucide-react';
import { PageRoute } from '../types';
import {
  calculateProcurementFee,
  DEPOSIT_RATE,
  formatNaira,
  TRUSTCHECK_SAMPLE_ITEMS,
} from '../data/mockData';
import { SafeImage } from '../components/SafeImage';

interface TrustCheckPageProps {
  onNavigate: (route: PageRoute) => void;
}

type ApprovalState = 'pending' | 'approved' | 'adjustment';

export const TrustCheckPage: React.FC<TrustCheckPageProps> = ({ onNavigate }) => {
  const [approvalState, setApprovalState] = useState<ApprovalState>('pending');
  const [selectedItemId, setSelectedItemId] = useState<string>(TRUSTCHECK_SAMPLE_ITEMS[0].id);

  const selectedItem =
    TRUSTCHECK_SAMPLE_ITEMS.find((i) => i.id === selectedItemId) ?? TRUSTCHECK_SAMPLE_ITEMS[0];

  const requestedSubtotal = TRUSTCHECK_SAMPLE_ITEMS.reduce(
    (sum, i) => sum + i.requestedQty * i.estimatedUnitPrice,
    0
  );
  const verifiedSubtotal = TRUSTCHECK_SAMPLE_ITEMS.reduce(
    (sum, i) => sum + i.verifiedQty * i.actualUnitPrice,
    0
  );
  const serviceFee = calculateProcurementFee(verifiedSubtotal);
  const deliveryFee = 1000; // Illustrative 0–5 km band
  const verifiedGrandTotal = verifiedSubtotal + serviceFee + deliveryFee;
  const illustrativeDeposit = Math.round(
    (requestedSubtotal + calculateProcurementFee(requestedSubtotal) + deliveryFee) * DEPOSIT_RATE
  );
  const remainingBalance = verifiedGrandTotal - illustrativeDeposit;

  return (
    <div className="min-h-screen bg-[#F4EFE3] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero intro */}
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wider text-[#8A6826] uppercase">
            Signature Innovation · Centrepiece Verification Concept
          </p>
          <h1 className="mt-2 font-serif-display text-3xl font-semibold tracking-tight text-[#0C2D22] sm:text-5xl text-balance">
            FL TrustCheck
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#54635C]">
            FL TrustCheck is Faith Line Groceries&apos; proposed independent product checking step
            before dispatch. After sourcing, every weight-sensitive item is weighed digitally,
            visually inspected, photographed, and logged with actual purchase prices so you can
            review and approve your final order with clarity.
          </p>
        </div>

        {/* 6-Step TrustCheck Workflow */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {[
            { num: '01', label: 'Order Placed', desc: 'Customer submits catalogue items or list.' },
            { num: '02', label: 'Sourced', desc: 'Agent procures from existing vendors.' },
            { num: '03', label: 'Weighed', desc: 'Weight-sensitive items weighed digitally.' },
            { num: '04', label: 'Inspected', desc: 'Visual condition & specs checked.' },
            { num: '05', label: 'Recorded', desc: 'Photos, weights & actual prices logged.' },
            { num: '06', label: 'Approved', desc: 'Customer approves before fulfilment.' },
          ].map((step) => (
            <div
              key={step.num}
              className="rounded-lg border border-[#26332D]/12 bg-white p-4"
            >
              <span className="font-mono text-xs font-medium text-[#8A6826] tabular-nums">
                {step.num}
              </span>
              <h2 className="mt-1 text-sm font-semibold text-[#0C2D22]">{step.label}</h2>
              <p className="mt-1 text-xs leading-relaxed text-[#54635C]">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Interactive Sample Verification Record */}
        <section className="mt-12 overflow-hidden rounded-xl border border-[#C8A45D]/40 bg-white shadow-sm">
          <div className="emerald-hero-surface flex flex-col gap-4 border-b border-[#C8A45D]/35 px-6 py-6 text-[#F4EFE3] sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <p className="text-xs text-[#DEC07E] tracking-wider uppercase">
                Illustrative Demo Data · Sample Verification Report
              </p>
              <h2 className="mt-1 font-serif-display text-2xl font-semibold">
                Order Reference FL-DEMO-014
              </h2>
            </div>

            <div className="text-left sm:text-right">
              <p className="text-xs text-[#F4EFE3]/70">Approval Status</p>
              <p className="text-sm font-semibold text-[#DEC07E]">
                {approvalState === 'approved'
                  ? 'Approved by Customer (Demo)'
                  : approvalState === 'adjustment'
                  ? 'Adjustment Requested (Demo)'
                  : 'Awaiting Customer Approval'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Table list */}
            <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-[#26332D]/12">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-[#26332D]/10 bg-[#F4EFE3]/70 text-xs text-[#54635C]">
                    <tr>
                      <th className="px-6 py-3 font-medium">Product</th>
                      <th className="px-4 py-3 font-medium">Requested</th>
                      <th className="px-4 py-3 font-medium">Verified</th>
                      <th className="px-4 py-3 font-medium">Variance</th>
                      <th className="px-6 py-3 font-medium text-right">Actual Cost</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#26332D]/10">
                    {TRUSTCHECK_SAMPLE_ITEMS.map((item) => {
                      const diff = item.verifiedQty - item.requestedQty;
                      const isSelected = item.id === selectedItemId;
                      return (
                        <tr
                          key={item.id}
                          onClick={() => setSelectedItemId(item.id)}
                          className={`cursor-pointer transition-colors ${
                            isSelected ? 'bg-[#F4EFE3]' : 'hover:bg-[#F4EFE3]/50'
                          }`}
                        >
                          <td className="px-6 py-4">
                            <p className="font-semibold text-[#0C2D22]">{item.name}</p>
                            <p className="text-xs text-[#54635C]">{item.category}</p>
                          </td>
                          <td className="px-4 py-4 font-mono tabular-nums text-[#54635C]">
                            {item.requestedQty} {item.unit}
                          </td>
                          <td className="px-4 py-4 font-mono font-semibold tabular-nums text-[#0C2D22]">
                            {item.verifiedQty} {item.unit}
                          </td>
                          <td className="px-4 py-4 text-xs tabular-nums text-[#8A6826]">
                            {diff === 0
                              ? 'Exact match'
                              : diff > 0
                              ? `+${diff.toFixed(2)} ${item.unit}`
                              : `${diff.toFixed(2)} ${item.unit}`}
                          </td>
                          <td className="px-6 py-4 text-right font-mono font-medium tabular-nums text-[#0C2D22]">
                            {formatNaira(item.verifiedQty * item.actualUnitPrice)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Financial reconciliation strip */}
              <div className="border-t border-[#26332D]/10 bg-[#F4EFE3]/50 px-6 py-5 space-y-2 text-sm">
                <div className="flex justify-between text-[#54635C]">
                  <span>Estimated grocery total (requested weights)</span>
                  <span className="font-mono tabular-nums">{formatNaira(requestedSubtotal)}</span>
                </div>
                <div className="flex justify-between text-[#0C2D22] font-medium">
                  <span>Verified grocery subtotal (actual weights)</span>
                  <span className="font-mono tabular-nums">{formatNaira(verifiedSubtotal)}</span>
                </div>
                <div className="flex justify-between text-[#54635C]">
                  <span>Illustrative procurement service fee</span>
                  <span className="font-mono tabular-nums">{formatNaira(serviceFee)}</span>
                </div>
                <div className="flex justify-between text-[#54635C]">
                  <span>Illustrative delivery fee (0–5 km band)</span>
                  <span className="font-mono tabular-nums">{formatNaira(deliveryFee)}</span>
                </div>
                <div className="flex justify-between border-t border-[#26332D]/12 pt-2 text-base font-semibold text-[#0C2D22]">
                  <span>Final Verified Total (Illustrative)</span>
                  <span className="font-mono tabular-nums">{formatNaira(verifiedGrandTotal)}</span>
                </div>
                <div className="flex justify-between text-xs text-[#8A6826]">
                  <span>Less illustrative 50% deposit assumption</span>
                  <span className="font-mono tabular-nums">-{formatNaira(illustrativeDeposit)}</span>
                </div>
                <div className="flex justify-between text-sm font-semibold text-[#0C2D22]">
                  <span>Simulated remaining balance</span>
                  <span className="font-mono tabular-nums">{formatNaira(remainingBalance)}</span>
                </div>
              </div>
            </div>

            {/* Selected Item Inspection Detail */}
            <div className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between bg-white">
              <div>
                <p className="text-xs font-medium tracking-wider text-[#8A6826] uppercase">
                  Inspection Evidence · Select any row
                </p>
                <h3 className="mt-1 font-serif-display text-2xl font-semibold text-[#0C2D22]">
                  {selectedItem.name}
                </h3>

                <div className="mt-4 aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#26332D]/10 bg-[#EAE4D5]">
                  <SafeImage
                    src={selectedItem.image}
                    alt={`Illustrative inspection photograph for ${selectedItem.name}`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-2 flex items-center gap-1.5 text-[11px] text-[#54635C]">
                  <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Illustrative product photograph — not from a live order</span>
                </p>

                <dl className="mt-5 space-y-3 text-sm">
                  <div className="flex items-start gap-2.5">
                    <Scale className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A45D]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-[#54635C]">Digital weighing log</dt>
                      <dd className="font-medium text-[#0C2D22]">{selectedItem.scaleReadingNote}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <ClipboardCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A45D]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-[#54635C]">Visual condition check</dt>
                      <dd className="text-[#26332D]">{selectedItem.conditionCheck}</dd>
                    </div>
                  </div>
                  <div>
                    <dt className="text-xs text-[#54635C]">Inspector note</dt>
                    <dd className="mt-0.5 text-[#54635C]">{selectedItem.inspectorNote}</dd>
                  </div>
                </dl>
              </div>

              {/* Approval actions */}
              <div className="mt-6 border-t border-[#26332D]/10 pt-5 space-y-3">
                {approvalState === 'approved' && (
                  <div className="flex items-start gap-2 rounded-md border border-[#0C2D22]/20 bg-[#F4EFE3] p-3 text-xs text-[#0C2D22]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[#0C2D22]" />
                    <span>
                      Demo approved. In the full customer journey, you would now settle the
                      remaining balance before FL FreshPack sealing and dispatch.
                    </span>
                  </div>
                )}
                {approvalState === 'adjustment' && (
                  <div className="flex items-start gap-2 rounded-md border border-[#C8A45D] bg-[#F4EFE3] p-3 text-xs text-[#26332D]">
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#8A6826]" />
                    <span>
                      Demo adjustment flagged. Customer concerns are addressed before final
                      balance settlement or packaging begins.
                    </span>
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setApprovalState('approved')}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md bg-[#0C2D22] px-4 py-2.5 text-xs font-medium text-[#F4EFE3] hover:bg-[#071D16] transition-colors min-h-[40px]"
                  >
                    <Check className="h-3.5 w-3.5" />
                    <span>Approve Final Order</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setApprovalState('adjustment')}
                    className="rounded-md border border-[#26332D]/20 px-4 py-2.5 text-xs font-medium text-[#26332D] hover:bg-[#EAE4D5] transition-colors min-h-[40px]"
                  >
                    Request Check
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Scope & honesty disclaimer */}
        <div className="mt-8 rounded-lg border border-[#26332D]/12 bg-white p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <h3 className="text-sm font-semibold text-[#0C2D22]">Important clarification</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#54635C]">
              FL TrustCheck represents a proposed visual inspection, digital weighing, photograph
              recording, and transparent price-approval process. It does not constitute laboratory
              testing, microbiological analysis, or official food safety certification. All numbers
              above are illustrative demonstration records.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('freshpack')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0C2D22] hover:text-[#8A6826] whitespace-nowrap shrink-0"
          >
            <span>Next: FL FreshPack</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
