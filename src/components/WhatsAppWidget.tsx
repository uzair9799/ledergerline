import { useEffect, useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { BRAND_LOGO, COMPANY_INFO } from '../data/ledgerline';
import { buildWhatsAppUrl } from '../utils/compliance';

const QUICK_TOPICS = [
  'GST Registration & Filing',
  'Income Tax Return (ITR)',
  'Company Incorporation',
  'Licenses (FSSAI / IEC / Udyam)',
] as const;

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState(
    'Hello Ledgerline, I need assistance with taxation and compliance services.'
  );

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const targetUrl = buildWhatsAppUrl(COMPANY_INFO.phoneIntl, message);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="WhatsApp quick chat"
          className="animate-popup-rise w-[calc(100vw-2.5rem)] max-w-[336px] overflow-hidden rounded-sm border border-black/15 bg-white text-[#0E1318] shadow-2xl"
        >
          {/* Popup Header */}
          <div className="flex items-center justify-between gap-3 bg-[#071426] px-4 py-3.5 text-white">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={BRAND_LOGO}
                alt="Ledgerline logo"
                className="h-9 w-9 shrink-0 rounded-full border border-[#E2B442]/45 object-cover"
              />
              <div className="min-w-0">
                <p className="font-display text-sm font-semibold truncate">Ledgerline</p>
                <p className="text-[11px] text-white/75 truncate tabular-nums">
                  {COMPANY_INFO.phoneDisplay} · Jaipur
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp popup"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm text-white/80 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Popup Body */}
          <div className="space-y-4 bg-[#F6F7F8] p-4">
            <div className="rounded-sm border border-black/8 bg-white p-3 text-xs leading-relaxed text-[#374151]">
              Hi! Select a topic below or type your query to message our Jaipur team directly on
              WhatsApp.
            </div>

            <div className="flex flex-wrap gap-1.5">
              {QUICK_TOPICS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() =>
                    setMessage(`Hello Ledgerline, I would like help with ${topic}.`)
                  }
                  className="rounded-sm border border-black/12 bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#1F2937] hover:border-[#15803D] hover:text-[#15803D] transition-colors cursor-pointer"
                >
                  {topic}
                </button>
              ))}
            </div>

            <div>
              <label htmlFor="wa-popup-message" className="sr-only">
                WhatsApp message
              </label>
              <textarea
                id="wa-popup-message"
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-sm border border-black/15 bg-white px-3 py-2 text-xs text-[#0E1318] focus:border-[#15803D] focus:outline-none focus:ring-1 focus:ring-[#15803D]"
              />
            </div>

            <a
              href={targetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-sm bg-[#15803D] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              Start WhatsApp Chat
            </a>
          </div>
        </div>
      )}

      {/* Sticky Floating Trigger */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'Close WhatsApp chat popup' : 'Chat with Ledgerline on WhatsApp'}
        className="inline-flex min-h-[50px] items-center gap-2.5 rounded-full bg-[#15803D] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(21,128,61,0.38)] transition-transform duration-150 hover:scale-[1.03] hover:bg-[#166534] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        {open ? (
          <>
            <X className="h-5 w-5" aria-hidden="true" />
            <span className="whitespace-nowrap">Close</span>
          </>
        ) : (
          <>
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            <span className="whitespace-nowrap">WhatsApp</span>
          </>
        )}
      </button>
    </div>
  );
}
