import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ClipboardList,
  Scale,
  PackageCheck,
  Truck,
} from 'lucide-react';
import { CategoryId, PageRoute } from '../types';
import {
  BRAND_IMAGES,
  buildWhatsAppUrl,
  EIGHT_STEP_OVERVIEW,
  FAQ_ITEMS,
  formatNaira,
  FRESHPACK_SPECIFICATIONS,
  PRODUCT_CATEGORIES,
  TRUSTCHECK_SAMPLE_ITEMS,
  WHATSAPP_NUMBER,
} from '../data/mockData';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onSelectCategory: (category: CategoryId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectCategory }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [trustCheckApproved, setTrustCheckApproved] = useState(false);

  const sampleVerifiedSubtotal = TRUSTCHECK_SAMPLE_ITEMS.reduce(
    (sum, item) => sum + item.verifiedQty * item.actualUnitPrice,
    0
  );

  return (
    <div className="bg-[#F4EFE3] text-[#26332D]">
      {/* 1. Luxury Emerald & Gold Hero Section */}
      <section className="emerald-hero-surface relative overflow-hidden border-b border-[#C8A45D]/35 text-[#F4EFE3]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-18 lg:px-8 lg:py-22">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Copy */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-medium tracking-[0.22em] text-[#DEC07E] uppercase">
                Port Harcourt, Nigeria · Procurement &amp; Delivery Concept
              </p>

              <h1 className="mt-4 font-serif-display text-4xl font-semibold leading-[1.06] tracking-tight text-[#F7F2E6] sm:text-5xl lg:text-[3.6rem] text-balance">
                Your Market. <span className="text-luxury-gold">Your Choice.</span> Delivered.
              </h1>

              <div className="mt-5 h-px w-24 gold-hairline" aria-hidden="true" />

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F4EFE3]/82 sm:text-lg">
                Shop for fresh, quality groceries without the stress of visiting the market. We
                source, verify, package and deliver the groceries you need.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory('all');
                    onNavigate('shop');
                  }}
                  className="btn-luxury-gold inline-flex items-center justify-center gap-2 rounded-md px-6 py-3.5 text-sm font-semibold tracking-wide transition-all min-h-[44px] whitespace-nowrap"
                >
                  <span>Shop Groceries</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('custom-list')}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-[#C8A45D]/60 bg-[#0C2D22]/60 px-6 py-3.5 text-sm font-medium text-[#F4EFE3] transition-colors hover:border-[#E8CE8E] hover:bg-[#154233] min-h-[44px] whitespace-nowrap"
                >
                  <span>Submit Shopping List</span>
                </button>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('trustcheck')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#DEC07E] underline decoration-[#C8A45D]/60 decoration-1 underline-offset-4 hover:text-[#F6E3B4] transition-colors"
                >
                  <span>See How FL TrustCheck Works</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Visual framed with double-feel satin gold border */}
            <div className="lg:col-span-6">
              <div className="relative h-72 sm:h-96 lg:h-full lg:min-h-[440px] w-full overflow-hidden rounded-xl border border-[#C8A45D]/45 bg-[#071D16] p-1.5">
                <div className="relative h-full w-full overflow-hidden rounded-lg">
                  <SafeImage
                    src={BRAND_IMAGES.hero}
                    alt="Curated fresh groceries including tomatoes, leafy greens, onions, and plantains on a warm stone table"
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#061A13]/85 via-[#061A13]/30 to-transparent p-5 sm:p-6">
                    <p className="text-xs text-[#E8CE8E]">
                      Illustrative grocery sourcing preview · Verified before dispatch
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Three Central Promises Strip */}
          <div className="mt-14 grid grid-cols-1 gap-6 border-t border-[#C8A45D]/30 pt-10 sm:grid-cols-3 sm:gap-8">
            <div>
              <p className="text-xs font-medium text-[#DEC07E] tracking-[0.18em] uppercase">01 · Convenience</p>
              <h2 className="mt-2 font-serif-display text-xl font-semibold text-[#F7F2E6]">
                Order without the market trip
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#F4EFE3]/75">
                Browse sample categories or submit a custom shopping list tailored to your household
                from wherever you are.
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#DEC07E] tracking-[0.18em] uppercase">02 · Trust</p>
              <h2 className="mt-2 font-serif-display text-xl font-semibold text-[#F7F2E6]">
                Transparent checking &amp; approval
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#F4EFE3]/75">
                FL TrustCheck records actual weights, condition notes, photographs, and purchase
                prices for your approval before dispatch.
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#DEC07E] tracking-[0.18em] uppercase">03 · Reliability</p>
              <h2 className="mt-2 font-serif-display text-xl font-semibold text-[#F7F2E6]">
                Organised packing &amp; delivery
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#F4EFE3]/75">
                Items are separated by type through FL FreshPack and coordinated via on-demand or
                scheduled neighbourhood batch routes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Grocery Categories Preview */}
      <section className="bg-white border-b border-[#26332D]/10">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#8A6826] uppercase">
                Sample Catalogue
              </p>
              <h2 className="mt-2 font-serif-display text-3xl font-semibold tracking-tight text-[#0C2D22] sm:text-4xl">
                Six everyday grocery categories
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                onNavigate('shop');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0C2D22] hover:text-[#8A6826] transition-colors shrink-0"
            >
              <span>View all sample items</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCT_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => {
                  onSelectCategory(category.id);
                  onNavigate('shop');
                }}
                className="group flex flex-col overflow-hidden rounded-lg border border-[#26332D]/10 bg-[#F4EFE3] text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C8A45D]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAE4D5]">
                  <SafeImage
                    src={category.image}
                    alt={category.name}
                    fallbackTone={
                      category.id === 'cooking-ingredients'
                        ? 'oil'
                        : category.id === 'household-essentials'
                        ? 'household'
                        : 'default'
                    }
                    fallbackLabel={category.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs text-[#54635C]">{category.accentLabel}</p>
                  <h3 className="mt-1 font-serif-display text-xl font-semibold text-[#0C2D22]">
                    {category.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#54635C]">
                    {category.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#0C2D22] group-hover:text-[#8A6826]">
                    Explore category
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FL TrustCheck Centerpiece Section */}
      <section className="emerald-hero-surface border-y border-[#C8A45D]/35 text-[#F4EFE3]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-wider text-[#DEC07E] uppercase">
                Signature Innovation · Centrepiece
              </p>
              <h2 className="mt-3 font-serif-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl text-balance">
                FL TrustCheck: Know exactly what is purchased before dispatch
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#F4EFE3]/80 sm:text-base">
                Grocery ordering breaks down when shoppers feel uncertain about weight, freshness,
                or actual market cost. FL TrustCheck proposes an independent visual and quantity
                check after sourcing—giving you the final word before anything ships.
              </p>

              <ul className="mt-6 space-y-2.5 text-sm text-[#F4EFE3]/85">
                <li className="flex items-start gap-2.5">
                  <Scale className="mt-0.5 h-4 w-4 shrink-0 text-[#DEC07E]" aria-hidden="true" />
                  <span>Digital weighing comparing requested versus actual quantities</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ClipboardList className="mt-0.5 h-4 w-4 shrink-0 text-[#DEC07E]" aria-hidden="true" />
                  <span>Visual condition notes, product photos, and actual purchase prices</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#DEC07E]" aria-hidden="true" />
                  <span>Explicit customer approval before balance settlement and packing</span>
                </li>
              </ul>

              <p className="mt-6 text-xs leading-relaxed text-[#F4EFE3]/65 border-t border-[#F4EFE3]/15 pt-4">
                Note: FL TrustCheck represents a proposed visual and quantity inspection process. It
                is not laboratory testing or official food safety certification.
              </p>

              <button
                type="button"
                onClick={() => onNavigate('trustcheck')}
                className="btn-luxury-gold mt-6 inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-all"
              >
                <span>Open Full FL TrustCheck Demo</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Interactive Verification Card Preview */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-xl border border-[#F4EFE3]/15 bg-[#F4EFE3] text-[#26332D]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#26332D]/12 bg-white px-5 py-4 sm:px-6">
                  <div>
                    <h3 className="font-serif-display text-lg font-semibold text-[#0C2D22]">
                      Sample Verification Record
                    </h3>
                    <p className="text-xs text-[#54635C]">
                      Ref FL-DEMO-014 · Illustrative demo data
                    </p>
                  </div>
                  <span className="text-xs font-medium text-[#8A6826]">
                    {trustCheckApproved ? 'Approved in demo' : 'Awaiting approval'}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-[#26332D]/10 bg-[#EAE4D5]/60 text-xs text-[#54635C]">
                      <tr>
                        <th className="px-5 py-3 font-medium">Item</th>
                        <th className="px-4 py-3 font-medium">Requested</th>
                        <th className="px-4 py-3 font-medium">Verified</th>
                        <th className="px-5 py-3 font-medium text-right">Est. Cost</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#26332D]/10 bg-white">
                      {TRUSTCHECK_SAMPLE_ITEMS.map((item) => {
                        const diff = item.verifiedQty - item.requestedQty;
                        const diffLabel =
                          diff === 0
                            ? 'Exact match'
                            : diff > 0
                            ? `+${diff.toFixed(2)} ${item.unit}`
                            : `${diff.toFixed(2)} ${item.unit}`;
                        return (
                          <tr key={item.id}>
                            <td className="px-5 py-4">
                              <div className="flex items-center gap-3">
                                <div className="h-11 w-11 shrink-0 overflow-hidden rounded bg-[#EAE4D5]">
                                  <SafeImage
                                    src={item.image}
                                    alt={item.name}
                                    className="h-full w-full object-cover"
                                  />
                                </div>
                                <div>
                                  <p className="font-semibold text-[#0C2D22]">{item.name}</p>
                                  <p className="text-xs text-[#54635C]">{item.packagingPlan}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-4 font-mono tabular-nums text-[#54635C]">
                              {item.requestedQty} {item.unit}
                            </td>
                            <td className="px-4 py-4">
                              <p className="font-mono font-semibold tabular-nums text-[#0C2D22]">
                                {item.verifiedQty} {item.unit}
                              </p>
                              <p className="text-xs text-[#54635C]">{diffLabel}</p>
                            </td>
                            <td className="px-5 py-4 text-right font-mono font-medium tabular-nums text-[#0C2D22]">
                              {formatNaira(item.verifiedQty * item.actualUnitPrice)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="flex flex-col gap-4 border-t border-[#26332D]/12 bg-[#F4EFE3] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                  <div>
                    <p className="text-xs text-[#54635C]">Illustrative verified grocery subtotal</p>
                    <p className="font-mono text-lg font-semibold tabular-nums text-[#0C2D22]">
                      {formatNaira(sampleVerifiedSubtotal)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {trustCheckApproved ? (
                      <button
                        type="button"
                        onClick={() => setTrustCheckApproved(false)}
                        className="rounded-md border border-[#0C2D22]/25 bg-white px-4 py-2 text-xs font-medium text-[#0C2D22] hover:bg-[#EAE4D5] transition-colors"
                      >
                        Reset Demo Approval
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setTrustCheckApproved(true)}
                        className="rounded-md bg-[#0C2D22] px-4 py-2.5 text-xs font-medium text-[#F4EFE3] hover:bg-[#071D16] transition-colors"
                      >
                        Simulate Customer Approval
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. How Faith Line Works */}
      <section className="bg-[#F4EFE3] border-b border-[#26332D]/10">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#8A6826] uppercase">
                Customer Journey
              </p>
              <h2 className="mt-2 font-serif-display text-3xl font-semibold tracking-tight text-[#0C2D22] sm:text-4xl">
                How Faith Line works
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('how-it-works')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0C2D22] hover:text-[#8A6826] transition-colors shrink-0"
            >
              <span>See all 11 journey stages</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {EIGHT_STEP_OVERVIEW.map((item) => (
              <div key={item.step} className="border-t border-[#26332D]/15 pt-5">
                <span className="font-mono text-xs font-medium text-[#8A6826] tabular-nums">
                  {item.step}
                </span>
                <h3 className="mt-2 font-serif-display text-lg font-semibold leading-snug text-[#0C2D22]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#54635C]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FL FreshPack Feature Section */}
      <section className="bg-white border-b border-[#26332D]/10">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#26332D]/10 bg-[#EAE4D5]">
                <SafeImage
                  src={BRAND_IMAGES.freshpack}
                  alt="Organized grocery packaging with sealed clear food-grade containers, kraft produce bags, forest green insulated cooler box, and canvas tote bags"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-medium tracking-wider text-[#8A6826] uppercase">
                Signature Innovation · Packaging &amp; Handling
              </p>
              <h2 className="mt-2 font-serif-display text-3xl font-semibold tracking-tight text-[#0C2D22] sm:text-4xl">
                FL FreshPack
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#54635C] sm:text-base">
                Every grocery category travels differently. Rather than tossing everything into one
                bag, FL FreshPack separates items using food-grade containers, breathable produce
                bags, dry-goods staging, and insulated boxes for temperature-sensitive transit.
              </p>

              <div className="mt-6 divide-y divide-[#26332D]/10 border-y border-[#26332D]/10">
                {FRESHPACK_SPECIFICATIONS.map((spec) => (
                  <div
                    key={spec.id}
                    className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between text-sm"
                  >
                    <span className="font-semibold text-[#0C2D22]">{spec.groceryType}</span>
                    <span className="text-[#54635C]">{spec.approach}</span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onNavigate('freshpack')}
                className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-[#0C2D22] underline decoration-[#C8A45D] underline-offset-4 hover:text-[#8A6826] transition-colors"
              >
                <PackageCheck className="h-4 w-4" aria-hidden="true" />
                <span>Explore FL FreshPack Handling Standards</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Neighbourhood Batch Delivery Section */}
      <section className="bg-[#F4EFE3] border-b border-[#26332D]/10">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#8A6826] uppercase">
              Signature Innovation · Last-Mile Fulfilment
            </p>
            <h2 className="mt-2 font-serif-display text-3xl font-semibold tracking-tight text-[#0C2D22] sm:text-4xl">
              Neighbourhood Batch Delivery
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#54635C] sm:text-base">
              Choose the delivery pace that suits your day. When orders heading to nearby areas are
              grouped into scheduled neighbourhood routes, fulfilment becomes more efficient and
              may offer lower delivery costs—without promising a fixed saving.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-[#26332D]/12 bg-white p-7">
              <div className="flex items-center justify-between">
                <h3 className="font-serif-display text-2xl font-semibold text-[#0C2D22]">
                  Scheduled Batch Delivery
                </h3>
                <Truck className="h-5 w-5 text-[#C8A45D]" aria-hidden="true" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#54635C]">
                Customers select a scheduled window. Orders going to nearby Port Harcourt
                neighbourhoods are grouped for coordinated procurement, packing, and dispatch.
              </p>
              <p className="mt-4 text-xs text-[#8A6826]">
                May offer lower delivery costs compared to single-trip dispatch
              </p>
            </div>

            <div className="rounded-xl border border-[#26332D]/12 bg-white p-7">
              <div className="flex items-center justify-between">
                <h3 className="font-serif-display text-2xl font-semibold text-[#0C2D22]">
                  On-Demand Delivery
                </h3>
                <ArrowRight className="h-5 w-5 text-[#0C2D22]" aria-hidden="true" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#54635C]">
                A direct dispatch option for households and professionals needing faster fulfilment
                outside a scheduled neighbourhood batch, subject to rider availability.
              </p>
              <p className="mt-4 text-xs text-[#54635C]">
                Illustrative distance bands apply · Subject to availability
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('batch-delivery')}
              className="inline-flex items-center gap-2 rounded-md border border-[#0C2D22] px-5 py-2.5 text-sm font-medium text-[#0C2D22] hover:bg-[#0C2D22] hover:text-[#F4EFE3] transition-colors"
            >
              <span>See Illustrative Route Grouping</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="text-xs text-[#54635C]">
              No confirmed schedules or live delivery zones are implied in this prototype.
            </span>
          </div>
        </div>
      </section>

      {/* 8. FAQs */}
      <section className="bg-white border-b border-[#26332D]/10">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="text-center">
            <p className="text-xs font-medium tracking-wider text-[#8A6826] uppercase">
              Questions &amp; Transparency
            </p>
            <h2 className="mt-2 font-serif-display text-3xl font-semibold tracking-tight text-[#0C2D22] sm:text-4xl">
              Frequently asked questions
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[#26332D]/12 border-y border-[#26332D]/12">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-medium text-[#0C2D22] hover:text-[#8A6826] transition-colors"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#8A6826] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm leading-relaxed text-[#54635C]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Contact CTA */}
      <section className="bg-[#F4EFE3]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="emerald-hero-surface rounded-xl border border-[#C8A45D]/45 px-6 py-10 sm:px-10 sm:py-12 text-[#F4EFE3] flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-[0.2em] text-[#DEC07E] uppercase">
                Port Harcourt Concept · Direct Enquiry
              </p>
              <h2 className="mt-2 font-serif-display text-3xl font-semibold text-[#F7F2E6]">
                Try the ordering flow or reach out on WhatsApp
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#F4EFE3]/78">
                Experience the simulated grocery bag, deposit breakdown, and FL TrustCheck approval
                step, or send an enquiry directly to {WHATSAPP_NUMBER}.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={buildWhatsAppUrl('Hello Faith Line Groceries, I would like to enquire about your concept.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-luxury-gold inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-semibold transition-all min-h-[44px]"
              >
                <span>WhatsApp {WHATSAPP_NUMBER}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 rounded-md border border-[#C8A45D]/60 px-6 py-3 text-sm font-medium text-[#F4EFE3] hover:bg-[#154233] transition-colors min-h-[44px]"
              >
                <span>Contact Page</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
