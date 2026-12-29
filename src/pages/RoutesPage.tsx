import { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, MapPin } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { IMAGES, ROUTES } from '../data/siteData';
import type { RouteCategory, RouteItem, TripDraft } from '../types';

interface RoutesPageProps {
  onSelectRoute: (route: RouteItem) => void;
  onNavigatePricing: () => void;
}

export function RoutesPage({ onSelectRoute, onNavigatePricing }: RoutesPageProps) {
  const [category, setCategory] = useState<RouteCategory>('all');
  const [expandedId, setExpandedId] = useState<string>('panchteerth-circuit');

  const visible =
    category === 'all' ? ROUTES : ROUTES.filter((r) => r.category === category);

  const mapCategoryCount = (cat: RouteCategory) =>
    cat === 'all' ? ROUTES.length : ROUTES.filter((r) => r.category === cat).length;

  return (
    <div className="page-enter">
      {/* Header Banner */}
      <section className="relative bg-[#14181F] text-white overflow-hidden">
        <ResilientImage
          src={IMAGES.outstationRoad}
          alt="Scenic Jharkhand plateau highway for outstation and pilgrim routes"
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#14181F]/95 via-[#14181F]/65 to-[#14181F]/50"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-20">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium text-[#D6D8D2]">Routes &amp; Packages</p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight [text-wrap:balance]">
              Local Madhuban, multi-tirth circuits, and outstation routes.
            </h1>
            <p className="text-[15px] text-[#D6D8D2] leading-relaxed">
              Every route can be customized with additional darshan stops, meal halts, or
              one-way vs. round-trip scheduling. Distances shown are approximate.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="border-b border-[#E2E2DA] bg-[#FCFCFB]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter routes by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F4F4F0] rounded-sm"
          >
            {(
              [
                { id: 'all', label: 'All Routes' },
                { id: 'local', label: 'Local Madhuban' },
                { id: 'circuit', label: 'Multi-Tirth Circuits' },
                { id: 'outstation', label: 'Outstation' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer tabular-nums ${
                  category === tab.id
                    ? 'bg-white text-[#14181F] shadow-sm'
                    : 'text-[#525860] hover:text-[#14181F]'
                }`}
              >
                {tab.label} ({mapCategoryCount(tab.id)})
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onNavigatePricing}
            className="text-xs font-semibold text-[#1B4332] hover:text-[#143326] underline underline-offset-4 cursor-pointer self-start sm:self-auto whitespace-nowrap"
          >
            Open indicative fare estimator
          </button>
        </div>
      </section>

      {/* Route Directory */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-12 md:py-16">
        <div className="divide-y divide-[#E2E2DA] border-y border-[#E2E2DA]">
          {visible.map((route) => {
            const expanded = expandedId === route.id;
            return (
              <article key={route.id} className="py-6 sm:py-7">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1.5 max-w-2xl">
                    <p className="text-xs text-[#525860] flex flex-wrap items-center gap-x-2 gap-y-0.5 tabular-nums">
                      <span className="font-semibold text-[#1B4332]">
                        {route.categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{route.distanceLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{route.duration}</span>
                      <span aria-hidden="true">·</span>
                      <span>{route.recommendedVehicle}</span>
                    </p>
                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#14181F] tracking-tight">
                      {route.title}
                    </h2>
                    <p className="text-sm text-[#525860] leading-relaxed">
                      {route.overview}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId(expanded ? '' : route.id)
                      }
                      aria-expanded={expanded}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#14181F] border border-[#D4D4CB] hover:bg-[#F4F4F0] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>{expanded ? 'Hide stops' : 'View stops'}</span>
                      {expanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectRoute(route)}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#1B4332] hover:bg-[#143326] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Request Quote</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {expanded && (
                  <div className="mt-5 pt-5 border-t border-[#ECECE5] grid grid-cols-1 md:grid-cols-12 gap-6 bg-[#F9F9F6] p-5 rounded-sm">
                    <div className="md:col-span-7 space-y-2.5">
                      <p className="text-xs font-semibold text-[#14181F]">
                        Typical route flow &amp; stops
                      </p>
                      <ol className="space-y-1.5 text-sm text-[#323840]">
                        {route.stops.map((stop, idx) => (
                          <li key={stop} className="flex items-start gap-2.5">
                            <span className="font-mono text-xs text-[#1B4332] pt-0.5 tabular-nums">
                              {idx + 1}.
                            </span>
                            <span>{stop}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                    <div className="md:col-span-5 space-y-2.5 text-xs text-[#525860]">
                      <p className="font-semibold text-[#14181F] flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#1B4332]" />
                        Indicative billing note
                      </p>
                      <p className="text-sm text-[#323840]">{route.startingHint}</p>
                      <p className="leading-relaxed">{route.note}</p>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <p className="text-xs text-[#525860] mt-6 leading-relaxed">
          Need a custom route (such as Ranchi → Madhuban → Gaya → Varanasi or Kolkata →
          Shikharji)? Submit your stop list via the Contact &amp; Inquiry page for a
          tailored written quotation.
        </p>
      </section>
    </div>
  );
}

export function routeToTripType(cat: RouteItem['category']): TripDraft['tripType'] {
  if (cat === 'local') return 'local';
  if (cat === 'circuit') return 'circuit';
  return 'outstation';
}
