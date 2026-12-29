import { useState } from 'react';
import { ArrowRight, Check, Phone, Star } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { TripDateTimeSelector } from '../components/TripDateTimeSelector';
import {
  BUSINESS,
  FACILITIES,
  IMAGES,
  REVIEW_HIGHLIGHTS,
} from '../data/siteData';
import type { PageId, TripDraft } from '../types';

interface HomePageProps {
  tripDraft: TripDraft;
  onTripDraftChange: (patch: Partial<TripDraft>) => void;
  onNavigate: (page: PageId) => void;
  onSelectServiceForInquiry: (tripType: TripDraft['tripType'], dropLocation?: string) => void;
}

const SERVICE_SHOWCASE: Array<{
  id: TripDraft['tripType'];
  number: string;
  title: string;
  subtitle: string;
  description: string;
  points: string[];
  image: string;
  imageAlt: string;
  sampleDrop: string;
}> = [
  {
    id: 'local',
    number: '01',
    title: 'Local Madhuban Transfers',
    subtitle: 'Parasnath (Isri) · Giridih · Taleti base',
    description:
      'Timely station pickups and pre-dawn Taleti drops tailored to train arrivals, dharamshala gates, and family darshan schedules across Madhuban.',
    points: [
      '24-hour dispatch for early-morning and late-night trains',
      'Direct dharamshala pickup without shared-auto delays',
      'Optional wait-and-return standby after darshan',
    ],
    image: IMAGES.fleetSedan,
    imageAlt: 'White executive sedan ready for local Madhuban transfers',
    sampleDrop: 'Madhuban, Shri Sammed Shikharji',
  },
  {
    id: 'circuit',
    number: '02',
    title: 'Multi-Tirth Circuits',
    subtitle: 'Panchteerth · Gaya · Bodh Gaya · Deoghar',
    description:
      'Unhurried pilgrimage itineraries spanning sacred Jain and regional shrines across Jharkhand and Bihar with thoughtful pacing for senior citizens.',
    points: [
      'Custom route sequencing for Pawapuri, Rajgir, Kundalpur & Lachhuar',
      'Clean family meal halts and rest breaks planned in advance',
      'Single dedicated vehicle and courteous driver throughout',
    ],
    image: IMAGES.fleetMpv,
    imageAlt: 'White 7-seater executive MPV suitable for family multi-tirth circuits',
    sampleDrop: 'Panchteerth Circuit (Pawapuri · Rajgir · Kundalpur)',
  },
  {
    id: 'outstation',
    number: '03',
    title: 'Outstation & Hub Connections',
    subtitle: 'Ranchi · Patna Junction · Gaya · Dhanbad · Kolkata',
    description:
      'Comfortable door-to-door highway journeys linking Madhuban directly with major airports and railway junctions with clear per-kilometre terms.',
    points: [
      'Buffer-planned airport drops to Ranchi (IXR) and Patna (PAT)',
      'Executive Sedans, Innova/Ertiga MPVs, and 12–17 seater Travellers',
      'Transparent toll, parking, and driver allowance receipts',
    ],
    image: IMAGES.outstationRoad,
    imageAlt: 'Scenic plateau highway curving through lush green hills of Jharkhand',
    sampleDrop: 'Ranchi Airport / Railway Station',
  },
];

export function HomePage({
  tripDraft,
  onTripDraftChange,
  onNavigate,
  onSelectServiceForInquiry,
}: HomePageProps) {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const activeService = SERVICE_SHOWCASE[activeServiceIdx];

  return (
    <div className="page-enter">
      {/* Hero Section */}
      <section className="relative min-h-[540px] lg:min-h-[600px] flex items-end overflow-hidden bg-[#14181F]">
        <ResilientImage
          src={IMAGES.heroParasnath}
          alt="Parasnath Hill Shri Sammed Shikharji at golden dawn with winding approach road"
          className="absolute inset-0 w-full h-full object-cover object-center"
          fallbackTitle={BUSINESS.name}
          fallbackSubtitle="Shri Sammed Shikharji · Madhuban, Giridih"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0D1116]/90 via-[#0D1116]/45 to-[#0D1116]/15"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pt-24 pb-12 sm:pb-16">
          <div className="max-w-2xl space-y-5">
            <p className="text-xs sm:text-sm font-medium text-[#E6E6DF] tracking-wide tabular-nums flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className="inline-flex items-center gap-1 text-white font-semibold">
                <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                {BUSINESS.rating} / 5 ({BUSINESS.reviewCount} reviews)
              </span>
              <span aria-hidden="true">·</span>
              <span>Open 24 hours</span>
              <span aria-hidden="true">·</span>
              <span>Madhuban, Giridih 825329</span>
            </p>

            <h1 className="font-serif text-[clamp(2.35rem,4.5vw,3.85rem)] font-semibold text-white leading-[1.08] tracking-tight [text-wrap:balance]">
              Calm, dependable travel for every Shikharji yatra.
            </h1>

            <p className="text-[15px] sm:text-base text-[#E6E6DF] leading-relaxed max-w-xl">
              24/7 cabs from Madhuban for Parasnath Station transfers, multi-tirth circuits
              including Panchteerth and Gaya, and direct outstation drops to Ranchi and
              Patna Junction.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#14181F] bg-white hover:bg-[#F4F4F0] rounded-sm transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Plan Your Journey</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#E6E6DF] underline underline-offset-4 decoration-white/40 whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4" />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Pickup & Drop-Off Selector Strip */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 -mt-6 relative z-20">
        <TripDateTimeSelector
          draft={tripDraft}
          onChange={onTripDraftChange}
          onContinue={() => onNavigate('contact')}
        />
      </section>

      {/* Interactive Service Showcase */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E2E2DA]">
          <div className="max-w-xl space-y-2">
            <p className="text-xs font-medium text-[#525860]">Services</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#14181F] tracking-tight [text-wrap:balance]">
              Tailored journeys from local temple gates to regional airports.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('routes')}
            className="text-sm font-semibold text-[#1B4332] hover:text-[#143326] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer self-start md:self-auto"
          >
            <span>Explore all routes &amp; packages</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-10 items-stretch">
          {/* Interactive List */}
          <div className="lg:col-span-5 flex flex-col justify-between divide-y divide-[#E2E2DA]">
            {SERVICE_SHOWCASE.map((service, idx) => {
              const isActive = idx === activeServiceIdx;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveServiceIdx(idx)}
                  className={`w-full text-left py-6 transition-colors cursor-pointer group ${
                    isActive ? 'text-[#14181F]' : 'text-[#525860] hover:text-[#14181F]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3
                      className={`font-serif text-2xl font-semibold tracking-tight ${
                        isActive ? 'text-[#1B4332]' : 'text-[#14181F]'
                      }`}
                    >
                      {service.number}. {service.title}
                    </h3>
                    <span className="text-xs font-medium shrink-0">
                      {isActive ? 'Viewing' : 'Select'}
                    </span>
                  </div>
                  <p className="text-xs text-[#525860] mt-1">{service.subtitle}</p>
                  {isActive && (
                    <p className="text-sm text-[#323840] leading-relaxed mt-3">
                      {service.description}
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Service Media & Detail */}
          <div className="lg:col-span-7 flex flex-col bg-[#F4F4F0] border border-[#E2E2DA] rounded-sm overflow-hidden">
            <div className="aspect-[16/10] w-full bg-[#EAEAE3] overflow-hidden">
              <ResilientImage
                key={activeService.id}
                src={activeService.image}
                alt={activeService.imageAlt}
                className="w-full h-full object-cover"
                fallbackTitle={activeService.title}
                fallbackSubtitle={activeService.subtitle}
              />
            </div>
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
              <ul className="space-y-2.5 text-sm text-[#14181F]">
                {activeService.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#1B4332] shrink-0 mt-0.5" strokeWidth={2.2} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#DFDFD6]">
                <span className="text-xs text-[#525860]">
                  Fares shared transparently prior to dispatch
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onSelectServiceForInquiry(activeService.id, activeService.sampleDrop)
                  }
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#143326] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Inquire for {activeService.title.split(' ')[0]}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Proof & Reviews Adjacent to Services */}
      <section className="bg-[#F4F4F0] border-y border-[#E2E2DA]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#DDDDD4]">
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#525860]">Traveler trust</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#14181F] tracking-tight tabular-nums">
                Rated {BUSINESS.rating} out of 5 from {BUSINESS.reviewCount} reviews
              </h2>
            </div>
            <p className="text-xs text-[#525860] max-w-sm leading-relaxed">
              Summary excerpts below illustrate common pilgrim feedback themes for this
              demo preview. Replace with verified direct review links on launch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10">
            {REVIEW_HIGHLIGHTS.map((item) => (
              <blockquote key={item.trip} className="space-y-4">
                <p className="text-[15px] text-[#14181F] leading-relaxed">
                  “{item.quote}”
                </p>
                <footer className="text-xs text-[#525860] pt-2 border-t border-[#DDDDD4]">
                  <span className="font-semibold text-[#14181F]">{item.author}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{item.trip}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities & Accessibility Preview */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E2E2DA]">
          <div className="max-w-xl space-y-2">
            <p className="text-xs font-medium text-[#525860]">Facilities &amp; access</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#14181F] tracking-tight [text-wrap:balance]">
              Thoughtful amenities for comfortable, accessible yatras.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('facilities')}
            className="text-sm font-semibold text-[#1B4332] hover:text-[#143326] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer self-start md:self-auto"
          >
            <span>View all facilities</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 pt-10">
          {FACILITIES.map((item, idx) => (
            <div key={item.id} className="space-y-2">
              <p className="text-xs font-mono text-[#525860] tabular-nums">
                0{idx + 1} · {item.availability}
              </p>
              <h3 className="font-serif text-xl font-semibold text-[#14181F]">
                {item.title}
              </h3>
              <p className="text-sm text-[#525860] leading-relaxed">{item.summary}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final Quiet CTA Band */}
      <section className="border-t border-[#E2E2DA] bg-[#FCFCFB]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#14181F] tracking-tight">
              Need an early-morning pickup or multi-day yatra plan?
            </h2>
            <p className="text-sm text-[#525860]">
              Speak directly with our Madhuban desk anytime on{' '}
              <span className="font-semibold text-[#14181F] tabular-nums">
                {BUSINESS.phoneDisplay}
              </span>{' '}
              or send your itinerary details online.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('pricing')}
              className="px-5 py-2.5 text-sm font-medium text-[#14181F] border border-[#D4D4CB] hover:bg-[#F4F4F0] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              View Indicative Pricing
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#143326] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              Request Cab Quote
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
