import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, Plus, Trash2 } from 'lucide-react';
import { CustomListItem, DeliveryMethod, PageRoute, SubmittedCustomOrder } from '../types';
import {
  buildWhatsAppUrl,
  DEPOSIT_RATE,
  formatNaira,
  WHATSAPP_NUMBER,
} from '../data/mockData';

interface CustomListPageProps {
  onNavigate: (route: PageRoute) => void;
  onStartDemoFromCustomOrder: (order: SubmittedCustomOrder) => void;
}

const createEmptyItem = (): CustomListItem => ({
  id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  name: '',
  quantity: '1',
  unit: 'kg',
  notes: '',
});

export const CustomListPage: React.FC<CustomListPageProps> = ({
  onNavigate,
  onStartDemoFromCustomOrder,
}) => {
  const [items, setItems] = useState<CustomListItem[]>([
    { id: 'init-1', name: 'Fresh Chicken (whole cut)', quantity: '2', unit: 'kg', notes: 'Clean trim, packed separately' },
    { id: 'init-2', name: 'Fresh Tomatoes & Scotch Bonnet', quantity: '1', unit: 'medium mix', notes: 'Firm ripe ones' },
  ]);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [neighbourhoodNote, setNeighbourhoodNote] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('scheduled');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedCustomOrder | null>(null);

  const updateItem = (id: string, field: keyof CustomListItem, value: string) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)));
  };

  const addItemRow = () => {
    setItems((prev) => [...prev, createEmptyItem()]);
  };

  const removeItemRow = (id: string) => {
    setItems((prev) => (prev.length > 1 ? prev.filter((item) => item.id !== id) : prev));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const validItems = items.filter((item) => item.name.trim() !== '');
    if (validItems.length === 0) {
      setError('Please enter at least one grocery item before submitting.');
      return;
    }
    if (!fullName.trim() || !phone.trim() || !address.trim()) {
      setError('Please enter your name, phone number, and Port Harcourt delivery address.');
      return;
    }

    // Illustrative estimate for prototype demonstration only (₦3,500 indicative baseline per line item)
    const illustrativeSubtotal = validItems.length * 4500;
    const serviceFee = illustrativeSubtotal < 10000 ? 500 : illustrativeSubtotal <= 25000 ? 1000 : 1500;
    const deliveryFee = deliveryMethod === 'scheduled' ? 1000 : 1500;
    const estimatedTotal = illustrativeSubtotal + serviceFee + deliveryFee;
    const depositAmount = Math.round(estimatedTotal * DEPOSIT_RATE);

    const order: SubmittedCustomOrder = {
      reference: `FL-LIST-${Math.floor(1000 + Math.random() * 9000)}`,
      items: validItems,
      customer: {
        fullName: fullName.trim(),
        phone: phone.trim(),
        address: address.trim(),
        neighbourhoodNote: neighbourhoodNote.trim(),
        additionalNotes: additionalNotes.trim(),
      },
      deliveryMethod,
      estimatedTotal,
      depositAmount,
      submittedAt: new Date().toLocaleDateString('en-NG', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    setSubmitted(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const buildWhatsAppSummary = (order: SubmittedCustomOrder) => {
    const lines = order.items.map(
      (it, idx) => `${idx + 1}. ${it.name} — ${it.quantity} ${it.unit}${it.notes ? ` (${it.notes})` : ''}`
    );
    return `Hello Faith Line Groceries, here is a sample custom shopping list (${order.reference}):\n${lines.join('\n')}\nDelivery: ${order.deliveryMethod === 'scheduled' ? 'Scheduled Batch Delivery' : 'On-Demand Delivery'}\nName: ${order.customer.fullName}`;
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#F4EFE3] py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-[#26332D]/12 bg-white p-8 sm:p-10">
            <div className="flex items-center gap-3 text-[#0C2D22]">
              <CheckCircle2 className="h-7 w-7 text-[#C8A45D]" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-[#8A6826] uppercase tracking-wider">
                  Demo Submission Confirmed
                </p>
                <h1 className="font-serif-display text-2xl font-semibold sm:text-3xl">
                  Shopping list received ({submitted.reference})
                </h1>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#54635C]">
              Thank you, {submitted.customer.fullName}. This is a simulated confirmation for the
              Faith Line Groceries competition prototype—no live order has been placed and no real
              payment is charged.
            </p>

            <div className="mt-6 border-y border-[#26332D]/10 py-5">
              <h2 className="text-xs font-semibold tracking-wider text-[#0C2D22] uppercase">
                Submitted grocery items ({submitted.items.length})
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm">
                {submitted.items.map((item) => (
                  <li key={item.id} className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-medium text-[#26332D]">{item.name}</span>
                      {item.notes && (
                        <p className="text-xs text-[#54635C]">Note: {item.notes}</p>
                      )}
                    </div>
                    <span className="font-mono text-xs text-[#0C2D22] shrink-0 tabular-nums">
                      {item.quantity} {item.unit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm">
              <div>
                <p className="text-xs text-[#54635C]">Delivery preference</p>
                <p className="font-medium text-[#0C2D22]">
                  {submitted.deliveryMethod === 'scheduled'
                    ? 'Scheduled Neighbourhood Batch'
                    : 'On-Demand Delivery'}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#54635C]">Contact &amp; address</p>
                <p className="font-medium text-[#0C2D22]">
                  {submitted.customer.phone} · {submitted.customer.address}
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-lg bg-[#F4EFE3] p-5 space-y-1.5 text-sm">
              <p className="text-xs font-semibold text-[#8A6826] uppercase tracking-wide">
                Illustrative Estimate Summary (Prototype Assumption)
              </p>
              <div className="flex justify-between pt-1">
                <span className="text-[#54635C]">Estimated total including fees</span>
                <span className="font-mono font-semibold tabular-nums text-[#0C2D22]">
                  {formatNaira(submitted.estimatedTotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#54635C]">Illustrative 50% deposit</span>
                <span className="font-mono font-semibold tabular-nums text-[#8A6826]">
                  {formatNaira(submitted.depositAmount)}
                </span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onStartDemoFromCustomOrder(submitted)}
                className="inline-flex items-center gap-2 rounded-md bg-[#0C2D22] px-5 py-3 text-sm font-medium text-[#F4EFE3] hover:bg-[#071D16] transition-colors"
              >
                <span>Simulate Deposit &amp; TrustCheck Flow</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={buildWhatsAppUrl(buildWhatsAppSummary(submitted))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[#0C2D22]/30 px-5 py-3 text-sm font-medium text-[#0C2D22] hover:bg-[#F4EFE3] transition-colors"
              >
                <span>Share via WhatsApp ({WHATSAPP_NUMBER})</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => setSubmitted(null)}
                className="rounded-md px-4 py-3 text-sm text-[#54635C] hover:text-[#0C2D22]"
              >
                Edit / Create New List
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4EFE3] py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wider text-[#8A6826] uppercase">
            Flexible Ordering · Prototype Form
          </p>
          <h1 className="mt-2 font-serif-display text-3xl font-semibold tracking-tight text-[#0C2D22] sm:text-4xl">
            Submit a Custom Shopping List
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#54635C] sm:text-base">
            Enter the exact groceries, quantities, units, and preferences you need. This form
            demonstrates how households in Port Harcourt can send a tailored market list instead of
            browsing item by item.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-10 space-y-8" noValidate>
          {/* List items section */}
          <section className="rounded-xl border border-[#26332D]/12 bg-white p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-[#26332D]/10 pb-4">
              <h2 className="font-serif-display text-xl font-semibold text-[#0C2D22]">
                1. Your Grocery Items
              </h2>
              <button
                type="button"
                onClick={addItemRow}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#0C2D22]/25 px-3 py-1.5 text-xs font-medium text-[#0C2D22] hover:bg-[#F4EFE3] transition-colors"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Item</span>
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {items.map((item, idx) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 gap-3 rounded-lg border border-[#26332D]/10 bg-[#F4EFE3]/50 p-4 sm:grid-cols-12"
                >
                  <div className="sm:col-span-5">
                    <label className="block text-xs text-[#54635C] mb-1">
                      Grocery item {idx + 1}
                    </label>
                    <input
                      type="text"
                      value={item.name}
                      onChange={(e) => updateItem(item.id, 'name', e.target.value)}
                      placeholder="e.g., Fresh catfish, garri, ugwu"
                      className="w-full rounded-md border border-[#26332D]/20 bg-white px-3 py-2 text-sm text-[#26332D] focus:border-[#0C2D22] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3 sm:col-span-4">
                    <div>
                      <label className="block text-xs text-[#54635C] mb-1">Quantity</label>
                      <input
                        type="text"
                        value={item.quantity}
                        onChange={(e) => updateItem(item.id, 'quantity', e.target.value)}
                        placeholder="2"
                        className="w-full rounded-md border border-[#26332D]/20 bg-white px-3 py-2 text-sm text-[#26332D] tabular-nums focus:border-[#0C2D22] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#54635C] mb-1">Unit</label>
                      <input
                        type="text"
                        value={item.unit}
                        onChange={(e) => updateItem(item.id, 'unit', e.target.value)}
                        placeholder="kg / bunch / bag"
                        className="w-full rounded-md border border-[#26332D]/20 bg-white px-3 py-2 text-sm text-[#26332D] focus:border-[#0C2D22] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="flex items-end gap-2 sm:col-span-3">
                    <div className="flex-1">
                      <label className="block text-xs text-[#54635C] mb-1">Special notes</label>
                      <input
                        type="text"
                        value={item.notes}
                        onChange={(e) => updateItem(item.id, 'notes', e.target.value)}
                        placeholder="Optional preference"
                        className="w-full rounded-md border border-[#26332D]/20 bg-white px-3 py-2 text-sm text-[#26332D] focus:border-[#0C2D22] focus:outline-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItemRow(item.id)}
                      disabled={items.length === 1}
                      aria-label={`Remove item ${idx + 1}`}
                      className="rounded-md p-2.5 text-[#54635C] hover:text-red-700 disabled:opacity-30 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Delivery details */}
          <section className="rounded-xl border border-[#26332D]/12 bg-white p-6 sm:p-8 space-y-5">
            <h2 className="font-serif-display text-xl font-semibold text-[#0C2D22] border-b border-[#26332D]/10 pb-4">
              2. Delivery &amp; Contact Details
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="cl-name" className="block text-xs font-medium text-[#26332D] mb-1.5">
                  Customer name *
                </label>
                <input
                  id="cl-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-md border border-[#26332D]/20 bg-white px-3.5 py-2.5 text-sm text-[#26332D] focus:border-[#0C2D22] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="cl-phone" className="block text-xs font-medium text-[#26332D] mb-1.5">
                  Phone / WhatsApp number *
                </label>
                <input
                  id="cl-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g., 080..."
                  className="w-full rounded-md border border-[#26332D]/20 bg-white px-3.5 py-2.5 text-sm text-[#26332D] focus:border-[#0C2D22] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="cl-address" className="block text-xs font-medium text-[#26332D] mb-1.5">
                  Delivery address in Port Harcourt *
                </label>
                <input
                  id="cl-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Street or estate (demo input)"
                  className="w-full rounded-md border border-[#26332D]/20 bg-white px-3.5 py-2.5 text-sm text-[#26332D] focus:border-[#0C2D22] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="cl-area" className="block text-xs font-medium text-[#26332D] mb-1.5">
                  Area / landmark (optional)
                </label>
                <input
                  id="cl-area"
                  type="text"
                  value={neighbourhoodNote}
                  onChange={(e) => setNeighbourhoodNote(e.target.value)}
                  placeholder="e.g., GRA, Woji, Peter Odili"
                  className="w-full rounded-md border border-[#26332D]/20 bg-white px-3.5 py-2.5 text-sm text-[#26332D] focus:border-[#0C2D22] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-[#26332D] mb-2">Preferred delivery method</p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setDeliveryMethod('scheduled')}
                  className={`rounded-lg border p-4 text-left transition-colors ${
                    deliveryMethod === 'scheduled'
                      ? 'border-[#0C2D22] bg-[#0C2D22] text-[#F4EFE3]'
                      : 'border-[#26332D]/15 bg-[#F4EFE3]/50 text-[#26332D] hover:border-[#0C2D22]/50'
                  }`}
                >
                  <span className="block text-sm font-semibold">Scheduled Batch Delivery</span>
                  <span className={`mt-1 block text-xs ${deliveryMethod === 'scheduled' ? 'text-[#F4EFE3]/80' : 'text-[#54635C]'}`}>
                    Grouped with nearby neighbourhood orders when available
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryMethod('on-demand')}
                  className={`rounded-lg border p-4 text-left transition-colors ${
                    deliveryMethod === 'on-demand'
                      ? 'border-[#0C2D22] bg-[#0C2D22] text-[#F4EFE3]'
                      : 'border-[#26332D]/15 bg-[#F4EFE3]/50 text-[#26332D] hover:border-[#0C2D22]/50'
                  }`}
                >
                  <span className="block text-sm font-semibold">On-Demand Delivery</span>
                  <span className={`mt-1 block text-xs ${deliveryMethod === 'on-demand' ? 'text-[#F4EFE3]/80' : 'text-[#54635C]'}`}>
                    Direct dispatch subject to availability
                  </span>
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="cl-notes" className="block text-xs font-medium text-[#26332D] mb-1.5">
                Additional instructions (optional)
              </label>
              <textarea
                id="cl-notes"
                rows={3}
                value={additionalNotes}
                onChange={(e) => setAdditionalNotes(e.target.value)}
                placeholder="Substitutions, ripeness preference, packaging requests..."
                className="w-full rounded-md border border-[#26332D]/20 bg-white px-3.5 py-2.5 text-sm text-[#26332D] focus:border-[#0C2D22] focus:outline-none"
              />
            </div>

            {error && (
              <div role="alert" className="rounded-md border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
                {error}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#26332D]/10 pt-5">
              <p className="text-xs text-[#54635C]">
                Demo submission only · Does not place a live order or store personal data externally
              </p>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="rounded-md px-4 py-2.5 text-sm text-[#54635C] hover:text-[#0C2D22]"
                >
                  Browse Catalogue
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-md bg-[#0C2D22] px-6 py-3 text-sm font-medium text-[#F4EFE3] hover:bg-[#071D16] transition-colors min-h-[44px]"
                >
                  <span>Submit Custom List</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </section>
        </form>
      </div>
    </div>
  );
};
