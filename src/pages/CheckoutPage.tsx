import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardCheck,
  MessageCircle,
  Package,
  Scale,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import {
  BRAND_IMAGES,
  DEPOSIT_RATE,
  DISTANCE_BANDS,
  FRESHPACK_SPECIFICATIONS,
  TRUSTCHECK_SAMPLE_ITEMS,
  buildWhatsAppUrl,
  calculateProcurementFee,
  formatNaira,
  getDeliveryFee,
} from '../data/mockData';
import {
  CartItem,
  CheckoutStage,
  CustomerDeliveryDetails,
  DeliveryMethod,
  DistanceBand,
  PageRoute,
  SubmittedCustomOrder,
} from '../types';
import { SafeImage } from '../components/SafeImage';

interface CheckoutPageProps {
  items: CartItem[];
  deliveryMethod: DeliveryMethod;
  onChangeDeliveryMethod: (method: DeliveryMethod) => void;
  distanceBand: DistanceBand;
  onChangeDistanceBand: (band: DistanceBand) => void;
  customOrderSeed: SubmittedCustomOrder | null;
  onClearCart: () => void;
  onNavigate: (route: PageRoute) => void;
}

const STAGE_SEQUENCE: Array<{ id: CheckoutStage; label: string }> = [
  { id: 'review', label: 'Review & Details' },
  { id: 'deposit-confirmed', label: 'Deposit (Demo)' },
  { id: 'procuring', label: 'Sourcing' },
  { id: 'trustcheck', label: 'FL TrustCheck' },
  { id: 'balance-due', label: 'Balance (Demo)' },
  { id: 'freshpack', label: 'FL FreshPack' },
  { id: 'dispatch', label: 'Dispatch' },
  { id: 'completed', label: 'Completed' },
];

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  items,
  deliveryMethod,
  onChangeDeliveryMethod,
  distanceBand,
  onChangeDistanceBand,
  customOrderSeed,
  onClearCart,
  onNavigate,
}) => {
  const [stage, setStage] = useState<CheckoutStage>('review');
  const [orderRef] = useState(() =>
    customOrderSeed?.reference || `FL-DEMO-${Math.floor(1000 + Math.random() * 9000)}`
  );
  const [formError, setFormError] = useState<string | null>(null);
  const [customer, setCustomer] = useState<CustomerDeliveryDetails>(() =>
    customOrderSeed?.customer ?? {
      fullName: '',
      phone: '',
      address: '',
      neighbourhoodNote: '',
      additionalNotes: '',
    }
  );
  const [trustApproved, setTrustApproved] = useState(false);

  const sourceMode: 'cart' | 'custom' | 'sample' =
    items.length > 0 ? 'cart' : customOrderSeed ? 'custom' : 'sample';

  // Build normalized line items for review and FL TrustCheck simulation
  const summaryLines = useMemo(() => {
    if (sourceMode === 'cart') {
      return items.map((entry, idx) => {
        const isWeightSensitive = entry.product.weightSensitive;
        // Apply small realistic variance on first weight-sensitive line to mirror TrustCheck concept
        const verifiedQty = isWeightSensitive
          ? idx === 0
            ? Number((entry.quantity + 0.05).toFixed(2))
            : idx === 1
            ? Number(Math.max(0.5, entry.quantity - 0.05).toFixed(2))
            : entry.quantity
          : entry.quantity;
        return {
          id: entry.product.id,
          name: entry.product.name,
          category: entry.product.categoryLabel,
          unit: entry.product.unit,
          requestedQty: entry.quantity,
          verifiedQty,
          unitPrice: entry.product.indicativePrice,
          image: entry.product.image ?? BRAND_IMAGES.freshpack,
          weightSensitive: isWeightSensitive,
          condition: 'Visual inspection complete — clean, fresh condition logged (illustrative).',
        };
      });
    }

    if (sourceMode === 'custom' && customOrderSeed) {
      return customOrderSeed.items.map((item, idx) => {
        const parsedQty = Math.max(1, parseFloat(item.quantity) || 1);
        const estimatedUnitPrice = 4500; // Illustrative baseline per custom line unit
        const verifiedQty =
          idx === 0 ? Number((parsedQty + 0.05).toFixed(2)) : parsedQty;
        return {
          id: item.id,
          name: item.name,
          category: 'Custom Shopping List',
          unit: item.unit || 'unit',
          requestedQty: parsedQty,
          verifiedQty,
          unitPrice: estimatedUnitPrice,
          image: BRAND_IMAGES.produce,
          weightSensitive: item.unit.toLowerCase().includes('kg'),
          condition: item.notes
            ? `Preference noted: ${item.notes} (illustrative)`
            : 'Visual inspection logged against custom list request (illustrative).',
        };
      });
    }

    return TRUSTCHECK_SAMPLE_ITEMS.map((item) => ({
      id: item.id,
      name: item.name,
      category: item.category,
      unit: item.unit,
      requestedQty: item.requestedQty,
      verifiedQty: item.verifiedQty,
      unitPrice: item.actualUnitPrice,
      image: item.image,
      weightSensitive: true,
      condition: item.conditionCheck,
    }));
  }, [sourceMode, items, customOrderSeed]);

  const estimatedSubtotal = useMemo(
    () => summaryLines.reduce((sum, l) => sum + l.requestedQty * l.unitPrice, 0),
    [summaryLines]
  );

  const verifiedSubtotal = useMemo(
    () => summaryLines.reduce((sum, l) => sum + l.verifiedQty * l.unitPrice, 0),
    [summaryLines]
  );

  const serviceFeeEst = calculateProcurementFee(estimatedSubtotal);
  const serviceFeeFinal = calculateProcurementFee(verifiedSubtotal);
  const deliveryFee = getDeliveryFee(distanceBand);

  const estimatedTotal = estimatedSubtotal + serviceFeeEst + (deliveryFee ?? 0);
  const depositAmount = Math.round(estimatedTotal * DEPOSIT_RATE);

  const verifiedTotal = verifiedSubtotal + serviceFeeFinal + (deliveryFee ?? 0);
  const balanceDue = Math.max(0, verifiedTotal - depositAmount);

  const stageIndex = STAGE_SEQUENCE.findIndex((s) => s.id === stage);

  const handleSimulateDeposit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer.fullName.trim() || !customer.phone.trim() || !customer.address.trim()) {
      setFormError('Please enter your full name, phone number, and Port Harcourt delivery address.');
      return;
    }
    setFormError(null);
    setStage('deposit-confirmed');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const advanceTo = (nextStage: CheckoutStage) => {
    setStage(nextStage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinishAndReset = () => {
    onClearCart();
    onNavigate('home');
  };

  const whatsappSummary = buildWhatsAppUrl(
    `Hello Faith Line Groceries, I am reviewing simulated demo order ${orderRef} (${formatNaira(verifiedTotal)} illustrative total) from the competition prototype.`
  );

  return (
    <div className="min-h-screen bg-[#F4EFE3] py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Prototype Notice */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#0C2D22]/15">
          <div>
            <button
              type="button"
              onClick={() => onNavigate(sourceMode === 'custom' ? 'custom-list' : 'shop')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0C2D22] hover:text-[#8A6826] transition-colors mb-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to {sourceMode === 'custom' ? 'Custom Shopping List' : 'Shop Groceries'}
            </button>
            <h1 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#0C2D22]">
              Simulated Order &amp; Checkout
            </h1>
            <p className="mt-1.5 text-sm text-[#506059]">
              Reference:{' '}
              <span className="font-mono font-semibold text-[#0C2D22] tabular-nums">
                {orderRef}
              </span>{' '}
              · Prototype simulation only. No real payment or charge takes place.
            </p>
          </div>
          <span className="text-xs font-medium tracking-wider text-[#8A6826] uppercase border border-[#C8A45D]/50 bg-[#C8A45D]/10 px-3 py-1.5 rounded-sm">
            {sourceMode === 'cart'
              ? 'From Catalogue Bag'
              : sourceMode === 'custom'
              ? 'From Custom Shopping List'
              : 'Illustrative Sample Order'}
          </span>
        </div>

        {/* 8-Stage Progress Stepper */}
        <div className="mt-6 overflow-x-auto pb-2">
          <ol className="flex min-w-[740px] items-center justify-between gap-2">
            {STAGE_SEQUENCE.map((step, index) => {
              const isDone = index < stageIndex;
              const isActive = index === stageIndex;
              return (
                <li key={step.id} className="flex flex-1 items-center gap-2">
                  <div
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums transition-colors ${
                      isDone
                        ? 'bg-[#0C2D22] text-[#DEC07E]'
                        : isActive
                        ? 'btn-luxury-gold ring-2 ring-[#C8A45D]/40'
                        : 'bg-[#E8E0CC] text-[#506059]'
                    }`}
                  >
                    {isDone ? <Check className="h-3.5 w-3.5" /> : index + 1}
                  </div>
                  <span
                    className={`text-xs whitespace-nowrap ${
                      isActive
                        ? 'font-semibold text-[#0C2D22]'
                        : isDone
                        ? 'font-medium text-[#0C2D22]/80'
                        : 'text-[#506059]'
                    }`}
                  >
                    {step.label}
                  </span>
                  {index < STAGE_SEQUENCE.length - 1 && (
                    <span
                      className={`h-px flex-1 ${
                        isDone ? 'bg-[#C8A45D]' : 'bg-[#0C2D22]/15'
                      }`}
                    />
                  )}
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Main Stage Panel */}
          <div className="lg:col-span-8 space-y-6">
            {/* Stage 1: Review & Details */}
            {stage === 'review' && (
              <form
                onSubmit={handleSimulateDeposit}
                className="rounded-sm bg-white border border-[#0C2D22]/12 shadow-sm overflow-hidden"
              >
                <div className="bg-[#0C2D22] px-6 py-4 text-[#F4EFE3] border-b border-[#C8A45D]/35">
                  <h2 className="font-serif-display text-xl font-medium">
                    1. Customer &amp; Delivery Details
                  </h2>
                  <p className="text-xs text-[#F4EFE3]/75 mt-0.5">
                    Prototype form — please do not submit sensitive personal or payment card details.
                  </p>
                </div>

                <div className="p-6 space-y-5">
                  {formError && (
                    <div className="rounded-sm border border-[#8A6826]/40 bg-[#C8A45D]/12 px-4 py-3 text-sm text-[#0C2D22]">
                      {formError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium uppercase tracking-wider text-[#506059] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={customer.fullName}
                        onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                        placeholder="e.g. Chidinma Okafor"
                        className="w-full rounded-sm border border-[#0C2D22]/20 bg-[#FAF8F2] px-3.5 py-2.5 text-sm text-[#1E2B25] focus:border-[#C8A45D] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium uppercase tracking-wider text-[#506059] mb-1.5">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={customer.phone}
                        onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                        placeholder="e.g. 0800 000 0000"
                        className="w-full rounded-sm border border-[#0C2D22]/20 bg-[#FAF8F2] px-3.5 py-2.5 text-sm text-[#1E2B25] focus:border-[#C8A45D] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-[#506059] mb-1.5">
                      Delivery Address (Port Harcourt) *
                    </label>
                    <input
                      type="text"
                      required
                      value={customer.address}
                      onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                      placeholder="Street / estate landmark (illustrative demo entry)"
                      className="w-full rounded-sm border border-[#0C2D22]/20 bg-[#FAF8F2] px-3.5 py-2.5 text-sm text-[#1E2B25] focus:border-[#C8A45D] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium uppercase tracking-wider text-[#506059] mb-1.5">
                        Neighbourhood / Area Note
                      </label>
                      <input
                        type="text"
                        value={customer.neighbourhoodNote}
                        onChange={(e) =>
                          setCustomer({ ...customer, neighbourhoodNote: e.target.value })
                        }
                        placeholder="Optional area name"
                        className="w-full rounded-sm border border-[#0C2D22]/20 bg-[#FAF8F2] px-3.5 py-2.5 text-sm text-[#1E2B25] focus:border-[#C8A45D] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium uppercase tracking-wider text-[#506059] mb-1.5">
                        Illustrative Distance Band
                      </label>
                      <select
                        value={distanceBand}
                        onChange={(e) => onChangeDistanceBand(e.target.value as DistanceBand)}
                        className="w-full rounded-sm border border-[#0C2D22]/20 bg-[#FAF8F2] px-3.5 py-2.5 text-sm text-[#1E2B25] focus:border-[#C8A45D] focus:outline-none"
                      >
                        {DISTANCE_BANDS.map((band) => (
                          <option key={band.id} value={band.id}>
                            {band.label} — {band.fee === null ? 'Custom quote' : formatNaira(band.fee)}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Delivery Mode Toggle */}
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#506059] mb-2">
                      Delivery Preference
                    </p>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => onChangeDeliveryMethod('scheduled')}
                        className={`rounded-sm border p-4 text-left transition-colors ${
                          deliveryMethod === 'scheduled'
                            ? 'border-[#C8A45D] bg-[#0C2D22]/5 ring-1 ring-[#C8A45D]/40'
                            : 'border-[#0C2D22]/15 bg-white hover:border-[#0C2D22]/35'
                        }`}
                      >
                        <p className="text-sm font-semibold text-[#0C2D22]">
                          Scheduled / Batch Delivery
                        </p>
                        <p className="mt-1 text-xs text-[#506059]">
                          Grouped with nearby orders in a stated window; may help reduce delivery costs.
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => onChangeDeliveryMethod('on-demand')}
                        className={`rounded-sm border p-4 text-left transition-colors ${
                          deliveryMethod === 'on-demand'
                            ? 'border-[#C8A45D] bg-[#0C2D22]/5 ring-1 ring-[#C8A45D]/40'
                            : 'border-[#0C2D22]/15 bg-white hover:border-[#0C2D22]/35'
                        }`}
                      >
                        <p className="text-sm font-semibold text-[#0C2D22]">On-Demand Delivery</p>
                        <p className="mt-1 text-xs text-[#506059]">
                          Direct dispatch option, subject to rider availability.
                        </p>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-[#506059] mb-1.5">
                      Special Instructions
                    </label>
                    <textarea
                      rows={2}
                      value={customer.additionalNotes}
                      onChange={(e) =>
                        setCustomer({ ...customer, additionalNotes: e.target.value })
                      }
                      placeholder="e.g. Prefer half-ripe plantains, call upon arrival"
                      className="w-full rounded-sm border border-[#0C2D22]/20 bg-[#FAF8F2] px-3.5 py-2.5 text-sm text-[#1E2B25] focus:border-[#C8A45D] focus:outline-none"
                    />
                  </div>

                  <div className="rounded-sm bg-[#F4EFE3] border border-[#C8A45D]/35 p-4 text-xs text-[#26332D] leading-relaxed">
                    <strong>Illustrative Deposit Notice:</strong> No real payment is collected in this
                    prototype. Clicking below simulates paying an illustrative{' '}
                    <strong>50% deposit ({formatNaira(depositAmount)})</strong> to initiate market
                    sourcing, with the balance calculated after FL TrustCheck approval.
                  </div>

                  <button
                    type="submit"
                    className="btn-luxury-gold inline-flex w-full items-center justify-center gap-2 rounded-sm px-6 py-3.5 text-sm font-semibold transition-all"
                  >
                    Simulate 50% Deposit ({formatNaira(depositAmount)})
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}

            {/* Stage 2: Deposit Confirmed */}
            {stage === 'deposit-confirmed' && (
              <div className="rounded-sm bg-white border border-[#0C2D22]/12 shadow-sm p-6 sm:p-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0C2D22] text-[#DEC07E]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs font-medium tracking-wider text-[#8A6826] uppercase">
                      Simulated Step Complete
                    </p>
                    <h2 className="font-serif-display text-2xl font-semibold text-[#0C2D22]">
                      Illustrative Deposit Recorded
                    </h2>
                    <p className="mt-1 text-sm text-[#506059]">
                      Demo deposit of{' '}
                      <strong className="text-[#0C2D22] tabular-nums">
                        {formatNaira(depositAmount)}
                      </strong>{' '}
                      logged for reference{' '}
                      <span className="font-mono text-[#0C2D22]">{orderRef}</span>. No actual funds
                      were charged.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-[#0C2D22]/10 py-5 text-sm">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#506059]">Customer</p>
                    <p className="mt-1 font-medium text-[#0C2D22]">{customer.fullName}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#506059]">Delivery Mode</p>
                    <p className="mt-1 font-medium text-[#0C2D22]">
                      {deliveryMethod === 'scheduled' ? 'Scheduled / Batch' : 'On-Demand'}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#506059]">
                      Illustrative Deposit
                    </p>
                    <p className="mt-1 font-semibold text-[#0C2D22] tabular-nums">
                      {formatNaira(depositAmount)} (50%)
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => advanceTo('procuring')}
                  className="btn-luxury-gold inline-flex items-center gap-2 rounded-sm px-6 py-3 text-sm font-semibold"
                >
                  Proceed to Procurement Simulation
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* Stage 3: Procuring */}
            {stage === 'procuring' && (
              <div className="rounded-sm bg-white border border-[#0C2D22]/12 shadow-sm p-6 sm:p-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0C2D22] text-[#DEC07E]">
                    <ClipboardCheck className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs font-medium tracking-wider text-[#8A6826] uppercase">
                      Stage 3 · Illustrative Vendor Sourcing
                    </p>
                    <h2 className="font-serif-display text-2xl font-semibold text-[#0C2D22]">
                      Procurement Coordinated Through Existing Vendors
                    </h2>
                    <p className="mt-1.5 text-sm text-[#506059] leading-relaxed">
                      In the proposed model, Faith Line sources requested groceries directly from
                      existing Port Harcourt market vendors rather than holding a large warehouse
                      inventory.
                    </p>
                  </div>
                </div>

                <ul className="divide-y divide-[#0C2D22]/10 rounded-sm border border-[#0C2D22]/10 bg-[#FAF8F2]">
                  {summaryLines.map((line) => (
                    <li
                      key={line.id}
                      className="flex items-center justify-between gap-4 px-4 py-3 text-sm"
                    >
                      <span className="font-medium text-[#0C2D22]">{line.name}</span>
                      <span className="text-xs text-[#506059] tabular-nums">
                        Requested: {line.requestedQty} {line.unit}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => advanceTo('trustcheck')}
                  className="btn-luxury-gold inline-flex items-center gap-2 rounded-sm px-6 py-3 text-sm font-semibold"
                >
                  Open FL TrustCheck Verification
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* Stage 4: FL TrustCheck */}
            {stage === 'trustcheck' && (
              <div className="rounded-sm bg-white border border-[#0C2D22]/12 shadow-sm overflow-hidden">
                <div className="emerald-hero-surface px-6 py-5 text-[#F4EFE3] border-b border-[#C8A45D]/40">
                  <div className="flex items-center gap-2 text-[#DEC07E] text-xs font-medium tracking-wider uppercase">
                    <ShieldCheck className="h-4 w-4" />
                    FL TrustCheck · Illustrative Demo Record
                  </div>
                  <h2 className="mt-1 font-serif-display text-2xl font-semibold">
                    Review Verified Quantities Before Approval
                  </h2>
                  <p className="mt-1 text-xs text-[#F4EFE3]/75">
                    Proposed visual inspection, digital weighing, and price transparency step. Not
                    laboratory testing or food safety certification.
                  </p>
                </div>

                <div className="p-6 space-y-5">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-[#0C2D22]/15 text-xs uppercase tracking-wider text-[#506059]">
                          <th className="py-2.5 pr-4 font-medium">Item</th>
                          <th className="py-2.5 px-3 font-medium">Requested</th>
                          <th className="py-2.5 px-3 font-medium">Verified</th>
                          <th className="py-2.5 pl-3 text-right font-medium">Actual Subtotal</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#0C2D22]/10">
                        {summaryLines.map((line) => {
                          const hasVariance = line.verifiedQty !== line.requestedQty;
                          return (
                            <tr key={line.id}>
                              <td className="py-3 pr-4">
                                <div className="flex items-center gap-3">
                                  <SafeImage
                                    src={line.image}
                                    alt={line.name}
                                    className="h-10 w-10 rounded-sm object-cover shrink-0 border border-[#0C2D22]/10"
                                  />
                                  <div>
                                    <p className="font-medium text-[#0C2D22]">{line.name}</p>
                                    <p className="text-xs text-[#506059]">{line.condition}</p>
                                  </div>
                                </div>
                              </td>
                              <td className="py-3 px-3 text-[#506059] tabular-nums whitespace-nowrap">
                                {line.requestedQty} {line.unit}
                              </td>
                              <td className="py-3 px-3 tabular-nums whitespace-nowrap">
                                <span
                                  className={
                                    hasVariance
                                      ? 'font-semibold text-[#8A6826]'
                                      : 'font-semibold text-[#0C2D22]'
                                  }
                                >
                                  {line.verifiedQty} {line.unit}
                                </span>
                              </td>
                              <td className="py-3 pl-3 text-right font-medium text-[#0C2D22] tabular-nums whitespace-nowrap">
                                {formatNaira(line.verifiedQty * line.unitPrice)}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  <div className="rounded-sm bg-[#F4EFE3] border border-[#0C2D22]/12 p-4 flex items-center justify-between gap-4 text-sm">
                    <div className="flex items-center gap-2 text-[#0C2D22]">
                      <Scale className="h-4 w-4 text-[#8A6826]" />
                      <span>Updated Total (after TrustCheck)</span>
                    </div>
                    <span className="font-serif-display text-lg font-semibold text-[#0C2D22] tabular-nums">
                      {formatNaira(verifiedTotal)}
                    </span>
                  </div>

                  <label className="flex items-start gap-3 text-sm text-[#26332D] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={trustApproved}
                      onChange={(e) => setTrustApproved(e.target.checked)}
                      className="mt-1 h-4 w-4 accent-[#0C2D22]"
                    />
                    <span>
                      I have reviewed the illustrative verified weights and updated total above and
                      approve proceeding to balance settlement simulation.
                    </span>
                  </label>

                  <button
                    type="button"
                    disabled={!trustApproved}
                    onClick={() => advanceTo('balance-due')}
                    className={`inline-flex items-center gap-2 rounded-sm px-6 py-3 text-sm font-semibold transition-all ${
                      trustApproved
                        ? 'btn-luxury-gold'
                        : 'bg-[#E8E0CC] text-[#506059] cursor-not-allowed'
                    }`}
                  >
                    Approve &amp; Proceed to Balance
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Stage 5: Balance Settlement */}
            {stage === 'balance-due' && (
              <div className="rounded-sm bg-white border border-[#0C2D22]/12 shadow-sm p-6 sm:p-8 space-y-6">
                <div>
                  <p className="text-xs font-medium tracking-wider text-[#8A6826] uppercase">
                    Stage 5 · Illustrative Balance Simulation
                  </p>
                  <h2 className="font-serif-display text-2xl font-semibold text-[#0C2D22]">
                    Remaining Balance After Approval
                  </h2>
                  <p className="mt-1 text-sm text-[#506059]">
                    Demo calculation only — no actual payment gateway or bank transfer is executed.
                  </p>
                </div>

                <div className="rounded-sm border border-[#0C2D22]/12 bg-[#FAF8F2] p-5 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#506059]">Verified groceries subtotal</span>
                    <span className="font-medium text-[#0C2D22] tabular-nums">
                      {formatNaira(verifiedSubtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#506059]">Illustrative procurement service fee</span>
                    <span className="font-medium text-[#0C2D22] tabular-nums">
                      {formatNaira(serviceFeeFinal)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#506059]">Illustrative delivery estimate</span>
                    <span className="font-medium text-[#0C2D22] tabular-nums">
                      {deliveryFee === null ? 'Custom quote' : formatNaira(deliveryFee)}
                    </span>
                  </div>
                  <div className="border-t border-[#0C2D22]/15 pt-3 flex justify-between font-medium">
                    <span className="text-[#0C2D22]">Deposit already logged (50% demo)</span>
                    <span className="text-[#0C2D22] tabular-nums">
                      −{formatNaira(depositAmount)}
                    </span>
                  </div>
                  <div className="border-t border-[#C8A45D]/45 pt-3 flex justify-between items-baseline">
                    <span className="font-semibold text-[#0C2D22]">Outstanding Balance</span>
                    <span className="font-serif-display text-2xl font-semibold text-[#0C2D22] tabular-nums">
                      {formatNaira(balanceDue)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => advanceTo('freshpack')}
                  className="btn-luxury-gold inline-flex items-center gap-2 rounded-sm px-6 py-3 text-sm font-semibold"
                >
                  Simulate Balance Settlement ({formatNaira(balanceDue)})
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* Stage 6: FL FreshPack */}
            {stage === 'freshpack' && (
              <div className="rounded-sm bg-white border border-[#0C2D22]/12 shadow-sm overflow-hidden">
                <div className="p-6 sm:p-8 space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0C2D22] text-[#DEC07E]">
                      <Package className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-xs font-medium tracking-wider text-[#8A6826] uppercase">
                        Stage 6 · FL FreshPack Sorting
                      </p>
                      <h2 className="font-serif-display text-2xl font-semibold text-[#0C2D22]">
                        Groceries Sorted &amp; Sealed by Type
                      </h2>
                      <p className="mt-1 text-sm text-[#506059]">
                        Illustrative packaging demonstration showing separate containers, breathable
                        produce bags, dry-goods staging, and insulated cold boxes.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {FRESHPACK_SPECIFICATIONS.map((spec) => (
                      <div
                        key={spec.id}
                        className="rounded-sm border border-[#0C2D22]/12 bg-[#FAF8F2] p-4"
                      >
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#8A6826]">
                          {spec.groceryType}
                        </p>
                        <p className="mt-1 text-sm font-medium text-[#0C2D22]">{spec.approach}</p>
                        <p className="mt-1 text-xs text-[#506059]">{spec.handling}</p>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => advanceTo('dispatch')}
                    className="btn-luxury-gold inline-flex items-center gap-2 rounded-sm px-6 py-3 text-sm font-semibold"
                  >
                    Simulate Rider Dispatch
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Stage 7: Dispatch */}
            {stage === 'dispatch' && (
              <div className="rounded-sm bg-white border border-[#0C2D22]/12 shadow-sm p-6 sm:p-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0C2D22] text-[#DEC07E]">
                    <Truck className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs font-medium tracking-wider text-[#8A6826] uppercase">
                      Stage 7 · Simulated Dispatch
                    </p>
                    <h2 className="font-serif-display text-2xl font-semibold text-[#0C2D22]">
                      {deliveryMethod === 'scheduled'
                        ? 'Grouped Into Neighbourhood Batch Route (Demo)'
                        : 'Assigned to On-Demand Rider (Demo)'}
                    </h2>
                    <p className="mt-1 text-sm text-[#506059]">
                      Illustrative dispatch status only — no live GPS tracking or real rider
                      assignment is connected.
                    </p>
                  </div>
                </div>

                <div className="rounded-sm bg-[#F4EFE3] border border-[#C8A45D]/35 p-4 text-sm text-[#26332D] space-y-1">
                  <p>
                    <strong>Destination (Demo):</strong> {customer.address}
                    {customer.neighbourhoodNote ? `, ${customer.neighbourhoodNote}` : ''}
                  </p>
                  <p>
                    <strong>Port Harcourt Mode:</strong>{' '}
                    {deliveryMethod === 'scheduled'
                      ? 'Scheduled Neighbourhood Batch Window'
                      : 'Direct On-Demand Dispatch'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => advanceTo('completed')}
                  className="btn-luxury-gold inline-flex items-center gap-2 rounded-sm px-6 py-3 text-sm font-semibold"
                >
                  Simulate Delivery Confirmation
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* Stage 8: Completed */}
            {stage === 'completed' && (
              <div className="rounded-sm emerald-hero-surface border border-[#C8A45D]/40 p-8 sm:p-10 text-[#F4EFE3] space-y-6">
                <div className="flex items-center gap-3 text-[#DEC07E]">
                  <CheckCircle2 className="h-7 w-7" />
                  <span className="text-xs font-medium tracking-widest uppercase">
                    End-to-End Prototype Complete
                  </span>
                </div>
                <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold">
                  Order Journey Demonstrated
                </h2>
                <p className="max-w-2xl text-sm sm:text-base text-[#F4EFE3]/85 leading-relaxed">
                  You have walked through the full proposed Faith Line Groceries workflow for{' '}
                  <span className="font-mono text-[#DEC07E]">{orderRef}</span> — from estimate and
                  illustrative deposit to FL TrustCheck verification, balance approval, FL FreshPack
                  sorting, and simulated delivery.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={whatsappSummary}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-luxury-gold inline-flex items-center gap-2 rounded-sm px-6 py-3 text-sm font-semibold"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Share Demo Summary on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={handleFinishAndReset}
                    className="inline-flex items-center gap-2 rounded-sm border border-[#C8A45D]/55 px-6 py-3 text-sm font-medium text-[#F4EFE3] hover:bg-[#154233] transition-colors"
                  >
                    Return Home &amp; Clear Demo Bag
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Order Summary Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 rounded-sm bg-white border border-[#0C2D22]/12 shadow-sm overflow-hidden">
              <div className="bg-[#0C2D22] px-5 py-4 text-[#F4EFE3] border-b border-[#C8A45D]/35">
                <h3 className="font-serif-display text-lg font-medium">Order Summary</h3>
                <p className="text-xs text-[#DEC07E]">Illustrative prototype estimates</p>
              </div>

              <div className="p-5 space-y-4">
                <ul className="divide-y divide-[#0C2D22]/10 max-h-64 overflow-y-auto pr-1">
                  {summaryLines.map((line) => (
                    <li key={line.id} className="flex items-start justify-between gap-3 py-2.5 text-sm">
                      <div>
                        <p className="font-medium text-[#0C2D22]">{line.name}</p>
                        <p className="text-xs text-[#506059] tabular-nums">
                          {stageIndex >= 3 ? line.verifiedQty : line.requestedQty} {line.unit}
                        </p>
                      </div>
                      <span className="font-medium text-[#0C2D22] tabular-nums whitespace-nowrap">
                        {formatNaira(
                          (stageIndex >= 3 ? line.verifiedQty : line.requestedQty) * line.unitPrice
                        )}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-[#0C2D22]/15 pt-4 space-y-2 text-sm">
                  <div className="flex justify-between text-[#506059]">
                    <span>Groceries {stageIndex >= 3 ? '(verified)' : '(est.)'}</span>
                    <span className="tabular-nums text-[#0C2D22]">
                      {formatNaira(stageIndex >= 3 ? verifiedSubtotal : estimatedSubtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#506059]">
                    <span>Procurement fee (est.)</span>
                    <span className="tabular-nums text-[#0C2D22]">
                      {formatNaira(stageIndex >= 3 ? serviceFeeFinal : serviceFeeEst)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#506059]">
                    <span>Delivery fee (est.)</span>
                    <span className="tabular-nums text-[#0C2D22]">
                      {deliveryFee === null ? 'Custom quote' : formatNaira(deliveryFee)}
                    </span>
                  </div>
                  <div className="border-t border-[#0C2D22]/15 pt-2 flex justify-between font-semibold text-[#0C2D22]">
                    <span>Estimated Total</span>
                    <span className="font-serif-display text-lg tabular-nums">
                      {formatNaira(stageIndex >= 3 ? verifiedTotal : estimatedTotal)}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-[#8A6826] font-medium pt-1">
                    <span>Illustrative 50% Deposit</span>
                    <span className="tabular-nums">{formatNaira(depositAmount)}</span>
                  </div>
                  <div className="flex justify-between text-xs text-[#506059]">
                    <span>Balance after approval</span>
                    <span className="tabular-nums">{formatNaira(balanceDue)}</span>
                  </div>
                </div>

                {sourceMode === 'custom' && (
                  <p className="text-[11px] text-[#506059] leading-relaxed border-t border-[#0C2D22]/10 pt-3">
                    Custom list items display an illustrative baseline unit value of ₦4,500 so you
                    can test the deposit and approval flow.
                  </p>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
