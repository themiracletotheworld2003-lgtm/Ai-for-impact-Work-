import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, MapPin, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, WHATSAPP_NUMBER } from '../data/mockData';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !message.trim()) {
      setError('Please enter your name and message.');
      return;
    }
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-[#F4EFE3] py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wider text-[#8A6826] uppercase">
            Direct Contact · Port Harcourt Concept
          </p>
          <h1 className="mt-2 font-serif-display text-3xl font-semibold tracking-tight text-[#0C2D22] sm:text-5xl">
            Contact Us
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#54635C]">
            Questions or feedback regarding the Faith Line Groceries prototype? Reach out via
            WhatsApp or send a demonstration enquiry using the form below.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Contact Details */}
          <div className="md:col-span-5 space-y-5">
            <div className="emerald-hero-surface rounded-xl border border-[#C8A45D]/45 p-7 text-[#F4EFE3]">
              <MessageCircle className="h-6 w-6 text-[#DEC07E]" aria-hidden="true" />
              <h2 className="mt-4 font-serif-display text-2xl font-semibold text-[#F7F2E6]">WhatsApp &amp; Phone</h2>
              <p className="mt-2 text-sm text-[#F4EFE3]/80">
                Use the confirmed contact number below to open WhatsApp directly with a prepared
                message.
              </p>
              <p className="mt-4 font-mono text-xl font-medium text-[#E8CE8E] tabular-nums">
                {WHATSAPP_NUMBER}
              </p>
              <a
                href={buildWhatsAppUrl('Hello Faith Line Groceries, I would like to connect regarding your grocery procurement concept.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-luxury-gold mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-all min-h-[44px]"
              >
                <span>Open WhatsApp Chat</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="rounded-xl border border-[#26332D]/12 bg-white p-6 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A45D]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#0C2D22]">Proposed service location</p>
                  <p className="text-[#54635C]">Port Harcourt, Rivers State, Nigeria</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A45D]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#0C2D22]">Phone</p>
                  <a href={`tel:${WHATSAPP_NUMBER}`} className="text-[#54635C] hover:text-[#0C2D22] tabular-nums">
                    {WHATSAPP_NUMBER}
                  </a>
                </div>
              </div>
              <p className="border-t border-[#26332D]/10 pt-3 text-xs text-[#54635C]">
                No physical street address or email account has been published for this competition
                prototype.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-7">
            <div className="rounded-xl border border-[#26332D]/12 bg-white p-7 sm:p-8">
              {sent ? (
                <div className="py-8 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#C8A45D]" />
                  <h2 className="mt-4 font-serif-display text-2xl font-semibold text-[#0C2D22]">
                    Enquiry recorded (demo)
                  </h2>
                  <p className="mt-2 text-sm text-[#54635C]">
                    Thank you, {name}. This contact form demonstrates client-side submission only.
                    For real communication, please use WhatsApp at {WHATSAPP_NUMBER}.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={buildWhatsAppUrl(`Hello Faith Line Groceries, my name is ${name}. ${message}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#0C2D22] px-5 py-2.5 text-sm font-medium text-[#F4EFE3] hover:bg-[#071D16]"
                    >
                      <span>Send via WhatsApp</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setName('');
                        setPhone('');
                        setMessage('');
                      }}
                      className="rounded-md border border-[#26332D]/20 px-5 py-2.5 text-sm font-medium text-[#26332D] hover:bg-[#F4EFE3]"
                    >
                      Send Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <h2 className="font-serif-display text-xl font-semibold text-[#0C2D22]">
                    Send an enquiry
                  </h2>
                  <div>
                    <label htmlFor="ct-name" className="block text-xs font-medium text-[#26332D] mb-1.5">
                      Your name *
                    </label>
                    <input
                      id="ct-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full rounded-md border border-[#26332D]/20 bg-white px-3.5 py-2.5 text-sm text-[#26332D] focus:border-[#0C2D22] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="ct-phone" className="block text-xs font-medium text-[#26332D] mb-1.5">
                      Phone / WhatsApp (optional)
                    </label>
                    <input
                      id="ct-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g., 080..."
                      className="w-full rounded-md border border-[#26332D]/20 bg-white px-3.5 py-2.5 text-sm text-[#26332D] focus:border-[#0C2D22] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="ct-message" className="block text-xs font-medium text-[#26332D] mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="ct-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Ask about FL TrustCheck, custom lists, or the competition prototype..."
                      className="w-full rounded-md border border-[#26332D]/20 bg-white px-3.5 py-2.5 text-sm text-[#26332D] focus:border-[#0C2D22] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <div role="alert" className="rounded-md border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full rounded-md bg-[#0C2D22] px-6 py-3 text-sm font-medium text-[#F4EFE3] hover:bg-[#071D16] transition-colors min-h-[44px]"
                  >
                    Submit Demo Enquiry
                  </button>
                  <p className="text-center text-[11px] text-[#54635C]">
                    Form submission is simulated locally · Direct contact is via WhatsApp {WHATSAPP_NUMBER}
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
