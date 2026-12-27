import { useRef } from 'react';
import { ABOUT_CHAPTERS, IMAGES } from '../data/ledgerline';
import { useElementParallax } from '../hooks/useParallax';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  const imgOneRef = useRef<HTMLDivElement>(null);
  const imgTwoRef = useRef<HTMLDivElement>(null);

  useElementParallax(imgOneRef, 36, 1.09);
  useElementParallax(imgTwoRef, -28, 1.09);

  return (
    <section id="about" className="bg-[#F6F7F8] text-[#0E1318] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium tracking-wide text-[#A81E35] tabular-nums">
              01 · About Ledgerline
            </p>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,3.4vw,2.85rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0E1318]">
              Where your numbers find clarity and compliance stays on track.
            </h2>
            <p className="mt-6 text-base leading-[1.7] text-[#3F4854]">
              At Ledgerline, we deliver dependable, end-to-end taxation and accounting solutions
              built for startups, growing enterprises, and established businesses across India. Our
              mission is straightforward: simplify complex statutory obligations so your team can
              focus on operating and expanding the business.
            </p>

            <div className="mt-9 border-t border-black/10 pt-7 space-y-6">
              {ABOUT_CHAPTERS.map((chapter) => (
                <div key={chapter.index} className="grid grid-cols-[2.25rem_1fr] gap-3">
                  <span className="font-mono text-xs font-medium text-[#A81E35] pt-1 tabular-nums">
                    {chapter.index}.
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#0E1318]">
                      {chapter.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">{chapter.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Sticky Differential Parallax Photography Column */}
          <div className="lg:col-span-7 lg:sticky lg:top-24 grid grid-cols-1 sm:grid-cols-12 gap-6 lg:gap-7 items-stretch">
            <div className="sm:col-span-7 flex flex-col gap-5">
              <div className="overflow-hidden rounded-sm bg-[#DDE2E7] aspect-[4/5]">
                <div ref={imgOneRef} className="parallax-layer h-full w-full">
                  <SafeImage
                    src={IMAGES.advisoryDesk}
                    alt="Minimalist walnut executive desk with charcoal linen ledger book and brass fountain pen"
                    className="h-full w-full object-cover"
                    fallbackLabel="Advisory Ledger & Records"
                  />
                </div>
              </div>
              <p className="text-xs leading-relaxed text-[#4B5563]">
                <span className="font-semibold text-[#0E1318]">Jaipur Advisory Practice</span>
                <span aria-hidden="true" className="mx-2 text-black/25">
                  ·
                </span>
                Serving founders, retail businesses, and private limited companies across India.
              </p>
            </div>

            <div className="sm:col-span-5 flex flex-col justify-between gap-6 sm:pt-14">
              <div className="overflow-hidden rounded-sm bg-[#DDE2E7] aspect-[3/4]">
                <div ref={imgTwoRef} className="parallax-layer h-full w-full">
                  <SafeImage
                    src={IMAGES.digitalArchive}
                    alt="Contemporary fluted glass financial office corridor with calm natural daylight"
                    className="h-full w-full object-cover"
                    fallbackLabel="Digital Compliance Archive"
                  />
                </div>
              </div>

              <div className="border-t border-black/12 pt-5">
                <p className="font-display text-base font-semibold text-[#0E1318]">
                  Comprehensive support under one roof
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                  From GST returns and corporate payroll to ROC filings, FSSAI, IEC, and MSME Udyam
                  approvals—every regulatory track is coordinated inside a single accountable team.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
