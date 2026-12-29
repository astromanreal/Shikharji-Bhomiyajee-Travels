import { BUSINESS, NAV_ITEMS, buildWhatsAppLink } from '../data/siteData';
import type { PageId } from '../types';

interface SiteFooterProps {
  onNavigate: (page: PageId) => void;
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  const quickWa = buildWhatsAppLink(
    'Namaste Shikharji Bhomiyajee Travels, I would like to check cab availability and fares.'
  );

  return (
    <footer className="bg-[#14181F] text-[#E6E6DF] pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          <div className="md:col-span-5 space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              {BUSINESS.name}
            </h2>
            <p className="text-sm text-[#B8BDC4] leading-relaxed max-w-sm">
              Dedicated 24/7 cab, local transfer, multi-tirth circuit, and outstation
              travel service for pilgrims visiting Shri Sammed Shikharji and across
              Jharkhand and Bihar.
            </p>
            <p className="text-xs text-[#A3AAB2] tabular-nums">
              {BUSINESS.rating}/5 rating from {BUSINESS.reviewCount} reviews
              <span className="mx-2" aria-hidden="true">·</span>
              Open 24 hours
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#A3AAB2]">
              Pages
            </h3>
            <ul className="space-y-2 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-[#E6E6DF] hover:text-white transition-colors"
                  >
                    {item.fullTitle}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="text-[#E6E6DF] hover:text-white transition-colors"
                >
                  Contact &amp; Inquiry
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#A3AAB2]">
              Direct Contact
            </h3>
            <div className="text-sm space-y-2 text-[#E6E6DF]">
              <p>
                {BUSINESS.addressLine1}
                <br />
                {BUSINESS.addressLine2}
              </p>
              <p className="tabular-nums pt-1">
                <a
                  href={BUSINESS.phoneHref}
                  className="hover:text-white underline underline-offset-4 decoration-white/30"
                >
                  {BUSINESS.phoneDisplay} ({BUSINESS.phoneInternational})
                </a>
              </p>
              <p>
                <a
                  href={quickWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline underline-offset-4 decoration-white/30"
                >
                  Message on WhatsApp
                </a>
              </p>
              <p className="text-xs text-[#A3AAB2] pt-2 leading-relaxed">
                Email &amp; social profiles (Instagram, Facebook, YouTube) are marked as
                placeholders on the Contact page pending client verification.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#A3AAB2]">
          <p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
          <p>
            Client-ready demo preview · Fares and policies subject to final confirmation.
          </p>
        </div>
      </div>
    </footer>
  );
}
