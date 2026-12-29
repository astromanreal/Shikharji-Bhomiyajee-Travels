import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS, buildInquiryWhatsAppMessage, buildWhatsAppLink } from '../data/siteData';
import type { TripDraft } from '../types';

interface MobileActionBarProps {
  tripDraft: TripDraft;
}

export function MobileActionBar({ tripDraft }: MobileActionBarProps) {
  const waHref = buildWhatsAppLink(buildInquiryWhatsAppMessage(tripDraft));

  return (
    <div
      aria-label="Quick call and WhatsApp actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-[#FCFCFB] border-t border-[#E2E2DA] grid grid-cols-2"
    >
      <a
        href={BUSINESS.phoneHref}
        className="flex items-center justify-center gap-2 text-sm font-semibold text-[#14181F] hover:bg-[#F4F4F0] active:bg-[#E9E9E2] transition-colors border-r border-[#E2E2DA] tabular-nums"
      >
        <Phone className="w-4 h-4 text-[#1B4332]" strokeWidth={2} />
        <span>Call {BUSINESS.phoneDisplay}</span>
      </a>
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#143326] active:bg-[#0F261C] transition-colors"
      >
        <MessageCircle className="w-4 h-4" strokeWidth={2} />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
