'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ShieldCheck, ShieldAlert, Clock, AlertCircle } from 'lucide-react';
import ContactLinks from '@/components/ui/ContactLinks';
import type { Operator } from '@/lib/config/operator';
import { LICENCE_DISTRICTS, TAXI_TYPES, CYPRUS_PLATE_REGEX } from '@/lib/constants/locations';
import { intoView } from '@/lib/into-view';

type Status = 'none' | 'pending' | 'approved' | 'rejected';

interface ExistingVerification {
  id: string;
  verification_status: Status;
  rejection_reason: string | null;
  verified_at: string | null;
  licence_district: string;
  taxi_type: string;
  vehicle_plate: string;
}

export default function VerificationClient({ operator }: { operator: Operator | null }) {
  const router = useRouter();

  const [existing, setExisting] = useState<ExistingVerification | null>(null);
  const [loading, setLoading] = useState(true);
  const [notLoaded, setNotLoaded] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  // Every try makes the message new, so that the same one comes into view again
  const [tries, setTries] = useState(0);

  const [form, setForm] = useState({
    licence_number: '',
    licence_district: 'larnaca' as typeof LICENCE_DISTRICTS[number],
    taxi_type: 'urban' as typeof TAXI_TYPES[number],
    vehicle_plate: '',
    vehicle_make: '',
    vehicle_model: '',
    vehicle_year: '',
    vehicle_colour: '',
    vehicle_seats: 4,
    wheelchair_accessible: false,
  });

  useEffect(() => {
    void load();
  }, []);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch('/api/driver-verification');
      const body = await res.json();
      if (!res.ok) throw new Error(body.error);
      if (body.verification) setExisting(body.verification as ExistingVerification);
    } catch (e) {
      console.error('The licence details could not be loaded:', e);
      setNotLoaded(true);
    }
    setLoading(false);
  }

  function validate(): string | null {
    if (!form.licence_number.trim()) return 'Licence number is required.';
    if (form.licence_number.trim().length < 4) return 'Licence number looks too short.';
    if (!form.vehicle_plate.trim()) return 'Vehicle plate is required.';
    const plate = form.vehicle_plate.trim().toUpperCase();
    if (!CYPRUS_PLATE_REGEX.test(plate.replace(/\s/g, ''))) {
      return 'Plate format expected: 2–3 letters + 3 digits (e.g. ABC123).';
    }
    if (form.vehicle_seats < 1 || form.vehicle_seats > 8) {
      return 'Vehicle seats must be between 1 and 8.';
    }
    if (form.vehicle_year && (Number(form.vehicle_year) < 1980 || Number(form.vehicle_year) > new Date().getFullYear() + 1)) {
      return 'Vehicle year looks wrong.';
    }
    return null;
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setTries((n) => n + 1);
    setError('');
    const err = validate();
    if (err) {
      setError(err);
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/driver-verification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          licence_number: form.licence_number.trim(),
          licence_district: form.licence_district,
          taxi_type: form.taxi_type,
          vehicle_plate: form.vehicle_plate.trim().toUpperCase().replace(/\s/g, ''),
          vehicle_make: form.vehicle_make.trim() || null,
          vehicle_model: form.vehicle_model.trim() || null,
          vehicle_year: form.vehicle_year ? Number(form.vehicle_year) : null,
          vehicle_colour: form.vehicle_colour.trim() || null,
          vehicle_seats: form.vehicle_seats,
          wheelchair_accessible: form.wheelchair_accessible,
        }),
      });
      const body = await res.json();
      // Only this answer of the server is a sentence for the driver
      if (res.status === 409) setError(body.error);
      else if (!res.ok) throw new Error(body.error);
      // Land back on the profile page so the user sees the new status badge.
      else router.push('/app/profile');
    } catch (e) {
      console.error('The licence details could not be sent:', e);
      setError('That did not work. Please try again.');
    }
    setSubmitting(false);
  }

  return (
    <div className="max-w-lg mx-auto">
      <header className="sticky top-0 bg-surface-950/80 backdrop-blur-xl border-b border-surface-800 px-4 py-3 z-40 flex items-center gap-3">
        <Link href="/app/profile" aria-label="Back to profile" className="p-1 text-surface-400 hover:text-white">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <ShieldCheck className="w-5 h-5 text-brand-400" />
        <h1 className="text-xl font-bold text-white flex-1">Driver verification</h1>
      </header>

      <main className="px-4 py-6 space-y-6">
        {loading && <p className="text-surface-500 text-sm">Loading…</p>}

        {notLoaded && (
          <p role="alert" className="text-red-400 text-sm">
            Your licence details could not be loaded. Check your connection and open this page again.
          </p>
        )}

        {!loading && existing && existing.verification_status === 'pending' && (
          <div className="rounded-xl border border-yellow-900/50 bg-yellow-950/30 p-4 flex items-start gap-3">
            <Clock className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-yellow-100 space-y-1">
              <p className="font-semibold">We have your details.</p>
              <p>A person checks every application by hand. This page shows the result.</p>
            </div>
          </div>
        )}

        {!loading && existing && existing.verification_status === 'approved' && (
          <div className="rounded-xl border border-emerald-900/50 bg-emerald-950/30 p-4 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-emerald-100">
              <p className="font-semibold">Your licence is checked.</p>
              <p>Your profile shows the badge.</p>
            </div>
          </div>
        )}

        {!loading && existing && existing.verification_status === 'rejected' && (
          <div className="rounded-xl border border-red-900/50 bg-red-950/30 p-4 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
            <div className="min-w-0 text-sm text-red-100 space-y-1">
              <p className="font-semibold">Your application was not accepted.</p>
              {existing.rejection_reason && (
                <p className="text-red-200">Reason: {existing.rejection_reason}</p>
              )}
              {operator && (
                <>
                  <p>To correct it, call or write to us:</p>
                  <ContactLinks operator={operator} />
                </>
              )}
            </div>
          </div>
        )}

        {!loading && !notLoaded && !existing && (
          <>
            <p className="text-surface-300 text-sm">
              Send the number of your taxi licence and your car. A person checks every application by hand. This page shows the result.
            </p>

            <form onSubmit={submit} className="space-y-5">
              <section className="space-y-3">
                <h2 className="text-sm font-semibold text-white">Licence</h2>

                <div>
                  <label htmlFor="licence-number" className="block text-xs text-surface-400 mb-1">Licence number</label>
                  <input
                    id="licence-number"
                    type="text"
                    value={form.licence_number}
                    onChange={(e) => setForm({ ...form, licence_number: e.target.value })}
                    placeholder="As shown on your taxi licence"
                    className="w-full bg-surface-900 border border-surface-800 rounded-xl px-3 py-2.5 text-white placeholder-surface-500 focus:border-brand-500 focus:outline-none text-sm"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="licence-district" className="block text-xs text-surface-400 mb-1">District</label>
                    <select
                      id="licence-district"
                      value={form.licence_district}
                      onChange={(e) => setForm({ ...form, licence_district: e.target.value as typeof form.licence_district })}
                      className="w-full bg-surface-900 border border-surface-800 rounded-xl px-3 py-2.5 text-white text-sm capitalize"
                    >
                      {LICENCE_DISTRICTS.map((d) => (
                        <option key={d} value={d} className="capitalize">{d}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="taxi-type" className="block text-xs text-surface-400 mb-1">Taxi type</label>
                    <select
                      id="taxi-type"
                      value={form.taxi_type}
                      onChange={(e) => setForm({ ...form, taxi_type: e.target.value as typeof form.taxi_type })}
                      className="w-full bg-surface-900 border border-surface-800 rounded-xl px-3 py-2.5 text-white text-sm capitalize"
                    >
                      {TAXI_TYPES.map((t) => (
                        <option key={t} value={t} className="capitalize">{t}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </section>

              <section className="space-y-3">
                <h2 className="text-sm font-semibold text-white">Vehicle</h2>

                <div>
                  <label htmlFor="vehicle-plate" className="block text-xs text-surface-400 mb-1">Plate number</label>
                  <input
                    id="vehicle-plate"
                    type="text"
                    value={form.vehicle_plate}
                    onChange={(e) => setForm({ ...form, vehicle_plate: e.target.value.toUpperCase() })}
                    placeholder="ABC123"
                    className="w-full bg-surface-900 border border-surface-800 rounded-xl px-3 py-2.5 text-white placeholder-surface-500 focus:border-brand-500 focus:outline-none text-sm uppercase"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="vehicle-make" className="block text-xs text-surface-400 mb-1">Make</label>
                    <input
                      id="vehicle-make"
                      type="text"
                      value={form.vehicle_make}
                      onChange={(e) => setForm({ ...form, vehicle_make: e.target.value })}
                      placeholder="Toyota"
                      className="w-full bg-surface-900 border border-surface-800 rounded-xl px-3 py-2.5 text-white placeholder-surface-500 focus:border-brand-500 focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="vehicle-model" className="block text-xs text-surface-400 mb-1">Model</label>
                    <input
                      id="vehicle-model"
                      type="text"
                      value={form.vehicle_model}
                      onChange={(e) => setForm({ ...form, vehicle_model: e.target.value })}
                      placeholder="Corolla"
                      className="w-full bg-surface-900 border border-surface-800 rounded-xl px-3 py-2.5 text-white placeholder-surface-500 focus:border-brand-500 focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="vehicle-year" className="block text-xs text-surface-400 mb-1">Year</label>
                    <input
                      id="vehicle-year"
                      type="number"
                      value={form.vehicle_year}
                      onChange={(e) => setForm({ ...form, vehicle_year: e.target.value })}
                      placeholder="2018"
                      min={1980}
                      max={new Date().getFullYear() + 1}
                      className="w-full bg-surface-900 border border-surface-800 rounded-xl px-3 py-2.5 text-white placeholder-surface-500 focus:border-brand-500 focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="vehicle-colour" className="block text-xs text-surface-400 mb-1">Colour</label>
                    <input
                      id="vehicle-colour"
                      type="text"
                      value={form.vehicle_colour}
                      onChange={(e) => setForm({ ...form, vehicle_colour: e.target.value })}
                      placeholder="White"
                      className="w-full bg-surface-900 border border-surface-800 rounded-xl px-3 py-2.5 text-white placeholder-surface-500 focus:border-brand-500 focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="vehicle-seats" className="block text-xs text-surface-400 mb-1">Seats</label>
                    <input
                      id="vehicle-seats"
                      type="number"
                      value={form.vehicle_seats}
                      onChange={(e) => setForm({ ...form, vehicle_seats: Number(e.target.value) })}
                      min={1}
                      max={8}
                      className="w-full bg-surface-900 border border-surface-800 rounded-xl px-3 py-2.5 text-white text-sm"
                    />
                  </div>
                </div>

                <label className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-surface-900 border border-surface-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.wheelchair_accessible}
                    onChange={(e) => setForm({ ...form, wheelchair_accessible: e.target.checked })}
                    className="w-4 h-4 rounded bg-surface-800 border-surface-700 text-brand-500 focus:ring-brand-500"
                  />
                  <span className="text-sm text-surface-200">Wheelchair accessible</span>
                </label>
              </section>

              {/* Next to the button: at the top of the form a phone would not show it */}
              {error && (
                <div key={tries} ref={intoView} role="alert" className="rounded-xl border border-red-900/50 bg-red-950/40 px-4 py-3 text-sm text-red-200 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:bg-surface-800 disabled:text-surface-500 text-white font-medium transition-colors"
              >
                {submitting ? 'Submitting…' : 'Submit for verification'}
              </button>
            </form>
          </>
        )}
      </main>
    </div>
  );
}
