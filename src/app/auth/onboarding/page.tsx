'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthRetryableFetchError } from '@supabase/supabase-js';
import { createClient } from '@/lib/supabase-browser';
import { AFTER_LOGIN, APP_NAME } from '@/lib/constants';
import { intoView } from '@/lib/into-view';

export default function OnboardingPage() {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [form, setForm] = useState({
    full_name: '',
    phone: '',
    bio: '',
    is_driver: false,
    car_make: '',
    car_model: '',
    car_color: '',
    car_plate: '',
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setFailed(false);

    const updates: Record<string, unknown> = {
      full_name: form.full_name,
      phone: form.phone,
      bio: form.bio,
      is_driver: form.is_driver,
    };

    if (form.is_driver) {
      updates.car_make = form.car_make;
      updates.car_model = form.car_model;
      updates.car_color = form.car_color;
      updates.car_plate = form.car_plate;
    }

    try {
      const { data: { user }, error: noUser } = await supabase.auth.getUser();
      // Without network the session may still be there, so a second try can work
      if (isAuthRetryableFetchError(noUser)) throw noUser;
      if (!user) {
        // As long as the session is there, the login only leads on to the list, as if everything was saved
        if ((await supabase.auth.getSession()).data.session) throw noUser;
        router.push('/auth/login');
        return;
      }

      const { data: saved, error: notUpdated } = await supabase.from('profiles').update(updates).eq('id', user.id).select('id');
      if (notUpdated) throw notUpdated;
      // An account without a profile row gets one here
      if (!saved.length) {
        const { error: notInserted } = await supabase.from('profiles').insert({ id: user.id, email: user.email, ...updates });
        if (notInserted) throw notInserted;
      }

      router.push(AFTER_LOGIN);
    } catch (error) {
      console.error('The profile could not be saved:', error);
      setFailed(true);
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-surface-950 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        <h1 className="text-2xl font-bold text-white text-center mb-2">{APP_NAME}</h1>
        <p className="text-surface-400 text-center mb-8">Complete your profile to get started</p>

        <form onSubmit={handleSubmit} className="bg-surface-900 rounded-2xl p-6 border border-surface-800 space-y-4">
          <div>
            <label htmlFor="full-name" className="block text-sm text-surface-400 mb-1">Full Name</label>
            <input
              id="full-name"
              type="text"
              required
              value={form.full_name}
              onChange={(e) => setForm({ ...form, full_name: e.target.value })}
              className="w-full bg-surface-800 border border-surface-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
              placeholder="Your full name"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm text-surface-400 mb-1">Phone Number</label>
            <input
              id="phone"
              type="tel"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full bg-surface-800 border border-surface-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
              placeholder="+357 99 123456"
            />
          </div>

          <div>
            <label htmlFor="bio" className="block text-sm text-surface-400 mb-1">Short Bio</label>
            <textarea
              id="bio"
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              rows={2}
              className="w-full bg-surface-800 border border-surface-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none"
              placeholder="Tell us a bit about yourself"
            />
          </div>

          <label className="flex items-center gap-3 p-3 bg-surface-800 rounded-xl cursor-pointer">
            <input
              type="checkbox"
              checked={form.is_driver}
              onChange={(e) => setForm({ ...form, is_driver: e.target.checked })}
              className="w-5 h-5 rounded bg-surface-700 border-surface-600 text-brand-500 focus:ring-brand-500"
            />
            <div>
              <p className="text-white font-medium">I&apos;m a licensed Cyprus taxi driver</p>
              <p className="text-surface-400 text-sm">Add your vehicle below. You can send your licence details later in your profile.</p>
            </div>
          </label>

          {form.is_driver && (
            <div className="space-y-3 pt-2 border-t border-surface-800">
              <p className="text-sm text-surface-400 font-medium">Vehicle Details</p>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={form.car_make}
                  onChange={(e) => setForm({ ...form, car_make: e.target.value })}
                  className="bg-surface-800 border border-surface-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                  placeholder="Make (e.g. Toyota)"
                />
                <input
                  type="text"
                  value={form.car_model}
                  onChange={(e) => setForm({ ...form, car_model: e.target.value })}
                  className="bg-surface-800 border border-surface-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                  placeholder="Model (e.g. Yaris)"
                />
                <input
                  type="text"
                  value={form.car_color}
                  onChange={(e) => setForm({ ...form, car_color: e.target.value })}
                  className="bg-surface-800 border border-surface-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                  placeholder="Color"
                />
                <input
                  type="text"
                  value={form.car_plate}
                  onChange={(e) => setForm({ ...form, car_plate: e.target.value })}
                  className="bg-surface-800 border border-surface-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                  placeholder="Plate (e.g. ABC-1234)"
                />
              </div>
            </div>
          )}

          {failed && <p ref={intoView} role="alert" className="text-red-400 text-sm">That did not work. Please try again.</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-brand-600 hover:bg-brand-700 text-white font-medium py-3 rounded-xl transition-colors disabled:opacity-50 mt-2"
          >
            {loading ? 'Saving...' : 'Get Started'}
          </button>
        </form>

        <form action="/auth/logout" method="post" className="mt-4 text-center">
          <button type="submit" className="px-4 py-2 text-sm text-surface-400 hover:text-white transition-colors">
            Sign Out
          </button>
        </form>
      </div>
    </div>
  );
}
