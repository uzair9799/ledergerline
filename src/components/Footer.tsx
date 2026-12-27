import { BRAND_LOGO, COMPANY_INFO, SERVICES, type ServiceItem } from '../data/ledgerline';
import { buildWhatsAppUrl } from '../utils/compliance';

interface FooterProps {
  onSelectService: (service: ServiceItem) => void;
}

export function Footer({ onSelectService }: FooterProps) {
  const licensesService = SERVICES.find((s) => s.id === 'licenses-registrations');

  return (
    <footer className="bg-[#07101C] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a
              href="#top"
              className="inline-flex items-center gap-3 font-display text-2xl font-semibold tracking-tight text-white"
            >
              <img
                src={BRAND_LOGO}
                alt="Ledgerline logo"
                className="h-10 w-10 rounded-sm object-cover ring-1 ring-[#E2B442]/40 shrink-0"
              />
              <span>{COMPANY_INFO.name}</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
              {COMPANY_INFO.tagline}. End-to-end taxation, bookkeeping, company incorporation, and
              corporate compliance support.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold text-white/90">Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/65">
              {SERVICES.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold text-white/90">Licenses</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/65">
              {['FSSAI License', 'Import Export Code (IEC)', 'MSME (Udyam) Registration'].map(
                (label) => (
                  <li key={label}>
                    <button
                      type="button"
                      onClick={() => licensesService && onSelectService(licensesService)}
                      className="hover:text-white transition-colors text-left cursor-pointer"
                    >
                      {label}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold text-white/90">Contact</h3>
            <div className="mt-4 space-y-2 text-sm text-white/65 leading-relaxed">
              <p className="text-white/85">{COMPANY_INFO.legalName}</p>
              <p>
                {COMPANY_INFO.addressLine1}
                <br />
                {COMPANY_INFO.addressLine2}
              </p>
              <p className="tabular-nums pt-1">
                <a
                  href={`tel:+${COMPANY_INFO.phoneIntl}`}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={buildWhatsAppUrl(
                    COMPANY_INFO.phoneIntl,
                    'Hello Ledgerline, I would like to connect regarding compliance services.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#4ADE80] hover:text-white transition-colors"
                >
                  Chat on WhatsApp
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {COMPANY_INFO.legalName}. All rights reserved.</p>
          <p>
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <span aria-hidden="true" className="mx-2 text-white/25">
              ·
            </span>
            <a href="#services" className="hover:text-white transition-colors">
              Services
            </a>
            <span aria-hidden="true" className="mx-2 text-white/25">
              ·
            </span>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
