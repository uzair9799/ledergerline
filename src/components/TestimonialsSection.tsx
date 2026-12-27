import { useRef } from 'react';
import { TESTIMONIALS } from '../data/ledgerline';
import { useElementParallax } from '../hooks/useParallax';

export function TestimonialsSection() {
  const middleColRef = useRef<HTMLDivElement>(null);
  useElementParallax(middleColRef, -20, 1);

  return (
    <section id="impact" className="bg-[#ECEFF2] text-[#0E1318] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wide text-[#A81E35] tabular-nums">
            04 · Client Success Stories
          </p>
          <h2 className="mt-4 font-display text-[clamp(1.9rem,3.4vw,2.85rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0E1318]">
            Trusted by businesses across Jaipur and beyond.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10 items-stretch">
          {TESTIMONIALS.map((item, idx) => (
            <div
              key={item.id}
              ref={idx === 1 ? middleColRef : undefined}
              className={`flex flex-col justify-between border-t border-black/20 pt-7 ${
                idx === 1 ? 'parallax-layer md:mt-6' : ''
              }`}
            >
              <div>
                <h3 className="font-display text-lg font-semibold text-[#0E1318]">
                  {item.heading}
                </h3>
                <blockquote className="mt-4 text-base leading-[1.7] text-[#2D3540]">
                  “{item.quote}”
                </blockquote>
              </div>

              <footer className="mt-8 border-t border-black/10 pt-4 text-xs text-[#4B5563]">
                <span className="font-semibold text-[#0E1318]">{item.author}</span>
                <span aria-hidden="true" className="mx-2 text-black/30">
                  ·
                </span>
                <span>{item.location}</span>
              </footer>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
