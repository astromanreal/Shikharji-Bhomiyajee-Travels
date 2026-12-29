import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { MobileActionBar } from './components/MobileActionBar';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import {
  DEFAULT_POLICY_RULES,
  DEFAULT_PRICING_NOTES,
  DEFAULT_TRIP_DRAFT,
} from './data/siteData';
import { ContactPage } from './pages/ContactPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { FleetPage } from './pages/FleetPage';
import { HomePage } from './pages/HomePage';
import { PoliciesPage } from './pages/PoliciesPage';
import { PricingPage } from './pages/PricingPage';
import { RoutesPage, routeToTripType } from './pages/RoutesPage';
import type {
  InquiryRecord,
  PageId,
  PolicyRule,
  PricingNotes,
  RouteItem,
  TripDraft,
} from './types';

const VALID_PAGES: PageId[] = [
  'home',
  'fleet',
  'routes',
  'pricing',
  'facilities',
  'policies',
  'contact',
];

const STORAGE_KEYS = {
  pricing: 'sbt_pricing_notes_v1',
  policies: 'sbt_policy_rules_v1',
  inquiries: 'sbt_demo_inquiries_v1',
};

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '').trim() as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getPageFromHash);
  const [tripDraft, setTripDraft] = useState<TripDraft>(DEFAULT_TRIP_DRAFT);
  const [pricingNotes, setPricingNotes] = useState<PricingNotes>(() =>
    loadJson(STORAGE_KEYS.pricing, DEFAULT_PRICING_NOTES)
  );
  const [policyRules, setPolicyRules] = useState<PolicyRule[]>(() =>
    loadJson(STORAGE_KEYS.policies, DEFAULT_POLICY_RULES)
  );
  const [inquiries, setInquiries] = useState<InquiryRecord[]>(() =>
    loadJson(STORAGE_KEYS.inquiries, [])
  );
  const [quotaBannerVisible, setQuotaBannerVisible] = useState(false);

  useEffect(() => {
    const handleHashChange = () => setCurrentPage(getPageFromHash());
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const handleQuota = () => setQuotaBannerVisible(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  const navigate = (page: PageId) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = `#${page}`;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateTripDraft = (patch: Partial<TripDraft>) => {
    setTripDraft((prev) => ({ ...prev, ...patch }));
  };

  const handleSavePricingNotes = (next: PricingNotes) => {
    setPricingNotes(next);
    try {
      window.localStorage.setItem(STORAGE_KEYS.pricing, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  };

  const handleSavePolicyRules = (next: PolicyRule[]) => {
    setPolicyRules(next);
    try {
      window.localStorage.setItem(STORAGE_KEYS.policies, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  };

  const handleSaveInquiry = (record: InquiryRecord) => {
    const next = [record, ...inquiries].slice(0, 20);
    setInquiries(next);
    try {
      window.localStorage.setItem(STORAGE_KEYS.inquiries, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  };

  const handleClearInquiries = () => {
    setInquiries([]);
    try {
      window.localStorage.removeItem(STORAGE_KEYS.inquiries);
    } catch {
      // Ignore storage errors
    }
  };

  const handleSelectVehicle = (vehicleName: string) => {
    updateTripDraft({ vehicleClass: vehicleName });
    navigate('contact');
  };

  const handleSelectRoute = (route: RouteItem) => {
    updateTripDraft({
      tripType: routeToTripType(route.category),
      pickupLocation:
        route.category === 'local' && route.stops[0]
          ? route.stops[0]
          : 'Madhuban, Shri Sammed Shikharji',
      dropLocation: route.title,
    });
    navigate('contact');
  };

  const handleSelectServiceForInquiry = (
    tripType: TripDraft['tripType'],
    dropLocation?: string
  ) => {
    updateTripDraft({
      tripType,
      ...(dropLocation ? { dropLocation } : {}),
    });
    navigate('contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FCFCFB] text-[#14181F]">
      {quotaBannerVisible && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 flex items-center justify-center gap-3">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
          <button
            type="button"
            aria-label="Dismiss map notice"
            onClick={() => setQuotaBannerVisible(false)}
            className="p-1 text-amber-900 hover:bg-amber-100 rounded-sm cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <SiteHeader currentPage={currentPage} onNavigate={navigate} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            tripDraft={tripDraft}
            onTripDraftChange={updateTripDraft}
            onNavigate={navigate}
            onSelectServiceForInquiry={handleSelectServiceForInquiry}
          />
        )}
        {currentPage === 'fleet' && (
          <FleetPage
            pricingNotes={pricingNotes}
            onSelectVehicle={handleSelectVehicle}
          />
        )}
        {currentPage === 'routes' && (
          <RoutesPage
            onSelectRoute={handleSelectRoute}
            onNavigatePricing={() => navigate('pricing')}
          />
        )}
        {currentPage === 'pricing' && (
          <PricingPage
            notes={pricingNotes}
            onSaveNotes={handleSavePricingNotes}
            onRequestQuote={() => navigate('contact')}
          />
        )}
        {currentPage === 'facilities' && (
          <FacilitiesPage onNavigate={navigate} />
        )}
        {currentPage === 'policies' && (
          <PoliciesPage
            rules={policyRules}
            onSaveRules={handleSavePolicyRules}
            onNavigateContact={() => navigate('contact')}
          />
        )}
        {currentPage === 'contact' && (
          <ContactPage
            tripDraft={tripDraft}
            onTripDraftChange={updateTripDraft}
            inquiries={inquiries}
            onSaveInquiry={handleSaveInquiry}
            onClearInquiries={handleClearInquiries}
          />
        )}
      </main>

      <SiteFooter onNavigate={navigate} />
      <MobileActionBar tripDraft={tripDraft} />
    </div>
  );
}
