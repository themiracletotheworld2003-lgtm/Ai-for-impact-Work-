import React, { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { PageRoute } from '../types';
import { buildWhatsAppUrl, WHATSAPP_NUMBER } from '../data/mockData';

interface HeaderProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  cartCount: number;
  onOpenCart: () => void;
}

const PRIMARY_NAV: Array<{ label: string; route: PageRoute }> = [
  { label: 'Shop', route: 'shop' },
  { label: 'Custom List', route: 'custom-list' },
  { label: 'TrustCheck', route: 'trustcheck' },
  { label: 'How It Works', route: 'how-it-works' },
  { label: 'About', route: 'about' },
];

const MOBILE_ALL_LINKS: Array<{ label: string; route: PageRoute }> = [
  { label: 'Home', route: 'home' },
  { label: 'Shop Groceries', route: 'shop' },
  { label: 'Custom Shopping List', route: 'custom-list' },
  { label: 'How It Works', route: 'how-it-works' },
  { label: 'FL TrustCheck', route: 'trustcheck' },
  { label: 'FL FreshPack', route: 'freshpack' },
  { label: 'Neighbourhood Batch Delivery', route: 'batch-delivery' },
  { label: 'About Us', route: 'about' },
  { label: 'Contact Us', route: 'contact' },
];

export const Header: React.FC<HeaderProps> = ({
  activeRoute,
  onNavigate,
  cartCount,
  onOpenCart,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showNotice, setShowNotice] = useState(true);

  const handleNav = (route: PageRoute) => {
    onNavigate(route);
    setMobileOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-[#C8A45D]/35 bg-[#081F17]/97 backdrop-blur-md">
        {showNotice && (
          <div className="bg-[#05140F] border-b border-[#C8A45D]/15 text-[#DEC07E]">
            <div className="mx-auto flex h-8 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 text-[11px] sm:text-xs">
              <p className="truncate pr-3 text-[#DEC07E]/90">
                Competition prototype · Illustrative prices, fees, and sample verification records
              </p>
              <button
                type="button"
                onClick={() => setShowNotice(false)}
                aria-label="Dismiss prototype notice"
                className="shrink-0 text-[#DEC07E]/70 hover:text-[#F6F0E0] transition-colors p-1"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}

        <div className="mx-auto flex h-[70px] max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Luxury emerald & gold brand crest + wordmark */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45D] rounded"
            aria-label="Faith Line Groceries Home"
          >
            <BrandLogo variant="gold-on-dark" />
          </button>

          {/* Zone 2: 5 crisp single-line navigation links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
            {PRIMARY_NAV.map((item) => {
              const isActive = activeRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  className={`relative whitespace-nowrap shrink-0 py-1.5 text-sm font-medium tracking-[0.015em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45D] rounded ${
                    isActive
                      ? 'text-[#E8CE8E]'
                      : 'text-[#F4EFE3]/82 hover:text-[#DEC07E]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[2px] h-[1.5px] bg-gradient-to-r from-[#C8A45D]/40 via-[#E8CE8E] to-[#C8A45D]/40"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Satin gold primary Bag action + mobile trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              className="btn-luxury-gold inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold tracking-wide transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8CE8E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#081F17] min-h-[40px]"
            >
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="tabular-nums">Bag ({cartCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="inline-flex md:hidden items-center justify-center rounded-md border border-[#C8A45D]/40 p-2 text-[#DEC07E] hover:bg-[#154233] transition-colors min-h-[40px] min-w-[40px]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-over navigation drawer in luxury emerald & gold */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="Site navigation">
          <div
            className="absolute inset-0 bg-[#04100C]/70 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 flex w-full max-w-xs flex-col bg-[#081F17] border-l border-[#C8A45D]/30 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#C8A45D]/20 px-5 py-4">
              <BrandLogo variant="gold-on-dark" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="rounded-md p-2 text-[#DEC07E] hover:bg-[#154233] min-h-[44px] min-w-[44px] flex items-center justify-center"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-5 py-6">
              <ul className="space-y-1">
                {MOBILE_ALL_LINKS.map((item) => {
                  const isActive = activeRoute === item.route;
                  return (
                    <li key={item.route}>
                      <button
                        type="button"
                        onClick={() => handleNav(item.route)}
                        className={`flex w-full items-center justify-between rounded-md px-3.5 py-3 text-left text-base font-medium transition-colors min-h-[44px] ${
                          isActive
                            ? 'bg-[#C8A45D] text-[#071D16] font-semibold'
                            : 'text-[#F4EFE3]/90 hover:bg-[#154233] hover:text-[#DEC07E]'
                        }`}
                      >
                        <span>{item.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-8 border-t border-[#C8A45D]/20 pt-6 space-y-3">
                <p className="text-xs text-[#DEC07E]/75">Port Harcourt concept · Prototype demo</p>
                <a
                  href={buildWhatsAppUrl('Hello Faith Line Groceries, I would like to learn more about your grocery procurement concept.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center rounded-md border border-[#C8A45D]/60 px-4 py-3 text-sm font-medium text-[#E8CE8E] hover:bg-[#C8A45D] hover:text-[#071D16] transition-colors"
                >
                  WhatsApp {WHATSAPP_NUMBER}
                </a>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
};
