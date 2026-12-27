import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_LOGO } from '../data/ledgerline';
import { useScrollProgressBar } from '../hooks/useParallax';

interface NavbarProps {
  onBookConsultation: () => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#checklist', label: 'Checklist' },
  { href: '#impact', label: 'Impact' },
  { href: '#contact', label: 'Contact' },
] as const;

export function Navbar({ onBookConsultation }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useScrollProgressBar(progressBarRef);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'bg-[#0A0D10]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-[#0A0D10]/85 via-[#0A0D10]/45 to-transparent border-b border-transparent'
      }`}
    >
      {/* Hairline scroll reading progress bar */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className="h-[2px] w-full origin-left bg-[#E2B442] transition-none"
        style={{ transform: 'scaleX(0)' }}
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Brand mark with attached logo */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 font-display text-xl font-semibold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E2B442]"
        >
          <img
            src={BRAND_LOGO}
            alt="Ledgerline logo"
            className="h-9 w-9 rounded-sm object-cover ring-1 ring-[#E2B442]/35 shrink-0"
          />
          <span>Ledgerline</span>
        </a>

        {/* Zone 2: Five concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/75 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 relative py-1 after:absolute after:inset-x-0 after:bottom-0 after:h-[1px] after:bg-[#C62C46] after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C62C46]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: One primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onBookConsultation();
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-sm bg-[#A81E35] px-4 py-2 text-xs font-semibold tracking-wide text-white transition-colors duration-150 hover:bg-[#C62C46] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Book Consultation
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-sm text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-white/10 bg-[#0A0D10] px-6 py-5"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center text-base font-medium text-white/85 hover:text-white border-b border-white/10"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onBookConsultation();
            }}
            className="mt-5 w-full min-h-[44px] rounded-sm bg-[#A81E35] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#C62C46] cursor-pointer"
          >
            Book Consultation
          </button>
        </nav>
      )}
    </header>
  );
}
