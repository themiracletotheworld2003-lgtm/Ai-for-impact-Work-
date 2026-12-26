import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  PackageCheck,
  RotateCcw,
  Scale,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import {
  CartItem,
  CheckoutStage,
  DeliveryMethod,
  DistanceBand,
  PageRoute,
  SubmittedCustomOrder,
} from '../types';
import {
  calculateProcurementFee,
  DEPOSIT_RATE,
  DISTANCE_BANDS,
  formatNaira,
  getDeliveryFee,
  TRUSTCHECK_SAMPLE_ITEMS,
} from '../data/mockData';

interface CheckoutPageProps {
  items: CartItem[];
  customOrderSeed: SubmittedCustomOrder | null;
  deliveryMethod: DeliveryMethod;
  onChangeDeliveryMethod: (m: DeliveryMethod) => void;
  distanceBand: DistanceBand;
  onChangeDistanceBand: (b: DistanceBand) => void;
  onClearCart: () => void;
  onNavigate: (route: PageRoute) => void;
}

const STAGE_ORDER: CheckoutStage[] = [
  'review',
  'deposit-confirmed',
  'procuring',
  'trustcheck',
  'balance-due',
  'freshpack',
  'dispatch',
  'completed',
];

const STAGE_LABELS: Record<CheckoutStage, string> = {
  review: 'Estimate',
  'deposit-confirmed': 'Deposit',
  procuring: 'Procure',
  trustcheck: 'TrustCheck',
  'balance-due': 'Balance',
  freshpack: 'FreshPack',
  dispatch: 'Dispatch',
  completed: 'Complete',
};

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  items,
  customOrderSeed,
  deliveryMethod,
  onChangeDeliveryMethod,
  distanceBand,
  onChangeDistanceBand,
  onClearCart,
  onNavigate,
}) => {
  const [stage, setStage] = useState<CheckoutStage>('review');
  const [fullName, setFullName] = useState(customOrderSeed?.customer.fullName || '');
  const [phone, setPhone] = useState(customOrderSeed?.customer.phone || '');
  const [address, setAddress] = useState(customOrderSeed?.customer.address || '');
  const [notes, setNotes] = useState(customOrderSeed?.customer.additionalNotes || '');
  const [error, setError] = useState<string | null>(null);
  const [orderRef] = useState(
    () => customOrderSeed?.reference || `FL-DEMO-${Math.floor(1000 + Math.random() * 9000)}`
  );

  // Use real cart items if available, else submitted custom order, else PRD sample record
  const usingCart = items.length > 0;
  const usingCustomOrder = !usingCart && customOrderSeed !== null;

  const estimatedSubtotal = useMemo(() => {
    if (usingCart) {
      return items.reduce((sum, i) => sum + i.product.indicativePrice * i.quantity, 0);
    }
    if (usingCustomOrder && customOrderSeed) {
      return customOrderSeed.items.length * 4500;
    }
    return TRUSTCHECK_SAMPLE_ITEMS.reduce(
      (sum, i) => sum + i.requestedQty * i.estimatedUnitPrice,
      0
    );
  }, [usingCart, usingCustomOrder, items, customOrderSeed]);

  const estimatedProcurementFee = calculateProcurementFee(estimatedSubtotal);
  const deliveryFee = getDeliveryFee(distanceBand);
  const numericDeliveryFee = deliveryFee ?? 0;
  const estimatedGrandTotal = estimatedSubtotal + estimatedProcurementFee + numericDeliveryFee;
  const illustrativeDeposit = Math.round(estimatedGrandTotal * DEPOSIT_RATE);

  // Simulated verified lines for FL TrustCheck step
  const verifiedLines = useMemo(() => {
    if (usingCart) {
      return items.map((item, idx) => {
        // Gentle illustrative variance on weight-sensitive items only
        const variance = item.product.weightSensitive
          ? idx % 2 === 0
            ? 0.05
            : -0.05
          : 0;
        const verifiedQty = Math.max(0.5, Number((item.quantity + variance).toFixed(2)));
        return {
          id: item.product.id,
          name: item.product.name,
          unit: item.product.unit.replace(/^per\s+/i, ''),
          requestedQty: item.quantity,
          verifiedQty,
          unitPrice: item.product.indicativePrice,
          note:
            variance === 0
              ? 'Exact match checked'
              : variance > 0
              ? 'Slightly over to preserve full portion (demo)'
              : 'Slightly under requested weight (demo)',
        };
      });
    }
    if (usingCustomOrder && customOrderSeed) {
      return customOrderSeed.items.map((item) => {
        const parsedQty = parseFloat(item.quantity);
        const safeQty = Number.isFinite(parsedQty) && parsedQty > 0 ? parsedQty : 1;
        const illustrativeUnitPrice = Math.round(4500 / safeQty);
        return {
          id: item.id,
          name: item.name,
          unit: item.unit || 'unit',
          requestedQty: safeQty,
          verifiedQty: safeQty,
          unitPrice: illustrativeUnitPrice,
          note: item.notes || 'Visual condition & quantity check simulated',
        };
      });
    }
    return TRUSTCHECK_SAMPLE_ITEMS.map((item) => ({
      id: item.id,
      name: item.name,
      unit: item.unit,
      requestedQty: item.requestedQty,
      verifiedQty: item.verifiedQty,
      unitPrice: item.actualUnitPrice,
      note: item.inspectorNote,
    }));
  }, [usingCart, usingCustomOrder, items, customOrderSeed]);

  const verifiedSubtotal = verifiedLines.reduce(
    (sum, line) => sum + line.verifiedQty * line.unitPrice,
    0
  );
  const verifiedProcurementFee = calculateProcurementFee(verifiedSubtotal);
  const verifiedGrandTotal = verifiedSubtotal + verifiedProcurementFee + numericDeliveryFee;
  const balanceDue = Math.max(0, verifiedGrandTotal - illustrativeDeposit);

  const stageIndex = STAGE_ORDER.indexOf(stage);

  const handleSimulateDeposit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!fullName.trim() || !phone.trim() || !address.trim()) {
      setError('Please enter your name, phone number, and Port Harcourt delivery address.');
      return;
    }
    setStage('deposit-confirmed');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetDemo = () => {
    setStage('review');
    setError(null);
    if (usingCart) {
      onClearCart();
    }
    onNavigate('shop');
  };

  return (
    <div className="min-h-screen bg-[#F4EFE3] py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#8A6826] uppercase">
              Prototype Checkout Simulation · No Real Payment
            </p>
            <h1 className="mt-1 font-serif-display text-3xl font-semibold tracking-tight text-[#0C2D22] sm:text-4xl">
              {stage === 'review' ? 'Simulated Checkout & Deposit' : `Order Demo · ${orderRef}`}
            </h1>
          </div>
          {!usingCart && !customOrderSeed && stage === 'review' && (
            <span className="text-xs text-[#54635C]">
              Previewing with sample Chicken, Beef &amp; Fish order
            </span>
          )}
        </div>

        {/* Stage Progress Bar */}
        <div className="mt-8 overflow-x-auto pb-2">
          <div className="flex min-w-[600px] items-center justify-between rounded-lg border border-[#26332D]/12 bg-white px-4 py-3">
            {STAGE_ORDER.map((s, idx) => {
              const isDone = idx < stageIndex;
              const isCurrent = idx === stageIndex;
              return (
                <div key={s} className="flex items-center gap-2 text-xs">
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full font-mono text-[11px] font-medium tabular-nums ${
                      isDone
                        ? 'bg-[#C8A45D] text-[#071D16]'
                        : isCurrent
                        ? 'bg-[#0C2D22] text-[#F4EFE3]'
                        : 'border border-[#26332D]/20 text-[#54635C]'
                    }`}
                  >
                    {isDone ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                  </span>
                  <span
                    className={
                      isCurrent
                        ? 'font-semibold text-[#0C2D22]'
                        : isDone
                        ? 'text-[#26332D]'
                        : 'text-[#54635C]'
                    }
                  >
                    {STAGE_LABELS[s]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Stage Content */}
        {stage === 'review' && (
          <form onSubmit={handleSimulateDeposit} noValidate className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Form */}
            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-xl border border-[#26332D]/12 bg-white p-6 sm:p-7 space-y-5">
                <h2 className="font-serif-display text-xl font-semibold text-[#0C2D22]">
                  Delivery Information
                </h2>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="co-name" className="block text-xs font-medium text-[#26332D] mb-1.5">
                      Full name *
                    </label>
                    <input
                      id="co-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your name (demo)"
                      className="w-full rounded-md border border-[#26332D]/20 bg-white px-3.5 py-2.5 text-sm text-[#26332D] focus:border-[#0C2D22] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="co-phone" className="block text-xs font-medium text-[#26332D] mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="co-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g., 080..."
                      className="w-full rounded-md border border-[#26332D]/20 bg-white px-3.5 py-2.5 text-sm text-[#26332D] focus:border-[#0C2D22] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="co-address" className="block text-xs font-medium text-[#26332D] mb-1.5">
                    Port Harcourt delivery address *
                  </label>
                  <input
                    id="co-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Street or estate (illustrative demo entry)"
                    className="w-full rounded-md border border-[#26332D]/20 bg-white px-3.5 py-2.5 text-sm text-[#26332D] focus:border-[#0C2D22] focus:outline-none"
                  />
                </div>

                <div>
                  <p className="text-xs font-medium text-[#26332D] mb-2">Delivery preference</p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => onChangeDeliveryMethod('scheduled')}
                      className={`rounded-md border p-3.5 text-left transition-colors ${
                        deliveryMethod === 'scheduled'
                          ? 'border-[#0C2D22] bg-[#0C2D22] text-[#F4EFE3]'
                          : 'border-[#26332D]/15 bg-[#F4EFE3]/50 text-[#26332D]'
                      }`}
                    >
                      <span className="block text-sm font-semibold">Scheduled Batch</span>
                      <span className={`block text-xs ${deliveryMethod === 'scheduled' ? 'text-[#F4EFE3]/80' : 'text-[#54635C]'}`}>
                        Grouped neighbourhood route
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeDeliveryMethod('on-demand')}
                      className={`rounded-md border p-3.5 text-left transition-colors ${
                        deliveryMethod === 'on-demand'
                          ? 'border-[#0C2D22] bg-[#0C2D22] text-[#F4EFE3]'
                          : 'border-[#26332D]/15 bg-[#F4EFE3]/50 text-[#26332D]'
                      }`}
                    >
                      <span className="block text-sm font-semibold">On-Demand</span>
                      <span className={`block text-xs ${deliveryMethod === 'on-demand' ? 'text-[#F4EFE3]/80' : 'text-[#54635C]'}`}>
                        Subject to availability
                      </span>
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="co-distance" className="block text-xs font-medium text-[#26332D] mb-1.5">
                    Illustrative distance band
                  </label>
                  <select
                    id="co-distance"
                    value={distanceBand}
                    onChange={(e) => onChangeDistanceBand(e.target.value as DistanceBand)}
                    className="w-full rounded-md border border-[#26332D]/20 bg-white px-3.5 py-2.5 text-sm text-[#26332D] focus:border-[#0C2D22] focus:outline-none"
                  >
                    {DISTANCE_BANDS.map((band) => (
                      <option key={band.id} value={band.id}>
                        {band.label} — {band.fee === null ? 'Custom quote' : formatNaira(band.fee)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="co-notes" className="block text-xs font-medium text-[#26332D] mb-1.5">
                    Additional notes (optional)
                  </label>
                  <textarea
                    id="co-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Packaging preferences or gate note"
                    className="w-full rounded-md border border-[#26332D]/20 bg-white px-3.5 py-2.5 text-sm text-[#26332D] focus:border-[#0C2D22] focus:outline-none"
                  />
                </div>

                {error && (
                  <div role="alert" className="rounded-md border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
                    {error}
                  </div>
                )}
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-[#26332D]/12 bg-white p-6 sm:p-7 space-y-5">
                <h2 className="font-serif-display text-xl font-semibold text-[#0C2D22]">
                  Order Summary
                </h2>

                <ul className="divide-y divide-[#26332D]/10 text-sm">
                  {verifiedLines.map((line) => (
                    <li key={line.id} className="flex items-start justify-between gap-3 py-2.5">
                      <div>
                        <p className="font-medium text-[#26332D]">{line.name}</p>
                        <p className="text-xs text-[#54635C]">
                          Qty: {line.requestedQty} {line.unit}
                        </p>
                      </div>
                      <span className="font-mono tabular-nums text-[#0C2D22]">
                        {formatNaira(line.requestedQty * line.unitPrice)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="space-y-2 border-t border-[#26332D]/12 pt-4 text-sm">
                  <div className="flex justify-between text-[#54635C]">
                    <span>Estimated grocery cost</span>
                    <span className="font-mono tabular-nums text-[#26332D]">
                      {formatNaira(estimatedSubtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#54635C]">
                    <span>Illustrative procurement fee</span>
                    <span className="font-mono tabular-nums text-[#26332D]">
                      {formatNaira(estimatedProcurementFee)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#54635C]">
                    <span>Illustrative delivery fee</span>
                    <span className="font-mono tabular-nums text-[#26332D]">
                      {deliveryFee === null ? 'Custom quote' : formatNaira(deliveryFee)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[#26332D]/10 pt-2 text-base font-semibold text-[#0C2D22]">
                    <span>Estimated Total</span>
                    <span className="font-mono tabular-nums">{formatNaira(estimatedGrandTotal)}</span>
                  </div>
                </div>

                <div className="rounded-lg bg-[#F4EFE3] p-4 space-y-1.5 text-sm">
                  <div className="flex justify-between font-semibold text-[#0C2D22]">
                    <span>Illustrative 50% deposit</span>
                    <span className="font-mono tabular-nums text-[#8A6826]">
                      {formatNaira(illustrativeDeposit)}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-[#54635C]">
                    <span>Outstanding balance (est.)</span>
                    <span className="font-mono tabular-nums">
                      {formatNaira(estimatedGrandTotal - illustrativeDeposit)}
                    </span>
                  </div>
                  <p className="pt-1 text-[11px] text-[#54635C]">
                    Prototype assumption: final balance is recalculated after FL TrustCheck
                    verification and customer approval.
                  </p>
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-[#0C2D22] px-5 py-3.5 text-sm font-medium text-[#F4EFE3] hover:bg-[#071D16] transition-colors min-h-[44px]"
                >
                  <span>Simulate Deposit Payment ({formatNaira(illustrativeDeposit)})</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <p className="text-center text-[11px] text-[#54635C]">
                  No payment gateway is connected · Safe competition demonstration
                </p>
              </div>
            </div>
          </form>
        )}

        {stage === 'deposit-confirmed' && (
          <div className="mt-8 rounded-xl border border-[#26332D]/12 bg-white p-8 sm:p-10">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-7 w-7 text-[#C8A45D]" />
              <div>
                <p className="text-xs font-medium text-[#8A6826] uppercase">Simulated Stage 4 · Deposit</p>
                <h2 className="font-serif-display text-2xl font-semibold text-[#0C2D22]">
                  Illustrative deposit recorded ({formatNaira(illustrativeDeposit)})
                </h2>
              </div>
            </div>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#54635C]">
              This simulates Faith Line receiving your initial 50% deposit assumption for order{' '}
              <span className="font-mono font-medium text-[#0C2D22]">{orderRef}</span>. No actual
              charge occurred. Next, Faith Line coordinates procurement through existing local
              vendors.
            </p>
            <button
              type="button"
              onClick={() => setStage('procuring')}
              className="mt-7 inline-flex items-center gap-2 rounded-md bg-[#0C2D22] px-6 py-3 text-sm font-medium text-[#F4EFE3] hover:bg-[#071D16] transition-colors"
            >
              <span>Advance to Simulated Procurement</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {stage === 'procuring' && (
          <div className="mt-8 rounded-xl border border-[#26332D]/12 bg-white p-8 sm:p-10">
            <ShoppingBag className="h-7 w-7 text-[#C8A45D]" />
            <p className="mt-3 text-xs font-medium text-[#8A6826] uppercase">Simulated Stage 5 · Procurement</p>
            <h2 className="mt-1 font-serif-display text-2xl font-semibold text-[#0C2D22]">
              Coordinating purchases with existing vendors
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#54635C]">
              In the proposed model, procurement agents source your groceries directly from local
              vendors rather than holding a large owned warehouse inventory. Once items arrive at
              the sorting point, they move to FL TrustCheck.
            </p>
            <button
              type="button"
              onClick={() => setStage('trustcheck')}
              className="mt-7 inline-flex items-center gap-2 rounded-md bg-[#0C2D22] px-6 py-3 text-sm font-medium text-[#F4EFE3] hover:bg-[#071D16] transition-colors"
            >
              <span>View Sample FL TrustCheck Verification</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {stage === 'trustcheck' && (
          <div className="mt-8 overflow-hidden rounded-xl border border-[#26332D]/12 bg-white">
            <div className="bg-[#0C2D22] px-6 py-5 text-[#F4EFE3] sm:px-8">
              <div className="flex items-center gap-2 text-xs text-[#DEC07E] uppercase">
                <Scale className="h-4 w-4" />
                <span>Simulated Stages 6 &amp; 7 · FL TrustCheck &amp; Approval</span>
              </div>
              <h2 className="mt-1 font-serif-display text-2xl font-semibold">
                Review verified quantities before approving
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#26332D]/10 bg-[#F4EFE3]/70 text-xs text-[#54635C]">
                  <tr>
                    <th className="px-6 py-3 font-medium">Item</th>
                    <th className="px-4 py-3 font-medium">Requested</th>
                    <th className="px-4 py-3 font-medium">Verified</th>
                    <th className="px-4 py-3 font-medium">Note</th>
                    <th className="px-6 py-3 font-medium text-right">Final Cost</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#26332D]/10">
                  {verifiedLines.map((line) => (
                    <tr key={line.id}>
                      <td className="px-6 py-4 font-semibold text-[#0C2D22]">{line.name}</td>
                      <td className="px-4 py-4 font-mono tabular-nums text-[#54635C]">
                        {line.requestedQty} {line.unit}
                      </td>
                      <td className="px-4 py-4 font-mono font-semibold tabular-nums text-[#0C2D22]">
                        {line.verifiedQty} {line.unit}
                      </td>
                      <td className="px-4 py-4 text-xs text-[#54635C]">{line.note}</td>
                      <td className="px-6 py-4 text-right font-mono tabular-nums text-[#0C2D22]">
                        {formatNaira(line.verifiedQty * line.unitPrice)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col gap-5 border-t border-[#26332D]/12 bg-[#F4EFE3]/60 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <div className="space-y-1 text-sm">
                <p className="text-[#54635C]">
                  Final verified total (incl. fees):{' '}
                  <span className="font-mono font-semibold tabular-nums text-[#0C2D22]">
                    {formatNaira(verifiedGrandTotal)}
                  </span>
                </p>
                <p className="text-xs text-[#8A6826]">
                  Deposit simulated: -{formatNaira(illustrativeDeposit)} · Balance due:{' '}
                  <span className="font-mono font-semibold tabular-nums">
                    {formatNaira(balanceDue)}
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStage('balance-due')}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0C2D22] px-6 py-3 text-sm font-medium text-[#F4EFE3] hover:bg-[#071D16] transition-colors shrink-0"
              >
                <Check className="h-4 w-4" />
                <span>Approve Verified Order</span>
              </button>
            </div>
          </div>
        )}

        {stage === 'balance-due' && (
          <div className="mt-8 rounded-xl border border-[#26332D]/12 bg-white p-8 sm:p-10">
            <p className="text-xs font-medium text-[#8A6826] uppercase">Simulated Stage 8 · Balance</p>
            <h2 className="mt-1 font-serif-display text-2xl font-semibold text-[#0C2D22]">
              Order approved — simulate remaining balance
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-[#54635C]">
              Thank you for approving the FL TrustCheck summary. Below is the illustrative remaining
              balance calculated after deducting your simulated 50% deposit assumption.
            </p>
            <div className="mt-6 max-w-md rounded-lg bg-[#F4EFE3] p-5 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-[#54635C]">Approved verified total</span>
                <span className="font-mono tabular-nums text-[#0C2D22]">
                  {formatNaira(verifiedGrandTotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#8A6826]">
                <span>Illustrative deposit paid</span>
                <span className="font-mono tabular-nums">-{formatNaira(illustrativeDeposit)}</span>
              </div>
              <div className="flex justify-between border-t border-[#26332D]/12 pt-2 font-semibold text-[#0C2D22]">
                <span>Simulated balance to settle</span>
                <span className="font-mono tabular-nums">{formatNaira(balanceDue)}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setStage('freshpack')}
              className="mt-7 inline-flex items-center gap-2 rounded-md bg-[#0C2D22] px-6 py-3 text-sm font-medium text-[#F4EFE3] hover:bg-[#071D16] transition-colors"
            >
              <span>Simulate Balance Settlement</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {stage === 'freshpack' && (
          <div className="mt-8 rounded-xl border border-[#26332D]/12 bg-white p-8 sm:p-10">
            <PackageCheck className="h-7 w-7 text-[#C8A45D]" />
            <p className="mt-3 text-xs font-medium text-[#8A6826] uppercase">Simulated Stage 9 · FL FreshPack</p>
            <h2 className="mt-1 font-serif-display text-2xl font-semibold text-[#0C2D22]">
              Sorting &amp; packaging by grocery category
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#54635C]">
              Meat and fish are sealed in food-grade leak-resistant containers inside insulated cold
              boxes. Vegetables go in breathable produce bags, dry grains stay sealed separately, and
              household items travel in their own branded bag.
            </p>
            <button
              type="button"
              onClick={() => setStage('dispatch')}
              className="mt-7 inline-flex items-center gap-2 rounded-md bg-[#0C2D22] px-6 py-3 text-sm font-medium text-[#F4EFE3] hover:bg-[#071D16] transition-colors"
            >
              <span>Simulate Dispatch Assignment</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {stage === 'dispatch' && (
          <div className="mt-8 rounded-xl border border-[#26332D]/12 bg-white p-8 sm:p-10">
            <Truck className="h-7 w-7 text-[#C8A45D]" />
            <p className="mt-3 text-xs font-medium text-[#8A6826] uppercase">Simulated Stage 10 · Dispatch</p>
            <h2 className="mt-1 font-serif-display text-2xl font-semibold text-[#0C2D22]">
              {deliveryMethod === 'scheduled'
                ? 'Assigned to illustrative Neighbourhood Batch route'
                : 'Assigned to illustrative On-Demand biker dispatch'}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#54635C]">
              No live GPS tracking or real rider network exists in this competition prototype. This
              screen demonstrates the handoff status before delivery confirmation.
            </p>
            <button
              type="button"
              onClick={() => setStage('completed')}
              className="mt-7 inline-flex items-center gap-2 rounded-md bg-[#0C2D22] px-6 py-3 text-sm font-medium text-[#F4EFE3] hover:bg-[#071D16] transition-colors"
            >
              <span>Complete Simulated Delivery</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {stage === 'completed' && (
          <div className="mt-8 rounded-xl border border-[#26332D]/12 bg-white p-8 sm:p-10">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-8 w-8 text-[#C8A45D]" />
              <div>
                <p className="text-xs font-medium text-[#8A6826] uppercase">Simulated Stage 11 · Complete</p>
                <h2 className="font-serif-display text-2xl font-semibold text-[#0C2D22] sm:text-3xl">
                  End-to-end demo completed ({orderRef})
                </h2>
              </div>
            </div>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#54635C]">
              Simulated proof of delivery confirmed for {fullName || 'Demo Customer'} at{' '}
              {address || 'Port Harcourt (Illustrative Address)'}. Total simulated order value:{' '}
              <span className="font-mono font-semibold text-[#0C2D22] tabular-nums">
                {formatNaira(verifiedGrandTotal)}
              </span>
              . No real payment, vendor order, or rider dispatch occurred.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleResetDemo}
                className="inline-flex items-center gap-2 rounded-md bg-[#0C2D22] px-5 py-3 text-sm font-medium text-[#F4EFE3] hover:bg-[#071D16] transition-colors"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Start New Simulation</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="rounded-md border border-[#0C2D22]/30 px-5 py-3 text-sm font-medium text-[#0C2D22] hover:bg-[#F4EFE3] transition-colors"
              >
                Return Home
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
