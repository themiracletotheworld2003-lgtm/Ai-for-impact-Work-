import React, { useMemo, useState } from 'react';
import { Check, Minus, Plus, Search, ShoppingBag } from 'lucide-react';
import { CategoryId, PageRoute, Product } from '../types';
import { formatNaira, PRODUCT_CATEGORIES, SAMPLE_PRODUCTS } from '../data/mockData';
import { SafeImage } from '../components/SafeImage';

interface ShopPageProps {
  selectedCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onNavigate: (route: PageRoute) => void;
}

export const ShopPage: React.FC<ShopPageProps> = ({
  selectedCategory,
  onSelectCategory,
  onAddToCart,
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    return SAMPLE_PRODUCTS.filter((product) => {
      const matchesCat = selectedCategory === 'all' || product.categoryId === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        q === '' ||
        product.name.toLowerCase().includes(q) ||
        product.categoryLabel.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const getQty = (id: string) => quantities[id] ?? 1;

  const adjustQty = (id: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(1, (prev[id] ?? 1) + delta),
    }));
  };

  const handleAdd = (product: Product) => {
    const qty = getQty(product.id);
    onAddToCart(product, qty);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#F4EFE3] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col gap-6 border-b border-[#26332D]/12 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#8A6826] uppercase">
              Sample Catalogue · Illustrative Prices Only
            </p>
            <h1 className="mt-2 font-serif-display text-3xl font-semibold tracking-tight text-[#0C2D22] sm:text-4xl">
              Shop Groceries
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#54635C]">
              Explore sample grocery items across six categories. All prices and availability
              labels are illustrative prototype data. Weight-sensitive items confirm final weight
              and cost through FL TrustCheck after procurement.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#54635C]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sample items..."
                aria-label="Search groceries"
                className="w-full sm:w-64 rounded-md border border-[#26332D]/20 bg-white py-2.5 pl-9 pr-3 text-sm text-[#26332D] placeholder:text-[#54635C]/70 focus:border-[#0C2D22] focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={() => onNavigate('custom-list')}
              className="rounded-md border border-[#0C2D22] px-4 py-2.5 text-sm font-medium text-[#0C2D22] hover:bg-[#0C2D22] hover:text-[#F4EFE3] transition-colors whitespace-nowrap"
            >
              Submit Custom List
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-6 flex items-center gap-2 overflow-x-auto pb-2"
          role="tablist"
          aria-label="Grocery categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => onSelectCategory('all')}
            className={`shrink-0 rounded-md px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap min-h-[38px] ${
              selectedCategory === 'all'
                ? 'bg-[#0C2D22] text-[#F4EFE3]'
                : 'border border-[#26332D]/15 bg-white text-[#26332D] hover:border-[#0C2D22]/50'
            }`}
          >
            All Categories ({SAMPLE_PRODUCTS.length})
          </button>
          {PRODUCT_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`shrink-0 rounded-md px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap min-h-[38px] ${
                selectedCategory === cat.id
                  ? 'bg-[#0C2D22] text-[#F4EFE3]'
                  : 'border border-[#26332D]/15 bg-white text-[#26332D] hover:border-[#0C2D22]/50'
              }`}
            >
              {cat.shortName}
            </button>
          ))}
        </div>

        {/* Results */}
        {filteredProducts.length === 0 ? (
          <div className="mt-12 rounded-xl border border-[#26332D]/12 bg-white p-12 text-center">
            <p className="font-serif-display text-xl text-[#0C2D22]">No matching sample items</p>
            <p className="mt-2 text-sm text-[#54635C]">
              Try clearing your search, or enter the item directly on our Custom Shopping List.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  onSelectCategory('all');
                }}
                className="rounded-md border border-[#0C2D22]/30 px-4 py-2 text-sm font-medium text-[#0C2D22] hover:bg-[#EAE4D5]"
              >
                Reset Filters
              </button>
              <button
                type="button"
                onClick={() => onNavigate('custom-list')}
                className="rounded-md bg-[#0C2D22] px-4 py-2 text-sm font-medium text-[#F4EFE3] hover:bg-[#071D16]"
              >
                Add to Custom List
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const qty = getQty(product.id);
              const isAdded = justAddedId === product.id;

              return (
                <article
                  key={product.id}
                  className="flex flex-col overflow-hidden rounded-lg border border-[#26332D]/10 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C8A45D]/80"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAE4D5]">
                    <SafeImage
                      src={product.image}
                      alt={product.name}
                      fallbackTone={product.visualTone}
                      fallbackLabel={product.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs text-[#54635C]">
                      {product.categoryLabel} · {product.availability}
                    </p>

                    <h2 className="mt-1.5 font-serif-display text-lg font-semibold text-[#0C2D22]">
                      {product.name}
                    </h2>

                    <p className="mt-1.5 text-sm leading-relaxed text-[#54635C] flex-1">
                      {product.description}
                    </p>

                    {product.weightSensitive && (
                      <p className="mt-3 text-[11px] text-[#8A6826]">
                        Weight-sensitive: final weight and cost confirmed after procurement
                      </p>
                    )}

                    <div className="mt-4 flex items-baseline justify-between border-t border-[#26332D]/10 pt-4">
                      <div>
                        <span className="font-mono text-lg font-semibold text-[#0C2D22] tabular-nums">
                          {formatNaira(product.indicativePrice)}
                        </span>
                        <span className="ml-1.5 text-xs text-[#54635C]">{product.unit}</span>
                      </div>
                      <span className="text-[11px] text-[#54635C]">Illustrative</span>
                    </div>

                    <div className="mt-4 flex items-center gap-2.5">
                      <div className="inline-flex items-center rounded-md border border-[#26332D]/18 bg-[#F4EFE3]">
                        <button
                          type="button"
                          onClick={() => adjustQty(product.id, -1)}
                          aria-label={`Decrease quantity for ${product.name}`}
                          className="p-2.5 text-[#26332D] hover:bg-[#EAE4D5] transition-colors min-h-[40px] min-w-[36px] flex items-center justify-center"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[2rem] text-center text-sm font-medium tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => adjustQty(product.id, 1)}
                          aria-label={`Increase quantity for ${product.name}`}
                          className="p-2.5 text-[#26332D] hover:bg-[#EAE4D5] transition-colors min-h-[40px] min-w-[36px] flex items-center justify-center"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAdd(product)}
                        className={`flex flex-1 items-center justify-center gap-2 rounded-md px-4 py-2.5 text-xs font-medium transition-colors min-h-[40px] whitespace-nowrap ${
                          isAdded
                            ? 'bg-[#C8A45D] text-[#071D16]'
                            : 'bg-[#0C2D22] text-[#F4EFE3] hover:bg-[#071D16]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="h-3.5 w-3.5" />
                            <span>Add to Bag</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
