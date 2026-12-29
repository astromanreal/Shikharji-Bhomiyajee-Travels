import { ArrowRight, Check } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { BUSINESS, FACILITIES, IMAGES } from '../data/siteData';
import type { PageId } from '../types';

interface FacilitiesPageProps {
  onNavigate: (page: PageId) => void;
}

const SENIOR_TIPS = [
  'Share mobility-aid or wheelchair requirements during inquiry so we assign an MPV or level-boarding bay with extra time.',
  'For pre-dawn Shri Sammed Shikharji Vandana departures (3:00 AM–5:00 AM), confirm your pickup slot the previous evening over phone or WhatsApp.',
  'Multi-tirth circuits can be paced with shorter driving legs, clean restroom stops, and shaded meal breaks tailored for elders and children.',
  'Keep one valid government photo ID handy for smooth interstate travel between Jharkhand, Bihar, and West Bengal.',
];

export function FacilitiesPage({ onNavigate }: FacilitiesPageProps) {
  return (
    <div className="page-enter">
      {/* Header */}
      <section className="border-b border-[#E2E2DA] bg-[#F4F4F0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-medium text-[#525860]">
              Accessibility &amp; Facilities
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#14181F] tracking-tight [text-wrap:balance]">
              Inclusive, 24-hour hospitality designed for every pilgrim.
            </h1>
            <p className="text-[15px] text-[#525860] leading-relaxed max-w-2xl">
              From wheelchair-accessible entrance and level parking at our Madhuban desk
              to gender-neutral restroom access and round-the-clock trip support, every
              detail aims to keep travel unhurried and respectful.
            </p>
          </div>
          <div className="lg:col-span-5 aspect-[16/10] bg-[#EAEAE3] border border-[#E2E2DA] rounded-sm overflow-hidden">
            <ResilientImage
              src={IMAGES.fleetGroup}
              alt="Clean modern group vehicle parked inside a calm sandstone courtyard"
              className="w-full h-full object-cover"
              fallbackTitle="Madhuban Facility"
              fallbackSubtitle="Step-free access · Open 24 hours"
            />
          </div>
        </div>
      </section>

      {/* Full Amenities Specification */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-20">
        <div className="divide-y divide-[#E2E2DA] border-y border-[#E2E2DA]">
          {FACILITIES.map((facility, idx) => (
            <div
              key={facility.id}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 items-baseline"
            >
              <div className="md:col-span-4 space-y-1">
                <p className="text-xs font-mono text-[#525860] tabular-nums">
                  0{idx + 1} · {facility.availability}
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#14181F]">
                  {facility.title}
                </h2>
              </div>
              <div className="md:col-span-8 space-y-2">
                <p className="text-[15px] font-medium text-[#14181F]">
                  {facility.summary}
                </p>
                <p className="text-sm text-[#525860] leading-relaxed max-w-2xl">
                  {facility.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Accessibility & Pilgrim Guidance */}
      <section className="bg-[#F4F4F0] border-t border-[#E2E2DA]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-medium text-[#525860]">Travel preparation</p>
            <h2 className="font-serif text-3xl font-semibold text-[#14181F] [text-wrap:balance]">
              Practical planning tips for senior citizens &amp; families.
            </h2>
            <p className="text-sm text-[#525860] leading-relaxed">
              Let our team know your accessibility preferences ahead of time so arrival at
              Madhuban, Giridih 825329 is calm and straightforward.
            </p>
          </div>
          <div className="lg:col-span-7 space-y-4">
            <ul className="space-y-3.5 text-sm text-[#14181F]">
              {SENIOR_TIPS.map((tip) => (
                <li key={tip} className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#1B4332] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{tip}</span>
                </li>
              ))}
            </ul>
            <div className="pt-5 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#143326] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Request Assisted Pickup</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={BUSINESS.phoneHref}
                className="text-sm font-medium text-[#14181F] underline underline-offset-4 decoration-[#14181F]/30 hover:decoration-[#14181F] tabular-nums"
              >
                Call {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
