import { ArrowRight, Calendar, Clock, MessageCircle, Users } from 'lucide-react';
import { buildInquiryWhatsAppMessage, buildWhatsAppLink } from '../data/siteData';
import type { TripDraft } from '../types';

interface TripDateTimeSelectorProps {
  draft: TripDraft;
  onChange: (patch: Partial<TripDraft>) => void;
  onContinue?: () => void;
  compact?: boolean;
  showActions?: boolean;
}

const ROUTE_PRESETS: Record<TripDraft['tripType'], Array<{ pickup: string; drop: string; label: string }>> = {
  local: [
    { pickup: 'Parasnath Railway Station (Isri)', drop: 'Madhuban, Shri Sammed Shikharji', label: 'Parasnath Stn → Madhuban' },
    { pickup: 'Giridih Railway Station', drop: 'Madhuban, Shri Sammed Shikharji', label: 'Giridih Stn → Madhuban' },
    { pickup: 'Madhuban Dharamshala', drop: 'Taleti Base & Local Temples', label: 'Local Taleti / Darshan' },
  ],
  circuit: [
    { pickup: 'Madhuban, Shri Sammed Shikharji', drop: 'Panchteerth Circuit (Pawapuri · Rajgir · Kundalpur)', label: 'Panchteerth Circuit' },
    { pickup: 'Madhuban, Shri Sammed Shikharji', drop: 'Gaya & Bodh Gaya Yatra', label: 'Gaya & Bodh Gaya' },
    { pickup: 'Madhuban, Shri Sammed Shikharji', drop: 'Deoghar & Basukinath Dham', label: 'Deoghar Circuit' },
  ],
  outstation: [
    { pickup: 'Madhuban, Shri Sammed Shikharji', drop: 'Ranchi Airport / Station', label: 'Ranchi Airport / Stn' },
    { pickup: 'Madhuban, Shri Sammed Shikharji', drop: 'Patna Junction / Airport', label: 'Patna Junction' },
    { pickup: 'Madhuban, Shri Sammed Shikharji', drop: 'Gaya Junction / Airport', label: 'Gaya Junction' },
    { pickup: 'Madhuban, Shri Sammed Shikharji', drop: 'Dhanbad Junction', label: 'Dhanbad Junction' },
  ],
};

function recommendVehicle(passengers: number): string {
  if (passengers <= 4) return 'Executive Sedan (Dzire / Etios class)';
  if (passengers <= 7) return 'MPV / SUV (Innova / Ertiga class)';
  return 'Executive Tempo Traveller (12–17 Seater)';
}

export function TripDateTimeSelector({
  draft,
  onChange,
  onContinue,
  compact = false,
  showActions = true,
}: TripDateTimeSelectorProps) {
  const isInvalidRange =
    Boolean(draft.pickupDate && draft.dropoffDate) &&
    `${draft.dropoffDate}T${draft.dropoffTime || '00:00'}` <
      `${draft.pickupDate}T${draft.pickupTime || '00:00'}`;

  const handleTypeChange = (tripType: TripDraft['tripType']) => {
    const first = ROUTE_PRESETS[tripType][0];
    onChange({
      tripType,
      pickupLocation: first.pickup,
      dropLocation: first.drop,
    });
  };

  const handlePassengersChange = (value: number) => {
    const safe = Math.max(1, Math.min(24, value));
    onChange({
      passengers: safe,
      vehicleClass: recommendVehicle(safe),
    });
  };

  const handlePickupDateChange = (pickupDate: string) => {
    const nextPatch: Partial<TripDraft> = { pickupDate };
    if (draft.dropoffDate && draft.dropoffDate < pickupDate) {
      nextPatch.dropoffDate = pickupDate;
    }
    onChange(nextPatch);
  };

  const waHref = buildWhatsAppLink(buildInquiryWhatsAppMessage(draft));

  return (
    <div className="bg-white border border-[#E2E2DA] rounded-sm p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E2E2DA]">
        <div>
          <p className="text-xs font-medium text-[#525860]">Trip schedule selector</p>
          <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#14181F] mt-0.5">
            Pickup &amp; Drop-Off Dates
          </h3>
        </div>

        {/* Interactive segmented control */}
        <div
          role="group"
          aria-label="Trip type"
          className="inline-flex items-center p-1 bg-[#F4F4F0] rounded-sm self-start sm:self-auto"
        >
          {(
            [
              { id: 'local', label: 'Local' },
              { id: 'circuit', label: 'Multi-Tirth' },
              { id: 'outstation', label: 'Outstation' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTypeChange(tab.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                draft.tripType === tab.id
                  ? 'bg-white text-[#14181F] shadow-sm'
                  : 'text-[#525860] hover:text-[#14181F]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Quick route presets */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3.5 text-xs text-[#525860]">
        <span>Quick routes:</span>
        {ROUTE_PRESETS[draft.tripType].map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() =>
              onChange({ pickupLocation: preset.pickup, dropLocation: preset.drop })
            }
            className="text-[#1B4332] hover:text-[#143326] font-medium underline underline-offset-4 decoration-[#1B4332]/30 hover:decoration-[#1B4332] cursor-pointer whitespace-nowrap"
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-4'} gap-4`}>
        <label className="block space-y-1.5">
          <span className="text-xs font-medium text-[#525860] flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#1B4332]" />
            Pickup date
          </span>
          <input
            type="date"
            value={draft.pickupDate}
            onChange={(e) => handlePickupDateChange(e.target.value)}
            className="w-full h-11 px-3 text-sm bg-[#FCFCFB] border border-[#D4D4CB] rounded-sm text-[#14181F] focus:outline-none focus:border-[#1B4332] focus:ring-1 focus:ring-[#1B4332]"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-medium text-[#525860] flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#1B4332]" />
            Pickup time (24h)
          </span>
          <input
            type="time"
            value={draft.pickupTime}
            onChange={(e) => onChange({ pickupTime: e.target.value })}
            className="w-full h-11 px-3 text-sm bg-[#FCFCFB] border border-[#D4D4CB] rounded-sm text-[#14181F] focus:outline-none focus:border-[#1B4332] focus:ring-1 focus:ring-[#1B4332]"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-medium text-[#525860] flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#1B4332]" />
            Drop-off / return date
          </span>
          <input
            type="date"
            value={draft.dropoffDate}
            min={draft.pickupDate || undefined}
            onChange={(e) => onChange({ dropoffDate: e.target.value })}
            className={`w-full h-11 px-3 text-sm bg-[#FCFCFB] border rounded-sm text-[#14181F] focus:outline-none focus:ring-1 ${
              isInvalidRange
                ? 'border-red-600 focus:border-red-600 focus:ring-red-600'
                : 'border-[#D4D4CB] focus:border-[#1B4332] focus:ring-[#1B4332]'
            }`}
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-medium text-[#525860] flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#1B4332]" />
            Drop-off time (approx.)
          </span>
          <input
            type="time"
            value={draft.dropoffTime}
            onChange={(e) => onChange({ dropoffTime: e.target.value })}
            className="w-full h-11 px-3 text-sm bg-[#FCFCFB] border border-[#D4D4CB] rounded-sm text-[#14181F] focus:outline-none focus:border-[#1B4332] focus:ring-1 focus:ring-[#1B4332]"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mt-4">
        <label className="block space-y-1.5 md:col-span-5">
          <span className="text-xs font-medium text-[#525860]">Pickup location</span>
          <input
            type="text"
            value={draft.pickupLocation}
            onChange={(e) => onChange({ pickupLocation: e.target.value })}
            placeholder="Station, airport, or dharamshala name"
            className="w-full h-11 px-3 text-sm bg-[#FCFCFB] border border-[#D4D4CB] rounded-sm text-[#14181F] focus:outline-none focus:border-[#1B4332] focus:ring-1 focus:ring-[#1B4332]"
          />
        </label>

        <label className="block space-y-1.5 md:col-span-5">
          <span className="text-xs font-medium text-[#525860]">Destination / circuit</span>
          <input
            type="text"
            value={draft.dropLocation}
            onChange={(e) => onChange({ dropLocation: e.target.value })}
            placeholder="Madhuban, Ranchi, Gaya, Panchteerth..."
            className="w-full h-11 px-3 text-sm bg-[#FCFCFB] border border-[#D4D4CB] rounded-sm text-[#14181F] focus:outline-none focus:border-[#1B4332] focus:ring-1 focus:ring-[#1B4332]"
          />
        </label>

        <label className="block space-y-1.5 md:col-span-2">
          <span className="text-xs font-medium text-[#525860] flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-[#1B4332]" />
            Passengers
          </span>
          <input
            type="number"
            min={1}
            max={24}
            value={draft.passengers}
            onChange={(e) => handlePassengersChange(Number(e.target.value) || 1)}
            className="w-full h-11 px-3 text-sm bg-[#FCFCFB] border border-[#D4D4CB] rounded-sm text-[#14181F] tabular-nums focus:outline-none focus:border-[#1B4332] focus:ring-1 focus:ring-[#1B4332]"
          />
        </label>
      </div>

      {isInvalidRange && (
        <p className="mt-3 text-xs font-medium text-red-700">
          Drop-off date and time must be on or after the selected pickup date and time.
        </p>
      )}

      {showActions && (
        <div className="mt-5 pt-4 border-t border-[#E2E2DA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-xs text-[#525860] leading-relaxed">
            Suggested vehicle:{' '}
            <span className="font-semibold text-[#14181F]">{draft.vehicleClass}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            Final fare confirmed before dispatch
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#14181F] border border-[#D4D4CB] hover:bg-[#F4F4F0] rounded-sm transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#1B4332]" />
              <span>Send via WhatsApp</span>
            </a>
            {onContinue && (
              <button
                type="button"
                disabled={isInvalidRange}
                onClick={onContinue}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#143326] disabled:opacity-50 disabled:cursor-not-allowed rounded-sm transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Proceed to Inquiry</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
