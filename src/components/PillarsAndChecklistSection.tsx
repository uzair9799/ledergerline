import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PILLARS } from '../data/ledgerline';
import { getComplianceChecklist, type EntityType } from '../utils/compliance';

interface PillarsAndChecklistSectionProps {
  onRequestChecklistQuote: (summary: string, entityLabel: string) => void;
}

const ENTITY_OPTIONS: { id: EntityType; label: string }[] = [
  { id: 'proprietorship', label: 'Proprietorship' },
  { id: 'llp', label: 'LLP' },
  { id: 'opc', label: 'OPC' },
  { id: 'pvt-ltd', label: 'Private Limited' },
];

export function PillarsAndChecklistSection({
  onRequestChecklistQuote,
}: PillarsAndChecklistSectionProps) {
  const [entityType, setEntityType] = useState<EntityType>('pvt-ltd');
  const [gstRegistered, setGstRegistered] = useState(true);
  const [handlesFood, setHandlesFood] = useState(false);
  const [importsOrExports, setImportsOrExports] = useState(false);

  const checklist = useMemo(
    () =>
      getComplianceChecklist({
        entityType,
        gstRegistered,
        handlesFood,
        importsOrExports,
      }),
    [entityType, gstRegistered, handlesFood, importsOrExports]
  );

  const entityLabel = ENTITY_OPTIONS.find((e) => e.id === entityType)?.label ?? 'Private Limited';

  const handleRequestQuote = () => {
    const filingCodes = checklist.map((item) => item.code).join(', ');
    onRequestChecklistQuote(
      `Compliance quote request for ${entityLabel} covering: ${filingCodes}.`,
      entityLabel
    );
  };

  return (
    <section id="checklist" className="bg-[#FFFFFF] text-[#0E1318] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Six Operational Pillars */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wide text-[#A81E35] tabular-nums">
            03 · Why Ledgerline
          </p>
          <h2 className="mt-4 font-display text-[clamp(1.9rem,3.4vw,2.85rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0E1318]">
            Six operational standards behind every filing.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 border-t border-black/10 md:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.index}
              className="border-b border-black/10 py-8 pr-6 lg:py-10 lg:pr-10 md:odd:pr-10 md:even:pl-10 lg:even:pl-0 lg:[&:not(:nth-child(3n+1))]:pl-8 lg:[&:not(:nth-child(3n+1))]:border-l"
            >
              <span className="font-mono text-xs font-medium text-[#A81E35] tabular-nums">
                {pillar.index}.
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold text-[#0E1318]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">{pillar.description}</p>
            </div>
          ))}
        </div>

        {/* Interactive Statutory Compliance Checklist */}
        <div className="mt-24 lg:mt-28 rounded-sm border border-black/10 bg-[#F6F7F8] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
            {/* Controls Column */}
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-medium tracking-wide text-[#A81E35]">
                Interactive Statutory Explorer
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#0E1318] sm:text-3xl">
                Check what filings your business needs.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                Select your entity structure and operational profile to preview the core annual,
                quarterly, and monthly compliance obligations Ledgerline manages for you.
              </p>

              <fieldset className="mt-7">
                <legend className="text-xs font-semibold text-[#0E1318]">Business Structure</legend>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {ENTITY_OPTIONS.map((option) => {
                    const active = entityType === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setEntityType(option.id)}
                        className={`min-h-[42px] rounded-sm border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A81E35] ${
                          active
                            ? 'border-[#0E1318] bg-[#0E1318] text-white'
                            : 'border-black/15 bg-white text-[#1F2937] hover:border-black/40'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset className="mt-7 space-y-3 border-t border-black/10 pt-6">
                <legend className="text-xs font-semibold text-[#0E1318]">
                  Additional Registrations
                </legend>
                <label className="flex min-h-[40px] items-center gap-3 text-sm text-[#1F2937] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={gstRegistered}
                    onChange={(e) => setGstRegistered(e.target.checked)}
                    className="h-4 w-4 accent-[#A81E35] rounded-sm cursor-pointer"
                  />
                  <span>GST Registered Business</span>
                </label>
                <label className="flex min-h-[40px] items-center gap-3 text-sm text-[#1F2937] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={handlesFood}
                    onChange={(e) => setHandlesFood(e.target.checked)}
                    className="h-4 w-4 accent-[#A81E35] rounded-sm cursor-pointer"
                  />
                  <span>Food &amp; Beverage Operations (FSSAI)</span>
                </label>
                <label className="flex min-h-[40px] items-center gap-3 text-sm text-[#1F2937] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={importsOrExports}
                    onChange={(e) => setImportsOrExports(e.target.checked)}
                    className="h-4 w-4 accent-[#A81E35] rounded-sm cursor-pointer"
                  />
                  <span>Import or Export Activity (IEC)</span>
                </label>
              </fieldset>

              <button
                type="button"
                onClick={handleRequestQuote}
                className="mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#A81E35] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#84172A] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A81E35]"
              >
                Request Custom Compliance Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Live Checklist Output Column */}
            <div className="lg:col-span-7">
              <div className="flex items-baseline justify-between gap-4 border-b border-black/12 pb-3">
                <h4 className="font-display text-sm font-semibold text-[#0E1318]">
                  Statutory Checklist for {entityLabel}
                </h4>
                <span
                  data-testid="checklist-count"
                  className="font-mono text-xs text-[#4B5563] tabular-nums"
                >
                  {checklist.length} items
                </span>
              </div>

              <div className="divide-y divide-black/10" role="region" aria-live="polite">
                {checklist.map((item) => (
                  <div
                    key={item.code}
                    className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[6.5rem_1fr_auto] sm:gap-4 sm:items-baseline"
                  >
                    <span className="font-mono text-xs font-medium text-[#A81E35] tabular-nums">
                      {item.code}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#0E1318]">{item.name}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#4B5563]">{item.note}</p>
                    </div>
                    <span className="text-xs text-[#4B5563] whitespace-nowrap sm:text-right">
                      {item.category} · {item.frequency}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
