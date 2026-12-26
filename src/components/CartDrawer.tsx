import React from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X, ArrowRight } from 'lucide-react';
import { CartItem, DeliveryMethod, DistanceBand } from '../types';
import {
  calculateProcurementFee,
  DEPOSIT_RATE,
  DISTANCE_BANDS,
  formatNaira,
  getDeliveryFee,
} from '../data/mockData';
import { SafeImage } from './SafeImage';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  deliveryMethod: DeliveryMethod;
  onChangeDeliveryMethod: (method: DeliveryMethod) => void;
  distanceBand: DistanceBand;
  onChangeDistanceBand: (band: DistanceBand) => void;
  onProceedToCheckout: () => void;
  onExploreShop: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  deliveryMethod,
  onChangeDeliveryMethod,
  distanceBand,
  onChangeDistanceBand,
  onProceedToCheckout,
  onExploreShop,
}) => {
  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.indicativePrice * item.quantity,
    0
  );
  const procurementFee = calculateProcurementFee(subtotal);
  const deliveryFee = getDeliveryFee(distanceBand);
  const estimatedTotal = subtotal + procurementFee + (deliveryFee ?? 0);
  const illustrativeDeposit = Math.round(estimatedTotal * DEPOSIT_RATE);
  const balanceAfterDeposit = estimatedTotal - illustrativeDeposit;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <div
        className="fixed inset-0 bg-[#04100C]/65 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F4EFE3] border-l border-[#C8A45D]/40 shadow-2xl">
        {/* Luxury emerald & gold header */}
        <div className="flex items-center justify-between border-b border-[#C8A45D]/35 bg-[#081F17] px-6 py-5 text-[#F4EFE3]">
          <div>
            <h2 className="font-serif-display text-xl font-semibold text-[#E8CE8E]">
              Your Grocery Bag
            </h2>
            <p className="text-xs text-[#F4EFE3]/70">Illustrative order estimate</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="rounded-md p-2 text-[#DEC07E] hover:bg-[#154233] transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#C8A45D]/55 bg-[#0C2D22]">
              <ShoppingBag className="h-6 w-6 text-[#E8CE8E]" strokeWidth={1.5} />
            </div>
            <h3 className="font-serif-display text-lg font-semibold text-[#0C2D22]">
              Your bag is empty
            </h3>
            <p className="mt-2 text-sm text-[#506059]">
              Browse the sample catalogue to add items and experience the simulated deposit and
              FL TrustCheck journey.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onExploreShop();
              }}
              className="btn-luxury-gold mt-6 rounded-md px-5 py-2.5 text-sm font-semibold transition-all"
            >
              Browse Groceries
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              <ul className="divide-y divide-[#1E2B25]/10">
                {items.map(({ product, quantity }) => (
                  <li key={product.id} className="flex gap-4 py-4 first:pt-0">
                    <div className="h-18 w-18 shrink-0 overflow-hidden rounded-md bg-white border border-[#C8A45D]/30">
                      <SafeImage
                        src={product.image}
                        alt={product.name}
                        fallbackTone={product.visualTone}
                        fallbackLabel={product.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="truncate text-sm font-semibold text-[#0C2D22]">
                            {product.name}
                          </h3>
                          <p className="text-xs text-[#506059]">
                            {formatNaira(product.indicativePrice)} · {product.unit}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="text-[#506059] hover:text-red-700 p-1 transition-colors shrink-0"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-md border border-[#1E2B25]/15 bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, -1)}
                            aria-label={`Decrease quantity of ${product.name}`}
                            className="p-1.5 text-[#1E2B25] hover:bg-[#F4EFE3] transition-colors"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[2rem] text-center text-xs font-medium tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, 1)}
                            aria-label={`Increase quantity of ${product.name}`}
                            className="p-1.5 text-[#1E2B25] hover:bg-[#F4EFE3] transition-colors"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="font-mono text-sm font-medium text-[#0C2D22] tabular-nums">
                          {formatNaira(product.indicativePrice * quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Delivery Preference */}
              <div className="border-t border-[#1E2B25]/10 pt-5 space-y-3">
                <p className="text-xs font-semibold tracking-wide text-[#0C2D22] uppercase">
                  Delivery option
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onChangeDeliveryMethod('scheduled')}
                    className={`rounded-md border px-3 py-2.5 text-left transition-colors ${
                      deliveryMethod === 'scheduled'
                        ? 'border-[#C8A45D] bg-[#0C2D22] text-[#F4EFE3]'
                        : 'border-[#1E2B25]/15 bg-white text-[#1E2B25] hover:border-[#C8A45D]'
                    }`}
                  >
                    <span className="block text-xs font-semibold">Scheduled Batch</span>
                    <span className={`block text-[11px] ${deliveryMethod === 'scheduled' ? 'text-[#DEC07E]' : 'text-[#506059]'}`}>
                      Grouped route option
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeDeliveryMethod('on-demand')}
                    className={`rounded-md border px-3 py-2.5 text-left transition-colors ${
                      deliveryMethod === 'on-demand'
                        ? 'border-[#C8A45D] bg-[#0C2D22] text-[#F4EFE3]'
                        : 'border-[#1E2B25]/15 bg-white text-[#1E2B25] hover:border-[#C8A45D]'
                    }`}
                  >
                    <span className="block text-xs font-semibold">On-Demand</span>
                    <span className={`block text-[11px] ${deliveryMethod === 'on-demand' ? 'text-[#DEC07E]' : 'text-[#506059]'}`}>
                      Subject to availability
                    </span>
                  </button>
                </div>

                <div>
                  <label htmlFor="cart-distance-band" className="block text-xs text-[#506059] mb-1.5">
                    Illustrative distance band
                  </label>
                  <select
                    id="cart-distance-band"
                    value={distanceBand}
                    onChange={(e) => onChangeDistanceBand(e.target.value as DistanceBand)}
                    className="w-full rounded-md border border-[#1E2B25]/20 bg-white px-3 py-2 text-xs text-[#1E2B25] focus:border-[#C8A45D] focus:outline-none"
                  >
                    {DISTANCE_BANDS.map((band) => (
                      <option key={band.id} value={band.id}>
                        {band.label} — {band.fee === null ? 'Custom quote' : formatNaira(band.fee)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Summary Footer */}
            <div className="border-t border-[#C8A45D]/35 bg-[#081F17] px-6 py-5 text-[#F4EFE3] space-y-3">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-[#F4EFE3]/75">
                  <span>Estimated groceries</span>
                  <span className="font-mono tabular-nums text-[#F4EFE3]">{formatNaira(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#F4EFE3]/75">
                  <span>Illustrative procurement fee</span>
                  <span className="font-mono tabular-nums text-[#F4EFE3]">{formatNaira(procurementFee)}</span>
                </div>
                <div className="flex justify-between text-[#F4EFE3]/75">
                  <span>Illustrative delivery fee</span>
                  <span className="font-mono tabular-nums text-[#F4EFE3]">
                    {deliveryFee === null ? 'Custom quote' : formatNaira(deliveryFee)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#C8A45D]/25 pt-2 text-sm font-semibold text-[#F4EFE3]">
                  <span>Estimated total</span>
                  <span className="font-mono tabular-nums text-[#E8CE8E]">{formatNaira(estimatedTotal)}</span>
                </div>
                <div className="flex justify-between text-xs text-[#DEC07E]">
                  <span>Illustrative 50% deposit</span>
                  <span className="font-mono tabular-nums font-medium">{formatNaira(illustrativeDeposit)}</span>
                </div>
                <div className="flex justify-between text-xs text-[#F4EFE3]/65">
                  <span>Est. remaining balance after approval</span>
                  <span className="font-mono tabular-nums">{formatNaira(balanceAfterDeposit)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onProceedToCheckout();
                }}
                className="btn-luxury-gold flex w-full items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-all"
              >
                <span>Proceed to Simulated Checkout</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <p className="text-center text-[11px] text-[#F4EFE3]/60">
                Prototype simulation only · No real payment is collected
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
