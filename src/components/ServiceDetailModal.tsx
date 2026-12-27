import { useEffect, useRef } from 'react';
import { ArrowRight, Check, FileText, X } from 'lucide-react';
import type { ServiceItem } from '../data/ledgerline';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onInquire: (serviceTitle: string) => void;
}

export function ServiceDetailModal({ service, onClose, onInquire }: ServiceDetailModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!service) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-[#050709]/80 backdrop-blur-sm"
      />

      {/* Panel */}
      <div className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-sm border border-black/10 bg-[#FFFFFF] text-[#0E1318] shadow-2xl">
        <div className="sticky top-0 z-10 flex items-start justify-between gap-6 border-b border-black/10 bg-[#FFFFFF]/95 backdrop-blur-sm px-6 py-5 sm:px-8">
          <div>
            <p className="text-xs font-medium text-[#4B5563] tabular-nums">
              <span className="font-mono text-[#A81E35]">{service.index}.</span>
              <span aria-hidden="true" className="mx-2 text-black/25">
                ·
              </span>
              <span>{service.categoryLabel}</span>
              <span aria-hidden="true" className="mx-2 text-black/25">
                ·
              </span>
              <span>{service.cadence}</span>
            </p>
            <h2
              id="service-modal-title"
              className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#0E1318] sm:text-3xl"
            >
              {service.title}
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={`Close ${service.title} details`}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm text-[#4B5563] hover:bg-black/5 hover:text-[#0E1318] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A81E35]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-6 py-6 sm:px-8 sm:py-8 space-y-8">
          <p className="text-base leading-relaxed text-[#374151]">{service.description}</p>

          <div>
            <h3 className="font-display text-sm font-semibold text-[#0E1318]">
              Scope of Deliverables
            </h3>
            <ul className="mt-4 divide-y divide-black/8 border-y border-black/8">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 py-3 text-sm text-[#1F2937]">
                  <Check className="h-4 w-4 shrink-0 text-[#A81E35] mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-[#0E1318]">
              Typical Documents Required
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {service.documentsRequired.map((doc) => (
                <li
                  key={doc}
                  className="flex items-start gap-2.5 rounded-sm bg-[#F6F7F8] p-3.5 text-sm text-[#374151]"
                >
                  <FileText
                    className="h-4 w-4 shrink-0 text-[#4B5563] mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-black/10 bg-[#F6F7F8] px-6 py-5 sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] rounded-sm px-4 py-2 text-sm font-medium text-[#4B5563] hover:text-[#0E1318] transition-colors cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => onInquire(service.title)}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#A81E35] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#84172A] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A81E35]"
          >
            Inquire About {service.title}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
