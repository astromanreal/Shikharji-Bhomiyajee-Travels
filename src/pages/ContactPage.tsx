import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Trash2,
} from 'lucide-react';
import { TripDateTimeSelector } from '../components/TripDateTimeSelector';
import {
  BUSINESS,
  FLEET_VEHICLES,
  buildInquiryWhatsAppMessage,
  buildWhatsAppLink,
} from '../data/siteData';
import type { InquiryRecord, TripDraft } from '../types';

interface ContactPageProps {
  tripDraft: TripDraft;
  onTripDraftChange: (patch: Partial<TripDraft>) => void;
  inquiries: InquiryRecord[];
  onSaveInquiry: (record: InquiryRecord) => void;
  onClearInquiries: () => void;
}

type MapMode = 'place' | 'directions-parasnath' | 'directions-ranchi';

export function ContactPage({
  tripDraft,
  onTripDraftChange,
  inquiries,
  onSaveInquiry,
  onClearInquiries,
}: ContactPageProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<InquiryRecord | null>(
    null
  );
  const [mapMode, setMapMode] = useState<MapMode>('place');

  const mapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as
    | string
    | undefined;

  const getMapEmbedUrl = () => {
    if (!mapsApiKey) return null;
    if (mapMode === 'directions-parasnath') {
      return `https://www.google.com/maps/embed/v1/directions?key=${encodeURIComponent(
        mapsApiKey
      )}&origin=${encodeURIComponent(
        'Parasnath Railway Station, Isri, Jharkhand'
      )}&destination=${encodeURIComponent(BUSINESS.mapsQuery)}&mode=driving`;
    }
    if (mapMode === 'directions-ranchi') {
      return `https://www.google.com/maps/embed/v1/directions?key=${encodeURIComponent(
        mapsApiKey
      )}&origin=${encodeURIComponent(
        'Birsa Munda Airport, Ranchi, Jharkhand'
      )}&destination=${encodeURIComponent(BUSINESS.mapsQuery)}&mode=driving`;
    }
    return `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(
      mapsApiKey
    )}&q=${encodeURIComponent(BUSINESS.mapsQuery)}&zoom=14`;
  };

  const mapEmbedUrl = getMapEmbedUrl();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setError('Please enter a valid 10-digit mobile or WhatsApp number.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address or leave it blank.');
      return;
    }
    if (
      tripDraft.pickupDate &&
      tripDraft.dropoffDate &&
      `${tripDraft.dropoffDate}T${tripDraft.dropoffTime || '00:00'}` <
        `${tripDraft.pickupDate}T${tripDraft.pickupTime || '00:00'}`
    ) {
      setError(
        'Drop-off date and time must be on or after the pickup date and time.'
      );
      return;
    }

    const record: InquiryRecord = {
      id: `SBT-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toLocaleString('en-IN'),
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      tripType: tripDraft.tripType,
      pickupLocation: tripDraft.pickupLocation,
      dropLocation: tripDraft.dropLocation,
      pickupDate: tripDraft.pickupDate,
      pickupTime: tripDraft.pickupTime,
      dropoffDate: tripDraft.dropoffDate,
      dropoffTime: tripDraft.dropoffTime,
      passengers: tripDraft.passengers,
      vehicleClass: tripDraft.vehicleClass,
      accessibilityNeeded: tripDraft.accessibilityNeeded,
      notes: tripDraft.specialNotes,
    };

    onSaveInquiry(record);
    setSubmittedRecord(record);
  };

  const waHrefDirect = buildWhatsAppLink(
    buildInquiryWhatsAppMessage({
      ...tripDraft,
      fullName: submittedRecord?.fullName || fullName || undefined,
      phone: submittedRecord?.phone || phone || undefined,
    })
  );

  return (
    <div className="page-enter">
      {/* Page Header */}
      <section className="border-b border-[#E2E2DA] bg-[#F4F4F0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-16 space-y-3">
          <p className="text-xs font-medium text-[#525860]">Contact &amp; Inquiry</p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#14181F] tracking-tight [text-wrap:balance]">
            Reach our 24/7 Madhuban dispatch desk.
          </h1>
          <p className="text-[15px] text-[#525860] leading-relaxed max-w-2xl">
            Call or message on WhatsApp for immediate cab availability, or submit your
            complete yatra itinerary below for a confirmed fare quote.
          </p>
        </div>
      </section>

      {/* Main Split */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Full Cab & Yatra Inquiry Form */}
        <div className="lg:col-span-7 space-y-6">
          {submittedRecord ? (
            <div className="bg-white border border-[#1B4332]/30 rounded-sm p-6 sm:p-8 space-y-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#1B4332] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-xs font-mono text-[#525860] tabular-nums">
                    Reference: {submittedRecord.id}
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#14181F]">
                    Inquiry saved — ready to confirm
                  </h2>
                  <p className="text-sm text-[#525860] leading-relaxed">
                    Thank you, {submittedRecord.fullName}. Because this is a client demo
                    preview, your inquiry has been stored locally in this browser. To
                    confirm immediately with {BUSINESS.name}, send these details on
                    WhatsApp or call {BUSINESS.phoneDisplay}.
                  </p>
                </div>
              </div>

              <div className="bg-[#F4F4F0] p-4 rounded-sm text-xs text-[#323840] space-y-1.5 tabular-nums">
                <p>
                  <span className="font-semibold">Route:</span>{' '}
                  {submittedRecord.pickupLocation} → {submittedRecord.dropLocation}
                </p>
                <p>
                  <span className="font-semibold">Dates:</span>{' '}
                  {submittedRecord.pickupDate} {submittedRecord.pickupTime} to{' '}
                  {submittedRecord.dropoffDate} {submittedRecord.dropoffTime}
                </p>
                <p>
                  <span className="font-semibold">Group &amp; Vehicle:</span>{' '}
                  {submittedRecord.passengers} passengers · {submittedRecord.vehicleClass}
                </p>
                {submittedRecord.accessibilityNeeded && (
                  <p>
                    <span className="font-semibold">Assistance:</span> Wheelchair / senior
                    boarding requested
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={waHrefDirect}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#143326] rounded-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Summary on WhatsApp</span>
                </a>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#14181F] border border-[#D4D4CB] hover:bg-[#F4F4F0] rounded-sm tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#1B4332]" />
                  <span>Call {BUSINESS.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  className="text-xs font-semibold text-[#525860] hover:text-[#14181F] underline underline-offset-4 cursor-pointer"
                >
                  Submit another inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Synced Pickup / Drop-off Selector */}
              <TripDateTimeSelector
                draft={tripDraft}
                onChange={onTripDraftChange}
                compact
                showActions={false}
              />

              {/* Traveler & Vehicle Details */}
              <div className="bg-white border border-[#E2E2DA] rounded-sm p-5 sm:p-6 space-y-5">
                <h2 className="font-serif text-2xl font-semibold text-[#14181F]">
                  Traveler &amp; Preference Details
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-[#525860]">
                      Full name <span className="text-red-700">*</span>
                    </span>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full h-11 px-3 text-sm bg-[#FCFCFB] border border-[#D4D4CB] rounded-sm text-[#14181F] focus:outline-none focus:border-[#1B4332] focus:ring-1 focus:ring-[#1B4332]"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-[#525860]">
                      Mobile / WhatsApp number <span className="text-red-700">*</span>
                    </span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full h-11 px-3 text-sm bg-[#FCFCFB] border border-[#D4D4CB] rounded-sm text-[#14181F] tabular-nums focus:outline-none focus:border-[#1B4332] focus:ring-1 focus:ring-[#1B4332]"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-[#525860]">
                      Email address (optional)
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full h-11 px-3 text-sm bg-[#FCFCFB] border border-[#D4D4CB] rounded-sm text-[#14181F] focus:outline-none focus:border-[#1B4332] focus:ring-1 focus:ring-[#1B4332]"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-[#525860]">
                      Preferred vehicle class
                    </span>
                    <select
                      value={tripDraft.vehicleClass}
                      onChange={(e) =>
                        onTripDraftChange({ vehicleClass: e.target.value })
                      }
                      className="w-full h-11 px-3 text-sm bg-[#FCFCFB] border border-[#D4D4CB] rounded-sm text-[#14181F] focus:outline-none focus:border-[#1B4332] focus:ring-1 focus:ring-[#1B4332]"
                    >
                      {FLEET_VEHICLES.map((v) => (
                        <option key={v.id} value={v.name}>
                          {v.name}
                        </option>
                      ))}
                      <option value="MPV / SUV (Innova / Ertiga class)">
                        MPV / SUV (Innova / Ertiga class)
                      </option>
                    </select>
                  </label>
                </div>

                <label className="flex items-start gap-2.5 text-sm text-[#323840] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={tripDraft.accessibilityNeeded}
                    onChange={(e) =>
                      onTripDraftChange({ accessibilityNeeded: e.target.checked })
                    }
                    className="accent-[#1B4332] w-4 h-4 mt-0.5"
                  />
                  <span>
                    Request wheelchair-accessible boarding or extra senior-citizen pacing
                    support
                  </span>
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#525860]">
                    Train/flight number, dharamshala name, or extra stops
                  </span>
                  <textarea
                    rows={3}
                    value={tripDraft.specialNotes}
                    onChange={(e) =>
                      onTripDraftChange({ specialNotes: e.target.value })
                    }
                    placeholder="Share train arrival time, luggage details, or multi-tirth stops..."
                    className="w-full p-3 text-sm bg-[#FCFCFB] border border-[#D4D4CB] rounded-sm text-[#14181F] focus:outline-none focus:border-[#1B4332] focus:ring-1 focus:ring-[#1B4332]"
                  />
                </label>

                {error && (
                  <p role="alert" className="text-xs font-medium text-red-700">
                    {error}
                  </p>
                )}

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#143326] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Submit Cab Inquiry
                  </button>
                  <a
                    href={waHrefDirect}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#14181F] border border-[#D4D4CB] hover:bg-[#F4F4F0] rounded-sm transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-[#1B4332]" />
                    <span>Open in WhatsApp</span>
                  </a>
                </div>
              </div>
            </form>
          )}

          {/* Local Demo Inquiries History */}
          {inquiries.length > 0 && (
            <div className="border-t border-[#E2E2DA] pt-8 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-xl font-semibold text-[#14181F]">
                  Saved Demo Inquiries ({inquiries.length})
                </h3>
                <button
                  type="button"
                  onClick={onClearInquiries}
                  className="inline-flex items-center gap-1 text-xs text-[#525860] hover:text-red-700 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Clear history
                </button>
              </div>
              <div className="divide-y divide-[#E2E2DA] border border-[#E2E2DA] rounded-sm bg-white">
                {inquiries.map((inq) => (
                  <div key={inq.id} className="p-4 text-xs text-[#525860] space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[#14181F]">
                      <span className="font-semibold">
                        {inq.fullName} · <span className="tabular-nums">{inq.phone}</span>
                      </span>
                      <span className="font-mono text-[11px] text-[#525860]">
                        {inq.id}
                      </span>
                    </div>
                    <p>
                      {inq.pickupLocation} → {inq.dropLocation}
                    </p>
                    <p className="tabular-nums">
                      {inq.pickupDate} {inq.pickupTime} · {inq.passengers} pax ·{' '}
                      {inq.vehicleClass}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Direct Actions + Placeholders + Details */}
        <aside className="lg:col-span-5 space-y-8">
          <div className="bg-white border border-[#E2E2DA] rounded-sm p-6 space-y-5">
            <h2 className="font-serif text-2xl font-semibold text-[#14181F]">
              Direct Desk Contact
            </h2>

            <div className="space-y-3">
              <a
                href={BUSINESS.phoneHref}
                className="w-full flex items-center justify-between px-4 py-3.5 bg-[#1B4332] hover:bg-[#143326] text-white rounded-sm transition-colors"
              >
                <span className="flex items-center gap-2.5 text-sm font-semibold">
                  <Phone className="w-4 h-4" />
                  Call Now
                </span>
                <span className="text-sm font-semibold tabular-nums">
                  {BUSINESS.phoneDisplay}
                </span>
              </a>

              <a
                href={waHrefDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between px-4 py-3.5 bg-[#FCFCFB] hover:bg-[#F4F4F0] text-[#14181F] border border-[#D4D4CB] rounded-sm transition-colors"
              >
                <span className="flex items-center gap-2.5 text-sm font-semibold">
                  <MessageCircle className="w-4 h-4 text-[#1B4332]" />
                  WhatsApp Desk
                </span>
                <span className="text-xs font-medium text-[#525860] tabular-nums">
                  {BUSINESS.phoneInternational}
                </span>
              </a>
            </div>

            <div className="pt-4 border-t border-[#E2E2DA] space-y-3 text-sm text-[#323840]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#1B4332] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-[#14181F]">{BUSINESS.name}</p>
                  <p>{BUSINESS.addressLine1}</p>
                  <p>{BUSINESS.addressLine2}</p>
                  <p className="text-xs text-[#525860] mt-1">
                    {BUSINESS.hoursLabel} · Wheelchair-accessible entrance &amp; parking
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Clearly Labeled Placeholders */}
          <div className="bg-[#F4F4F0] border border-[#E2E2DA] rounded-sm p-6 space-y-5">
            <div>
              <p className="text-xs font-medium text-[#A16207]">
                Unverified contact placeholders
              </p>
              <h3 className="font-serif text-xl font-semibold text-[#14181F] mt-0.5">
                Email &amp; Social Profiles
              </h3>
              <p className="text-xs text-[#525860] mt-1 leading-relaxed">
                Kept intentionally unlinked until official accounts are confirmed by the
                business owner.
              </p>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2.5 pb-3 border-b border-[#DDDDD4]">
                <Mail className="w-4 h-4 text-[#525860] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-[#14181F]">Official Email</p>
                  <p className="text-xs text-[#525860] font-mono mt-0.5">
                    {BUSINESS.emailPlaceholder}
                  </p>
                </div>
              </div>

              {BUSINESS.socials.map((soc) => (
                <div
                  key={soc.platform}
                  className="flex items-baseline justify-between gap-3 text-xs pb-2.5 border-b border-[#DDDDD4] last:border-b-0 last:pb-0"
                >
                  <div>
                    <p className="text-sm font-medium text-[#14181F]">{soc.platform}</p>
                    <p className="text-[#525860]">{soc.handle}</p>
                  </div>
                  <span className="text-[11px] text-[#A16207] shrink-0">
                    Pending verification
                  </span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>

      {/* Embedded Google Map Section */}
      <section className="border-t border-[#E2E2DA] bg-[#F4F4F0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-16 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-[#525860]">Location map</p>
              <h2 className="font-serif text-3xl font-semibold text-[#14181F]">
                Find Shikharji Bhomiyajee Travels in Madhuban
              </h2>
              <p className="text-xs text-[#525860]">
                {BUSINESS.fullAddress} · Toggle views to preview common driving routes
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="group"
                aria-label="Map view mode"
                className="inline-flex items-center p-1 bg-white border border-[#E2E2DA] rounded-sm"
              >
                {(
                  [
                    { id: 'place', label: 'Location' },
                    { id: 'directions-parasnath', label: 'From Parasnath Stn' },
                    { id: 'directions-ranchi', label: 'From Ranchi Airport' },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMapMode(m.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-sm whitespace-nowrap cursor-pointer transition-colors ${
                      mapMode === m.id
                        ? 'bg-[#1B4332] text-white'
                        : 'text-[#525860] hover:text-[#14181F]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <a
                href={BUSINESS.mapsOpenUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4332] hover:text-[#143326] underline underline-offset-4 whitespace-nowrap"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="w-full h-[380px] sm:h-[440px] bg-white border border-[#E2E2DA] rounded-sm overflow-hidden">
            {mapEmbedUrl ? (
              <iframe
                title="Shikharji Bhomiyajee Travels — Google Map"
                src={mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center space-y-4 bg-[#FCFCFB]">
                <MapPin className="w-8 h-8 text-[#1B4332]" strokeWidth={1.6} />
                <div className="space-y-1 max-w-md">
                  <p className="font-serif text-2xl font-semibold text-[#14181F]">
                    {BUSINESS.name}
                  </p>
                  <p className="text-sm text-[#525860]">{BUSINESS.fullAddress}</p>
                  <p className="text-xs text-[#6B7280] pt-1">
                    Google Maps Embed API key is not configured in this environment. Use
                    the direct link below to view the location in Google Maps.
                  </p>
                </div>
                <a
                  href={BUSINESS.mapsOpenUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#143326] rounded-sm"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            )}
          </div>
          <p className="text-[11px] text-[#525860]">
            Map provided via Google Maps Platform. Use is subject to the{' '}
            <a
              href="https://cloud.google.com/maps-platform/terms?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[#14181F]"
            >
              Google Maps Platform Terms of Service
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
