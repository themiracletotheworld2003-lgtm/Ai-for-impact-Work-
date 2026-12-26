import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { PageRoute } from '../types';
import { buildWhatsAppUrl, WHATSAPP_NUMBER } from '../data/mockData';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#071D16] border-t border-[#C8A45D]/35 text-[#F4EFE3]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45D] rounded"
            >
              <BrandLogo variant="gold-on-dark" showSubtitle />
            </button>
            <p className="font-serif-display text-lg text-[#E8CE8E]">
              Your Market. Your Choice. Delivered.
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#F4EFE3]/75">
              A proposed grocery procurement and delivery service concept for Port Harcourt,
              Rivers State, Nigeria. Focused on convenience, transparent checking, and coordinated
              packaging.
            </p>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#DEC07E] uppercase">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F4EFE3]/80">
              <li>
                <button type="button" onClick={() => onNavigate('home')} className="hover:text-[#E8CE8E] transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('shop')} className="hover:text-[#E8CE8E] transition-colors">
                  Shop Groceries
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('custom-list')} className="hover:text-[#E8CE8E] transition-colors">
                  Custom Shopping List
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('how-it-works')} className="hover:text-[#E8CE8E] transition-colors">
                  How It Works
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#DEC07E] uppercase">
              Signature Innovations
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F4EFE3]/80">
              <li>
                <button type="button" onClick={() => onNavigate('trustcheck')} className="hover:text-[#E8CE8E] transition-colors">
                  FL TrustCheck
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('freshpack')} className="hover:text-[#E8CE8E] transition-colors">
                  FL FreshPack
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('batch-delivery')} className="hover:text-[#E8CE8E] transition-colors">
                  Neighbourhood Batch Delivery
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('about')} className="hover:text-[#E8CE8E] transition-colors">
                  About Us
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#DEC07E] uppercase">
              Contact
            </h3>
            <p className="text-sm text-[#F4EFE3]/80">Port Harcourt, Rivers State, Nigeria</p>
            <a
              href={buildWhatsAppUrl('Hello Faith Line Groceries, I am reaching out from the website prototype.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E8CE8E] hover:text-white transition-colors"
            >
              <span>WhatsApp / Phone: {WHATSAPP_NUMBER}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="text-sm text-[#F4EFE3]/80 underline decoration-[#C8A45D]/70 underline-offset-4 hover:text-[#E8CE8E] transition-colors"
              >
                Open Contact Form
              </button>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-[#C8A45D]/20 pt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[#F4EFE3]/65">
          <p>© Faith Line Groceries · Competition Website Prototype</p>
          <p>All product prices, service fees, verification records, and checkout steps are illustrative demo data.</p>
        </div>
      </div>
    </footer>
  );
};
