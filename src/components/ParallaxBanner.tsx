import { useRef } from 'react';
import { IMAGES } from '../data/ledgerline';
import { useElementParallax } from '../hooks/useParallax';
import { SafeImage } from './SafeImage';

export function ParallaxBanner() {
  const bgRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useElementParallax(bgRef, 72, 1.18);
  useElementParallax(textRef, -22, 1);

  return (
    <section
      aria-label="Ledgerline philosophy"
      className="relative flex min-h-[54vh] items-center overflow-hidden bg-[#0A0D10] py-24 lg:py-32"
    >
      <div
        ref={bgRef}
        aria-hidden="true"
        className="parallax-layer absolute -inset-y-20 inset-x-0"
      >
        <SafeImage
          src={IMAGES.financialDistrict}
          alt="Twilight architectural skyline of sleek glass financial district towers with subtle crimson horizon glow"
          className="h-full w-full object-cover object-center"
          fallbackLabel="Financial District Horizon"
        />
        <div className="absolute inset-0 bg-[#0A0D10]/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0D10]/55 via-transparent to-[#0A0D10]/65" />
      </div>

      <div
        ref={textRef}
        className="parallax-layer relative z-10 mx-auto max-w-4xl px-6 text-center lg:px-10"
      >
        <p className="font-mono text-xs font-medium tracking-wide text-[#F07386]">
          Built for Speed and Simplicity
        </p>
        <blockquote className="mt-5 font-display text-[clamp(1.75rem,3.6vw,3rem)] font-semibold leading-[1.18] tracking-[-0.02em] text-white">
          “We handle your accounting, GST, and statutory compliance—so you can focus on what truly
          matters: running and expanding your business.”
        </blockquote>
        <p className="mt-6 text-sm text-white/70">Ledgerline Services Pvt Ltd · Jaipur</p>
      </div>
    </section>
  );
}
