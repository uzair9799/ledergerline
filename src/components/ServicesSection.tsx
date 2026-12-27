import { useMemo, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  SERVICE_FILTER_TABS,
  SERVICES,
  type ServiceCategory,
  type ServiceItem,
} from '../data/ledgerline';
import { useElementParallax } from '../hooks/useParallax';
import { filterServicesByCategory } from '../utils/compliance';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

function FeaturedServiceCard({
  service,
  parallaxRange,
  onSelect,
}: {
  service: ServiceItem;
  parallaxRange: number;
  onSelect: (service: ServiceItem) => void;
}) {
  const imgRef = useRef<HTMLDivElement>(null);
  useElementParallax(imgRef, parallaxRange, 1.08);

  return (
    <article className="group flex flex-col overflow-hidden rounded-sm border border-white/12 bg-[#11161C] transition-colors duration-200 hover:border-white/25">
      {service.image && (
        <div className="relative aspect-[16/10] overflow-hidden bg-[#19202A]">
          <div ref={imgRef} className="parallax-layer h-full w-full">
            <SafeImage
              src={service.image}
              alt={service.imageAlt ?? service.title}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              fallbackLabel={service.title}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#11161C]/75 via-transparent to-transparent" />
        </div>
      )}

      <div className="flex flex-1 flex-col p-7 lg:p-8">
        <p className="text-xs font-medium text-white/60 tabular-nums">
          <span className="font-mono text-[#E0536A]">{service.index}.</span>
          <span aria-hidden="true" className="mx-2 text-white/25">
            ·
          </span>
          <span>{service.categoryLabel}</span>
          <span aria-hidden="true" className="mx-2 text-white/25">
            ·
          </span>
          <span>{service.cadence}</span>
        </p>

        <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white">
          {service.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-white/75 flex-1">{service.summary}</p>

        <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 border-t border-white/10 pt-5 text-xs text-white/70">
          {service.deliverables.slice(0, 4).map((item) => (
            <li key={item} className="truncate">
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-6">
          <button
            type="button"
            onClick={() => onSelect(service)}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-white hover:text-[#F07386] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C62C46]"
          >
            View Scope &amp; Documents
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');

  const filtered = useMemo(
    () => filterServicesByCategory(SERVICES, activeCategory),
    [activeCategory]
  );

  const showBentoLayout = activeCategory === 'all';
  const featured = showBentoLayout ? filtered.slice(0, 2) : [];
  const secondary = showBentoLayout ? filtered.slice(2) : filtered;

  return (
    <section id="services" className="bg-[#0A0D10] text-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wide text-[#E0536A] tabular-nums">
              02 · Core Services
            </p>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,3.4vw,2.85rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-white">
              Structured financial services across every stage of growth.
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter services by practice area"
            className="inline-flex flex-wrap items-center gap-1 rounded-sm border border-white/12 bg-[#11161C] p-1 self-start lg:self-auto"
          >
            {SERVICE_FILTER_TABS.map((tab) => {
              const isActive = tab.id === activeCategory;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`min-h-[38px] rounded-sm px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                    isActive
                      ? 'bg-[#A81E35] text-white'
                      : 'text-white/70 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Asymmetric Top Row (All view) */}
        {featured.length > 0 && (
          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            {featured.map((service, idx) => (
              <FeaturedServiceCard
                key={service.id}
                service={service}
                parallaxRange={idx === 0 ? 28 : -24}
                onSelect={onSelectService}
              />
            ))}
          </div>
        )}

        {/* Crisp Hairline Secondary / Filtered Grid */}
        <div
          className={`grid grid-cols-1 gap-px bg-white/12 border border-white/12 sm:grid-cols-2 ${
            secondary.length === 1 ? 'lg:grid-cols-1 max-w-2xl' : 'lg:grid-cols-2'
          } ${featured.length > 0 ? 'mt-8' : 'mt-14'}`}
        >
          {secondary.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col bg-[#0D1116] p-7 lg:p-9 transition-colors duration-150 hover:bg-[#131920]"
            >
              <div className="flex items-start justify-between gap-4">
                <p className="text-xs font-medium text-white/60 tabular-nums">
                  <span className="font-mono text-[#E0536A]">{service.index}.</span>
                  <span aria-hidden="true" className="mx-2 text-white/25">
                    ·
                  </span>
                  <span>{service.categoryLabel}</span>
                  <span aria-hidden="true" className="mx-2 text-white/25">
                    ·
                  </span>
                  <span>{service.cadence}</span>
                </p>
              </div>

              <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-white">
                {service.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-white/75 flex-1">
                {service.summary}
              </p>

              <p className="mt-5 text-xs text-white/55 leading-relaxed">
                Includes: {service.deliverables.slice(0, 3).join(' · ')}
              </p>

              <div className="mt-7 pt-5 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => onSelectService(service)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-white hover:text-[#F07386] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C62C46]"
                >
                  View Scope &amp; Documents
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
