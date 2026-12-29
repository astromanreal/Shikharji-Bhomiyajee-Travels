import { useState } from 'react';
import { ArrowRight, Check, Info, RotateCcw } from 'lucide-react';
import { BUSINESS, DEFAULT_PRICING_NOTES, ROUTES } from '../data/siteData';
import type { PricingNotes } from '../types';

interface PricingPageProps {
  notes: PricingNotes;
  onSaveNotes: (next: PricingNotes) => void;
  onRequestQuote: () => void;
}

export function PricingPage({ notes, onSaveNotes, onRequestQuote }: PricingPageProps) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<PricingNotes>(notes);
  const [savedNotice, setSavedNotice] = useState(false);

  // Indicative estimator state
  const [selectedRouteId, setSelectedRouteId] = useState('ranchi-route');
  const [vehicleKey, setVehicleKey] = useState<'sedan' | 'mpv' | 'group'>('mpv');
  const [tripMode, setTripMode] = useState<'oneway' | 'round'>('round');
  const [days, setDays] = useState(2);

  const selectedRoute =
    ROUTES.find((r) => r.id === selectedRouteId) ?? ROUTES[0];
  const baseDistance = selectedRoute.distanceKm;
  const estKm =
    tripMode === 'round'
      ? Math.max(baseDistance * 2, notes.minKmPerDay * days)
      : baseDistance;
  const ratePerKm =
    vehicleKey === 'sedan'
      ? notes.sedanPerKm
      : vehicleKey === 'mpv'
      ? notes.mpvPerKm
      : notes.groupPerKm;
  const vehicleSubtotal = estKm * ratePerKm;
  const driverTotal = tripMode === 'round' ? notes.driverAllowancePerDay * days : 0;
  const estimatedLow = Math.round((vehicleSubtotal + driverTotal) / 100) * 100;
  const estimatedHigh =
    Math.round((vehicleSubtotal + driverTotal + notes.nightHaltCharge) / 100) * 100;

  const handleSave = () => {
    const updated: PricingNotes = {
      ...form,
      lastUpdated: `Updated locally on ${new Date().toLocaleDateString('en-IN')}`,
    };
    onSaveNotes(updated);
    setEditing(false);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3000);
  };

  const handleReset = () => {
    setForm(DEFAULT_PRICING_NOTES);
    onSaveNotes(DEFAULT_PRICING_NOTES);
    setEditing(false);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3000);
  };

  const startEditing = () => {
    setForm(notes);
    setEditing(true);
  };

  return (
    <div className="page-enter">
      {/* Header */}
      <section className="border-b border-[#E2E2DA] bg-[#F4F4F0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-16 space-y-4">
          <p className="text-xs font-medium text-[#525860]">Pricing Guide</p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#14181F] tracking-tight [text-wrap:balance]">
            Transparent indicative rates, confirmed before every trip.
          </h1>
          <div className="flex items-start gap-2.5 pt-2 max-w-3xl text-sm text-[#323840] bg-white border border-[#D9D9CF] rounded-sm p-4">
            <Info className="w-4 h-4 text-[#A16207] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="font-semibold text-[#14181F]">
                Indicative guide only — subject to confirmation.
              </strong>{' '}
              Final fares depend on travel dates, exact pickup/drop points, vehicle
              availability, toll/permit rules, and prevailing fuel prices. Call{' '}
              <a
                href={BUSINESS.phoneHref}
                className="font-semibold text-[#1B4332] underline underline-offset-2 tabular-nums"
              >
                {BUSINESS.phoneDisplay}
              </a>{' '}
              or message on WhatsApp for a confirmed quote.
            </p>
          </div>
        </div>
      </section>

      {/* Rate Table + Editable Client Controls */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-16 space-y-14">
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#14181F]">
                Indicative Outstation Tariff Baseline
              </h2>
              <p className="text-xs text-[#525860] mt-1">{notes.lastUpdated}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {savedNotice && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B4332]">
                  <Check className="w-3.5 h-3.5" />
                  Saved in browser
                </span>
              )}
              {!editing ? (
                <button
                  type="button"
                  onClick={startEditing}
                  className="px-4 py-2 text-xs font-semibold text-[#14181F] border border-[#D4D4CB] hover:bg-[#F4F4F0] rounded-sm transition-colors cursor-pointer"
                >
                  Edit Pricing Notes (Demo)
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#525860] hover:text-[#14181F] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset Defaults
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditing(false)}
                    className="px-3.5 py-2 text-xs font-medium text-[#525860] border border-[#D4D4CB] rounded-sm hover:bg-[#F4F4F0] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleSave}
                    className="px-4 py-2 text-xs font-semibold text-white bg-[#1B4332] hover:bg-[#143326] rounded-sm cursor-pointer"
                  >
                    Save Notes
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="overflow-x-auto border border-[#E2E2DA] rounded-sm bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F4F4F0] text-xs font-semibold text-[#525860] border-b border-[#E2E2DA]">
                <tr>
                  <th className="py-3.5 px-5">Vehicle Class</th>
                  <th className="py-3.5 px-5">Indicative Rate / km</th>
                  <th className="py-3.5 px-5">Min. Daily km (Round Trip)</th>
                  <th className="py-3.5 px-5">Driver Allowance / Day</th>
                  <th className="py-3.5 px-5">Night Halt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E2DA] tabular-nums">
                <tr>
                  <td className="py-4 px-5 font-medium text-[#14181F]">
                    Executive Sedan (Dzire / Etios class)
                  </td>
                  <td className="py-4 px-5">₹{notes.sedanPerKm} / km</td>
                  <td className="py-4 px-5">{notes.minKmPerDay} km</td>
                  <td className="py-4 px-5">₹{notes.driverAllowancePerDay}</td>
                  <td className="py-4 px-5">₹{notes.nightHaltCharge}</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-medium text-[#14181F]">
                    Premium MPV / SUV (Innova / Ertiga class)
                  </td>
                  <td className="py-4 px-5">₹{notes.mpvPerKm} / km</td>
                  <td className="py-4 px-5">{notes.minKmPerDay} km</td>
                  <td className="py-4 px-5">₹{notes.driverAllowancePerDay}</td>
                  <td className="py-4 px-5">₹{notes.nightHaltCharge}</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-medium text-[#14181F]">
                    Executive Tempo Traveller (12–17 Seater)
                  </td>
                  <td className="py-4 px-5">₹{notes.groupPerKm} / km</td>
                  <td className="py-4 px-5">{notes.minKmPerDay} km</td>
                  <td className="py-4 px-5">₹{notes.driverAllowancePerDay}</td>
                  <td className="py-4 px-5">₹{notes.nightHaltCharge}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Editable Pricing Notes Panel */}
          {editing ? (
            <div className="bg-[#F9F9F6] border border-[#D9D9CF] rounded-sm p-6 space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-[#525860]">Sedan ₹/km</span>
                  <input
                    type="number"
                    min={1}
                    value={form.sedanPerKm}
                    onChange={(e) =>
                      setForm({ ...form, sedanPerKm: Number(e.target.value) || 0 })
                    }
                    className="w-full h-10 px-3 text-sm bg-white border border-[#D4D4CB] rounded-sm tabular-nums"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-[#525860]">MPV ₹/km</span>
                  <input
                    type="number"
                    min={1}
                    value={form.mpvPerKm}
                    onChange={(e) =>
                      setForm({ ...form, mpvPerKm: Number(e.target.value) || 0 })
                    }
                    className="w-full h-10 px-3 text-sm bg-white border border-[#D4D4CB] rounded-sm tabular-nums"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-[#525860]">Group ₹/km</span>
                  <input
                    type="number"
                    min={1}
                    value={form.groupPerKm}
                    onChange={(e) =>
                      setForm({ ...form, groupPerKm: Number(e.target.value) || 0 })
                    }
                    className="w-full h-10 px-3 text-sm bg-white border border-[#D4D4CB] rounded-sm tabular-nums"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-[#525860]">Min km/day</span>
                  <input
                    type="number"
                    min={50}
                    value={form.minKmPerDay}
                    onChange={(e) =>
                      setForm({ ...form, minKmPerDay: Number(e.target.value) || 0 })
                    }
                    className="w-full h-10 px-3 text-sm bg-white border border-[#D4D4CB] rounded-sm tabular-nums"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-[#525860]">Driver allowance</span>
                  <input
                    type="number"
                    min={0}
                    value={form.driverAllowancePerDay}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        driverAllowancePerDay: Number(e.target.value) || 0,
                      })
                    }
                    className="w-full h-10 px-3 text-sm bg-white border border-[#D4D4CB] rounded-sm tabular-nums"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-[#525860]">Night halt ₹</span>
                  <input
                    type="number"
                    min={0}
                    value={form.nightHaltCharge}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        nightHaltCharge: Number(e.target.value) || 0,
                      })
                    }
                    className="w-full h-10 px-3 text-sm bg-white border border-[#D4D4CB] rounded-sm tabular-nums"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-[#525860]">
                    Local Transfer Pricing Note
                  </span>
                  <textarea
                    rows={3}
                    value={form.localBaseNote}
                    onChange={(e) => setForm({ ...form, localBaseNote: e.target.value })}
                    className="w-full p-3 text-sm bg-white border border-[#D4D4CB] rounded-sm"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-[#525860]">
                    Per-Kilometre Calculation Note
                  </span>
                  <textarea
                    rows={3}
                    value={form.perKmNote}
                    onChange={(e) => setForm({ ...form, perKmNote: e.target.value })}
                    className="w-full p-3 text-sm bg-white border border-[#D4D4CB] rounded-sm"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-[#525860]">
                    Driver Allowance &amp; Night Halt Note
                  </span>
                  <textarea
                    rows={3}
                    value={form.driverAllowanceNote}
                    onChange={(e) =>
                      setForm({ ...form, driverAllowanceNote: e.target.value })
                    }
                    className="w-full p-3 text-sm bg-white border border-[#D4D4CB] rounded-sm"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-[#525860]">
                    Tolls, Parking &amp; Interstate Taxes Note
                  </span>
                  <textarea
                    rows={3}
                    value={form.tollParkingNote}
                    onChange={(e) =>
                      setForm({ ...form, tollParkingNote: e.target.value })
                    }
                    className="w-full p-3 text-sm bg-white border border-[#D4D4CB] rounded-sm"
                  />
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-xs font-medium text-[#525860]">
                  Seasonal / Festival Advisory Note
                </span>
                <textarea
                  rows={2}
                  value={form.seasonalNote}
                  onChange={(e) => setForm({ ...form, seasonalNote: e.target.value })}
                  className="w-full p-3 text-sm bg-white border border-[#D4D4CB] rounded-sm"
                />
              </label>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8 pt-2">
              <div className="space-y-1.5 pb-6 border-b border-[#E2E2DA]">
                <h3 className="font-serif text-xl font-semibold text-[#14181F]">
                  Local Madhuban &amp; Station Transfers
                </h3>
                <p className="text-sm text-[#525860] leading-relaxed">
                  {notes.localBaseNote}
                </p>
              </div>
              <div className="space-y-1.5 pb-6 border-b border-[#E2E2DA]">
                <h3 className="font-serif text-xl font-semibold text-[#14181F]">
                  Per-Kilometre Fare Terms
                </h3>
                <p className="text-sm text-[#525860] leading-relaxed">
                  {notes.perKmNote}
                </p>
              </div>
              <div className="space-y-1.5 pb-6 border-b border-[#E2E2DA]">
                <h3 className="font-serif text-xl font-semibold text-[#14181F]">
                  Driver Allowance &amp; Night Halt
                </h3>
                <p className="text-sm text-[#525860] leading-relaxed">
                  {notes.driverAllowanceNote}
                </p>
              </div>
              <div className="space-y-1.5 pb-6 border-b border-[#E2E2DA]">
                <h3 className="font-serif text-xl font-semibold text-[#14181F]">
                  Tolls, Parking &amp; State Permits
                </h3>
                <p className="text-sm text-[#525860] leading-relaxed">
                  {notes.tollParkingNote}
                </p>
              </div>
              <div className="space-y-1.5 md:col-span-2">
                <h3 className="font-serif text-xl font-semibold text-[#14181F]">
                  Peak Pilgrimage Dates
                </h3>
                <p className="text-sm text-[#525860] leading-relaxed">
                  {notes.seasonalNote}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Simple Indicative Estimator */}
        <div className="bg-[#F4F4F0] border border-[#E2E2DA] rounded-sm p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <p className="text-xs font-medium text-[#525860]">
                  Interactive planning tool
                </p>
                <h2 className="font-serif text-3xl font-semibold text-[#14181F] mt-0.5">
                  Indicative Fare Estimator
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#525860]">Select route</span>
                  <select
                    value={selectedRouteId}
                    onChange={(e) => setSelectedRouteId(e.target.value)}
                    className="w-full h-11 px-3 text-sm bg-white border border-[#D4D4CB] rounded-sm text-[#14181F]"
                  >
                    {ROUTES.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.title} ({r.distanceLabel})
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#525860]">Vehicle class</span>
                  <select
                    value={vehicleKey}
                    onChange={(e) =>
                      setVehicleKey(e.target.value as 'sedan' | 'mpv' | 'group')
                    }
                    className="w-full h-11 px-3 text-sm bg-white border border-[#D4D4CB] rounded-sm text-[#14181F]"
                  >
                    <option value="sedan">Sedan (₹{notes.sedanPerKm}/km)</option>
                    <option value="mpv">MPV / SUV (₹{notes.mpvPerKm}/km)</option>
                    <option value="group">
                      Tempo Traveller (₹{notes.groupPerKm}/km)
                    </option>
                  </select>
                </label>

                <div className="space-y-1.5">
                  <span className="text-xs font-medium text-[#525860] block">
                    Journey type
                  </span>
                  <div className="inline-flex w-full p-1 bg-white border border-[#D4D4CB] rounded-sm">
                    <button
                      type="button"
                      onClick={() => setTripMode('oneway')}
                      className={`flex-1 py-2 text-xs font-semibold rounded-sm cursor-pointer transition-colors ${
                        tripMode === 'oneway'
                          ? 'bg-[#1B4332] text-white'
                          : 'text-[#525860] hover:text-[#14181F]'
                      }`}
                    >
                      One-way
                    </button>
                    <button
                      type="button"
                      onClick={() => setTripMode('round')}
                      className={`flex-1 py-2 text-xs font-semibold rounded-sm cursor-pointer transition-colors ${
                        tripMode === 'round'
                          ? 'bg-[#1B4332] text-white'
                          : 'text-[#525860] hover:text-[#14181F]'
                      }`}
                    >
                      Round trip
                    </button>
                  </div>
                </div>

                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#525860]">
                    Trip days (for round trip)
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={14}
                    disabled={tripMode === 'oneway'}
                    value={days}
                    onChange={(e) => setDays(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full h-11 px-3 text-sm bg-white border border-[#D4D4CB] rounded-sm text-[#14181F] tabular-nums disabled:opacity-50"
                  />
                </label>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-[#E2E2DA] rounded-sm p-6 space-y-4">
              <p className="text-xs font-medium text-[#525860]">
                Approximate range (excl. tolls &amp; parking)
              </p>
              <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#14181F] tabular-nums">
                ₹{estimatedLow.toLocaleString('en-IN')} – ₹
                {estimatedHigh.toLocaleString('en-IN')}
              </p>
              <div className="text-xs text-[#525860] space-y-1 pt-2 border-t border-[#E2E2DA] tabular-nums">
                <p>Estimated billable distance: ~{estKm} km</p>
                <p>Base rate applied: ₹{ratePerKm} / km</p>
                {tripMode === 'round' && (
                  <p>Driver allowance included: ₹{driverTotal.toLocaleString('en-IN')}</p>
                )}
                <p className="pt-1 text-[#A16207] font-medium">
                  Estimate only — tolls, state taxes &amp; parking extra at actuals. Subject
                  to final confirmation.
                </p>
              </div>
              <button
                type="button"
                onClick={onRequestQuote}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#143326] rounded-sm transition-colors cursor-pointer"
              >
                <span>Confirm Exact Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
