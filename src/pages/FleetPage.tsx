import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { FLEET_VEHICLES } from '../data/siteData';
import type { PricingNotes, VehicleCategory } from '../types';

interface FleetPageProps {
  pricingNotes: PricingNotes;
  onSelectVehicle: (vehicleName: string) => void;
}

export function FleetPage({ pricingNotes, onSelectVehicle }: FleetPageProps) {
  const [filter, setFilter] = useState<VehicleCategory>('all');

  const getDynamicRate = (category: 'sedan' | 'mpv' | 'group', id: string) => {
    if (id === 'shuttle') return Math.max(10, pricingNotes.sedanPerKm - 1);
    if (category === 'sedan') return pricingNotes.sedanPerKm;
    if (category === 'mpv') return pricingNotes.mpvPerKm;
    return pricingNotes.groupPerKm;
  };

  const visible =
    filter === 'all'
      ? FLEET_VEHICLES
      : FLEET_VEHICLES.filter((v) => v.category === filter);

  return (
    <div className="page-enter">
      {/* Page Header */}
      <section className="border-b border-[#E2E2DA] bg-[#F4F4F0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium text-[#525860]">Fleet &amp; Services</p>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#14181F] tracking-tight [text-wrap:balance]">
                Clean, inspected vehicles for every group size.
              </h1>
              <p className="text-[15px] text-[#525860] leading-relaxed">
                From solo station drops at Parasnath Junction to 17-seater sangh yatras
                across Bihar and Jharkhand, every vehicle is serviced regularly and driven
                by experienced local chauffeurs.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter fleet by vehicle type"
              className="inline-flex items-center p-1 bg-white border border-[#E2E2DA] rounded-sm self-start md:self-auto"
            >
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'sedan', label: 'Sedan' },
                  { id: 'mpv', label: 'MPV & SUV' },
                  { id: 'group', label: 'Group Coach' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    filter === tab.id
                      ? 'bg-[#1B4332] text-white'
                      : 'text-[#525860] hover:text-[#14181F]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Fleet Grid */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-16">
        <div className="space-y-12">
          {visible.map((vehicle) => {
            const perKm = getDynamicRate(vehicle.category, vehicle.id);
            return (
              <article
                key={vehicle.id}
                className="grid grid-cols-1 lg:grid-cols-12 border border-[#E2E2DA] bg-white rounded-sm overflow-hidden items-stretch"
              >
                <div className="lg:col-span-5 bg-[#F4F4F0] min-h-[260px]">
                  <ResilientImage
                    src={vehicle.imageUrl}
                    alt={vehicle.imageAlt}
                    className="w-full h-full object-cover"
                    fallbackTitle={vehicle.name}
                    fallbackSubtitle={`${vehicle.seating} · ${vehicle.acType}`}
                  />
                </div>

                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#525860]">
                      <span className="font-semibold text-[#1B4332]">
                        {vehicle.categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{vehicle.seating}</span>
                      <span aria-hidden="true">·</span>
                      <span>{vehicle.acType}</span>
                    </div>

                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#14181F] tracking-tight">
                      {vehicle.name}
                    </h2>

                    <p className="text-sm text-[#525860] leading-relaxed">
                      {vehicle.summary}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 pt-2 text-sm text-[#14181F]">
                      {vehicle.features.map((feat) => (
                        <div key={feat} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#1B4332] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 border-t border-[#E2E2DA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="text-xs text-[#525860] space-y-0.5 tabular-nums">
                      <p>
                        Indicative outstation:{' '}
                        <span className="font-semibold text-[#14181F]">
                          ₹{perKm}/km
                        </span>{' '}
                        <span className="text-[#6B7280]">(subject to confirmation)</span>
                      </p>
                      <p>Luggage: {vehicle.luggage}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectVehicle(vehicle.name)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#143326] rounded-sm transition-colors whitespace-nowrap cursor-pointer shrink-0"
                    >
                      <span>Inquire for this Vehicle</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Core Service Capabilities */}
      <section className="border-t border-[#E2E2DA] bg-[#F4F4F0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-16">
          <h2 className="font-serif text-3xl font-semibold text-[#14181F] pb-8 border-b border-[#DDDDD4]">
            Included Service Standards
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-8">
            <div className="space-y-2">
              <p className="text-xs font-mono text-[#525860]">01</p>
              <h3 className="font-serif text-xl font-semibold text-[#14181F]">
                Station &amp; Flight Monitoring
              </h3>
              <p className="text-sm text-[#525860] leading-relaxed">
                Share train or flight details once confirmed and our dispatch desk aligns
                driver arrival timing smoothly for delays at Parasnath, Giridih, Ranchi, or
                Patna.
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-mono text-[#525860]">02</p>
              <h3 className="font-serif text-xl font-semibold text-[#14181F]">
                Senior-Friendly Pacing
              </h3>
              <p className="text-sm text-[#525860] leading-relaxed">
                Smooth driving, courteous loading of luggage, and level drop-off points
                chosen whenever feasible for elderly pilgrims and wheelchair users.
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-mono text-[#525860]">03</p>
              <h3 className="font-serif text-xl font-semibold text-[#14181F]">
                Multi-Day Standby Support
              </h3>
              <p className="text-sm text-[#525860] leading-relaxed">
                Same driver and vehicle stay dedicated to your group across Panchteerth,
                Gaya, or Deoghar circuits for consistent comfort and zero handoff hassle.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
