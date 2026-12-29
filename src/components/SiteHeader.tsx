import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS, NAV_ITEMS } from '../data/siteData';
import type { PageId } from '../types';

interface SiteHeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export function SiteHeader({ currentPage, onNavigate }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FCFCFB]/95 backdrop-blur-sm border-b border-[#E2E2DA]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-18 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('home');
          }}
          className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#14181F] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332] rounded-sm"
        >
          {BUSINESS.name}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-[14px] font-medium text-[#525860]"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(item.id);
                }}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332] rounded-sm ${
                  active
                    ? 'text-[#14181F] font-semibold'
                    : 'text-[#525860] hover:text-[#14181F]'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#1B4332] transition-opacity duration-200 ${
                    active ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('contact')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-[13px] font-semibold text-white bg-[#1B4332] hover:bg-[#143326] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1B4332]"
          >
            Contact &amp; Inquiry
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#14181F] hover:bg-[#F4F4F0] rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#E2E2DA] bg-[#FCFCFB] px-5 py-4 space-y-1"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(item.id);
                }}
                className={`block px-3 py-2.5 text-[15px] rounded-sm transition-colors ${
                  active
                    ? 'bg-[#EEF3F0] text-[#1B4332] font-semibold'
                    : 'text-[#14181F] hover:bg-[#F4F4F0]'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                {item.fullTitle}
              </a>
            );
          })}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleSelect('contact');
            }}
            className={`block px-3 py-2.5 text-[15px] rounded-sm transition-colors font-semibold ${
              currentPage === 'contact'
                ? 'bg-[#143326] text-white'
                : 'bg-[#1B4332] text-white hover:bg-[#143326]'
            }`}
          >
            Contact &amp; Inquiry
          </a>
        </nav>
      )}
    </header>
  );
}
