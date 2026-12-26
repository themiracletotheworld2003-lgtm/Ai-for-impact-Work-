import React, { useState } from 'react';
import { CheckCircle2, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { WHATSAPP_BASE_URL, WHATSAPP_NUMBER, buildWhatsAppUrl } from '../data/mockData';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('General Prototype Enquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Please enter your name and a brief message before submitting.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const whatsappDirectUrl = buildWhatsAppUrl(
    message.trim()
      ? `Hello Faith Line Groceries (${subject}): ${message.trim()} — from ${name.trim() || 'Website visitor'}`
      : 'Hello Faith Line Groceries, I would like to learn more about the grocery procurement concept.'
  );

  return (
    <div className="min-h-screen bg-[#F4EFE3] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium tracking-[0.2em] text-[#8A6826] uppercase">
            Get in Touch
          </p>
          <h1 className="mt-2 font-serif-display text-4xl sm:text-5xl font-semibold text-[#0C2D22]">
            Contact Faith Line Groceries
          </h1>
          <p className="mt-3 text-base text-[#506059] leading-relaxed">
            Reach out via the confirmed WhatsApp line below or test the demo enquiry form. No
            street address or email account has been published for this prototype.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Luxury Emerald WhatsApp Card */}
          <div className="lg:col-span-5">
            <div className="emerald-hero-surface rounded-sm border border-[#C8A45D]/40 p-8 text-[#F4EFE3] space-y-6 h-full flex flex-col justify-between">
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-medium tracking-[0.2em] text-[#DEC07E] uppercase">
                    Confirmed Contact Channel
                  </p>
                  <h2 className="mt-2 font-serif-display text-2xl sm:text-3xl font-semibold">
                    WhatsApp Direct Line
                  </h2>
                  <p className="mt-2 text-sm text-[#F4EFE3]/80 leading-relaxed">
                    Chat directly about the Faith Line Groceries competition concept, sample
                    catalogue, or custom shopping list workflow.
                  </p>
                </div>

                <div className="space-y-4 border-t border-[#C8A45D]/25 pt-5 text-sm">
                  <div className="flex items-start gap-3">
                    <Phone className="h-4 w-4 text-[#DEC07E] mt-1 shrink-0" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#F4EFE3]/60">
                        WhatsApp / Phone
                      </p>
                      <p className="mt-0.5 font-mono text-lg font-medium text-[#DEC07E] tabular-nums">
                        {WHATSAPP_NUMBER}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 text-[#DEC07E] mt-1 shrink-0" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#F4EFE3]/60">
                        Conceptual Market Location
                      </p>
                      <p className="mt-0.5 text-[#F4EFE3]/90">
                        Port Harcourt, Rivers State, Nigeria
                      </p>
                      <p className="text-xs text-[#F4EFE3]/60 mt-0.5">
                        Physical street address not supplied — intentionally omitted.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <a
                  href={WHATSAPP_BASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-luxury-gold inline-flex w-full items-center justify-center gap-2 rounded-sm px-6 py-3.5 text-sm font-semibold"
                >
                  <MessageCircle className="h-4 w-4" />
                  Open WhatsApp ({WHATSAPP_NUMBER})
                </a>
              </div>
            </div>
          </div>

          {/* Right Demo Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-sm bg-white border border-[#0C2D22]/12 shadow-sm p-6 sm:p-8">
              <h2 className="font-serif-display text-2xl font-semibold text-[#0C2D22]">
                Send an Enquiry (Demo Form)
              </h2>
              <p className="mt-1 text-sm text-[#506059]">
                Front-end prototype form — submissions display a simulated confirmation and are not
                transmitted to a live server or email inbox.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-sm border border-[#C8A45D]/45 bg-[#F4EFE3] p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-[#0C2D22] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-serif-display text-xl font-semibold text-[#0C2D22]">
                        Demo Confirmation Recorded
                      </h3>
                      <p className="mt-1 text-sm text-[#26332D] leading-relaxed">
                        Thank you, <strong>{name}</strong>. This prototype does not deliver emails
                        automatically. To send this message directly, continue via WhatsApp below.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href={whatsappDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-luxury-gold inline-flex items-center gap-2 rounded-sm px-5 py-2.5 text-sm font-semibold"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send via WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setPhone('');
                        setMessage('');
                      }}
                      className="rounded-sm border border-[#0C2D22]/20 bg-white px-5 py-2.5 text-sm font-medium text-[#0C2D22] hover:border-[#C8A45D]"
                    >
                      Submit Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  {error && (
                    <div className="rounded-sm border border-[#8A6826]/40 bg-[#C8A45D]/12 px-4 py-3 text-sm text-[#0C2D22]">
                      {error}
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
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-sm border border-[#0C2D22]/20 bg-[#FAF8F2] px-3.5 py-2.5 text-sm text-[#1E2B25] focus:border-[#C8A45D] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium uppercase tracking-wider text-[#506059] mb-1.5">
                        Phone / WhatsApp (Optional)
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 0800 000 0000"
                        className="w-full rounded-sm border border-[#0C2D22]/20 bg-[#FAF8F2] px-3.5 py-2.5 text-sm text-[#1E2B25] focus:border-[#C8A45D] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-[#506059] mb-1.5">
                      Topic
                    </label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full rounded-sm border border-[#0C2D22]/20 bg-[#FAF8F2] px-3.5 py-2.5 text-sm text-[#1E2B25] focus:border-[#C8A45D] focus:outline-none"
                    >
                      <option>General Prototype Enquiry</option>
                      <option>FL TrustCheck Process</option>
                      <option>FL FreshPack &amp; Handling</option>
                      <option>Neighbourhood Batch Delivery</option>
                      <option>Competition / Feedback</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-[#506059] mb-1.5">
                      Message *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your question or feedback..."
                      className="w-full rounded-sm border border-[#0C2D22]/20 bg-[#FAF8F2] px-3.5 py-2.5 text-sm text-[#1E2B25] focus:border-[#C8A45D] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-luxury-gold inline-flex items-center gap-2 rounded-sm px-6 py-3 text-sm font-semibold"
                  >
                    <Send className="h-4 w-4" />
                    Submit Demo Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
