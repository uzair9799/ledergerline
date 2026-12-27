import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowRight, MessageCircle } from 'lucide-react';
import { BRAND_LOGO, COMPANY_INFO, IMAGES, IMPACT_METRICS } from '../data/ledgerline';
import { useHeroParallax } from '../hooks/useParallax';
import { buildWhatsAppUrl } from '../utils/compliance';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onBookConsultation: () => void;
}

function MetricCounter({
  value,
  suffix,
  active,
}: {
  value: number;
  suffix: string;
  active: boolean;
}) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!active) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setDisplay(value);
      return;
    }
    const start = performance.now();
    const duration = 950;
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(value * eased));
      if (t < 1) {
        raf = window.requestAnimationFrame(tick);
      }
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [active, value]);

  return (
    <span className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export function HeroSection({ onBookConsultation }: HeroSectionProps) {
  const bgRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const emblemRef = useRef<HTMLDivElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);
  const [metricsVisible, setMetricsVisible] = useState(false);

  useHeroParallax(bgRef, gridRef, contentRef);

  // Subtle pointer-reactive 3D tilt on the animated logo emblem (compositor-only transform)
  useEffect(() => {
    const el = emblemRef.current;
    if (!el) return;
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;

    const applyTilt = () => {
      rafId = 0;
      el.style.transform = `perspective(900px) rotateX(${targetY.toFixed(2)}deg) rotateY(${targetX.toFixed(2)}deg)`;
    };

    const onMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      targetX = nx * 12;
      targetY = -ny * 10;
      if (!rafId) rafId = window.requestAnimationFrame(applyTilt);
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = window.requestAnimationFrame(applyTilt);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  useEffect(() => {
    const el = metricsRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setMetricsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMetricsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="top" className="relative bg-[#07101C] text-white">
      {/* Multi-Plane Animated Parallax Hero Viewport */}
      <div className="relative flex min-h-[560px] lg:h-[calc(100svh-138px)] lg:max-h-[760px] items-end lg:items-center overflow-hidden pt-24 pb-12 lg:py-20">
        {/* Layer 0: Slowest Architectural Backdrop with Ambient Drift */}
        <div
          ref={bgRef}
          aria-hidden="true"
          className="parallax-layer absolute -inset-y-12 inset-x-0"
          style={{ transform: 'translate3d(0, 0, 0) scale(1.06)' }}
        >
          <div className="animate-hero-drift h-full w-full">
            <SafeImage
              src={IMAGES.heroArch}
              alt="Modern glass corporate financial headquarters atrium at blue-hour dusk"
              eager
              className="h-full w-full object-cover object-center"
              fallbackLabel="Ledgerline Architectural Atrium"
            />
          </div>
          {/* Measured navy/obsidian scrim preserving contrast for gold and white typography */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#060C16] via-[#060C16]/72 to-[#060C16]/50" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#060C16]/90 via-[#060C16]/55 to-[#060C16]/35" />
        </div>

        {/* Layer 1: Intermediate Parallax Ledger Grid with Sweeping Gold Beams */}
        <div
          ref={gridRef}
          aria-hidden="true"
          className="parallax-layer pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="mx-auto grid h-full max-w-7xl grid-cols-4 px-6 lg:px-10">
            <div className="relative border-l border-white/10 overflow-hidden">
              <div className="animate-ledger-sweep absolute -left-px top-0 h-44 w-[2px] bg-gradient-to-b from-transparent via-[#E2B442]/80 to-transparent" />
            </div>
            <div className="relative border-l border-white/10 overflow-hidden">
              <div className="animate-ledger-sweep-delay absolute -left-px top-0 h-52 w-[2px] bg-gradient-to-b from-transparent via-white/55 to-transparent" />
            </div>
            <div className="relative border-l border-white/10 overflow-hidden">
              <div className="animate-ledger-sweep-slow absolute -left-px top-0 h-40 w-[2px] bg-gradient-to-b from-transparent via-[#E2B442]/70 to-transparent" />
            </div>
            <div className="relative border-x border-white/10" />
          </div>
        </div>

        {/* Layer 2: Foreground Editorial Copy + Animated Monogram Emblem */}
        <div
          ref={contentRef}
          className="parallax-layer relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy Column */}
            <div className="lg:col-span-7 xl:col-span-8 max-w-3xl">
              <p className="animate-fade-up flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm font-medium text-white/80 tracking-wide">
                <span className="whitespace-nowrap">{COMPANY_INFO.legalName}</span>
                <span aria-hidden="true" className="text-[#E2B442]">
                  ·
                </span>
                <span className="whitespace-nowrap">Jal Mahal, Jaipur</span>
                <span aria-hidden="true" className="text-[#E2B442] hidden sm:inline">
                  ·
                </span>
                <span className="whitespace-nowrap">Pan-India Compliance</span>
              </p>

              <h1 className="animate-fade-up-delay-1 mt-4 font-display text-[clamp(2.4rem,5vw,4.35rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-white">
                Rooted in accuracy,{' '}
                <span className="relative inline-block">
                  <span className="text-[#F0CA65]">driven by efficiency.</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-1 h-[2px] bg-gradient-to-r from-[#E2B442] via-white/80 to-transparent"
                  />
                </span>
              </h1>

              <p className="animate-fade-up-delay-2 mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
                End-to-end GST filing, income tax advisory, bookkeeping, company incorporation, and
                statutory licensing—structured so you stay compliant and focused on growth.
              </p>

              <div className="animate-fade-up-delay-3 mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                <button
                  type="button"
                  onClick={onBookConsultation}
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-sm bg-[#A81E35] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#C62C46] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Schedule a Consultation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={buildWhatsAppUrl(
                    COMPANY_INFO.phoneIntl,
                    'Hello Ledgerline, I would like to discuss taxation and compliance services.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-sm border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-150 hover:border-[#E2B442] hover:bg-white/10 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B442]"
                >
                  <MessageCircle className="h-4 w-4 text-[#4ADE80]" aria-hidden="true" />
                  Chat on WhatsApp
                </a>

                <a
                  href="#services"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-white/85 hover:text-[#F0CA65] border-b border-white/30 hover:border-[#F0CA65] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E2B442]"
                >
                  Explore Services
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Animated Brand Emblem Column (Desktop) */}
            <div className="hidden lg:flex lg:col-span-5 xl:col-span-4 items-center justify-center">
              <div
                ref={emblemRef}
                className="transition-transform duration-200 ease-out"
                style={{ transform: 'perspective(900px) rotateX(0deg) rotateY(0deg)' }}
              >
                <div className="animate-emblem-float relative flex h-72 w-72 xl:h-80 xl:w-80 items-center justify-center">
                  {/* Soft Deep-Navy & Gold Atmospheric Halo (filter-free for 60fps compositing) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-2 rounded-full bg-[radial-gradient(circle,rgba(226,180,66,0.20)_0%,rgba(12,42,82,0.42)_48%,transparent_72%)]"
                  />

                  {/* Outer Rotating Gold Hairline Arc */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 320 320"
                    className="animate-orbit-slow absolute inset-0 h-full w-full"
                  >
                    <circle
                      cx="160"
                      cy="160"
                      r="152"
                      fill="none"
                      stroke="rgba(226,180,66,0.28)"
                      strokeWidth="1"
                      strokeDasharray="110 70 40 90"
                    />
                    <circle cx="160" cy="8" r="2.5" fill="#E2B442" />
                  </svg>

                  {/* Inner Counter-Rotating White Architectural Arc */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 320 320"
                    className="animate-orbit-reverse absolute inset-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)]"
                  >
                    <circle
                      cx="160"
                      cy="160"
                      r="140"
                      fill="none"
                      stroke="rgba(255,255,255,0.22)"
                      strokeWidth="1"
                      strokeDasharray="85 55 150 55"
                    />
                  </svg>

                  {/* Attached Ledgerline LL Monogram */}
                  <div className="relative z-10 h-44 w-44 xl:h-48 xl:w-48 overflow-hidden rounded-full border border-[#E2B442]/45 bg-[#011329] shadow-[0_24px_60px_rgba(0,0,0,0.65)] p-2">
                    <img
                      src={BRAND_LOGO}
                      alt="Ledgerline LL monogram emblem"
                      className="h-full w-full rounded-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Ledger Metrics Strip */}
      <div
        ref={metricsRef}
        className="relative z-10 border-t border-white/12 bg-[#0A1019]"
        aria-label="Key performance figures"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-white/10 lg:grid-cols-4 lg:divide-x lg:divide-y-0 px-6 lg:px-10">
          {IMPACT_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className={`py-6 lg:py-7 ${
                idx % 2 === 1 ? 'pl-6 lg:pl-8' : 'pr-6 lg:pr-8'
              } ${idx === 0 ? 'lg:pl-0' : ''} ${idx === 2 ? 'lg:pl-8' : ''} ${
                idx === 3 ? 'lg:pr-0' : ''
              }`}
            >
              <p className="font-display text-[clamp(1.85rem,2.6vw,2.5rem)] font-semibold leading-tight tracking-tight text-white tabular-nums">
                <MetricCounter
                  value={metric.value}
                  suffix={metric.suffix}
                  active={metricsVisible}
                />
              </p>
              <p className="mt-1 text-sm font-medium text-white/90">{metric.label}</p>
              <p className="mt-0.5 text-xs text-white/55">{metric.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
