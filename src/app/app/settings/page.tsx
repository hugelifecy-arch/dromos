export const dynamic = 'force-dynamic';

import { createClient } from '@/lib/supabase-server';
import { redirect } from 'next/navigation';
import { ArrowLeft, LogOut, Bell } from 'lucide-react';
import Link from 'next/link';
import ContactLinks from '@/components/ui/ContactLinks';
import { isOn } from '@/lib/config/features';
import { getOperator } from '@/lib/config/operator';

interface DriverVerification {
  licence_number: string;
  licence_district: string;
  taxi_type: string;
  verification_status: 'pending' | 'approved' | 'rejected';
  verified_at: string | null;
  rejection_reason: string | null;
  vehicle_plate: string | null;
  vehicle_make: string | null;
  vehicle_model: string | null;
  vehicle_year: number | null;
  vehicle_colour: string | null;
  vehicle_seats: number | null;
  wheelchair_accessible: boolean;
}

function getVerificationStatusBadge(status: string) {
  switch (status) {
    case 'approved':
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-500/20 text-green-400">
          Approved
        </span>
      );
    case 'pending':
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-500/20 text-yellow-400">
          Pending
        </span>
      );
    case 'rejected':
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-500/20 text-red-400">
          Rejected
        </span>
      );
    default:
      return null;
  }
}

function formatDistrict(district: string): string {
  const districtMap: Record<string, string> = {
    nicosia: 'Nicosia',
    limassol: 'Limassol',
    larnaca: 'Larnaca',
    paphos: 'Paphos',
    famagusta: 'Famagusta',
  };
  return districtMap[district] || district;
}

export default async function SettingsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect('/auth/login');

  const { data: verification, error } = await supabase
    .from('driver_verification')
    .select('*')
    .eq('user_id', user.id)
    .maybeSingle() as { data: DriverVerification | null; error: Error | null };
  // Without this, a failed request would look like an account without licence details
  if (error) throw error;

  const operator = getOperator();

  return (
    <div className="max-w-lg mx-auto">
      <header className="sticky top-0 bg-surface-950/80 backdrop-blur-xl border-b border-surface-800 px-4 py-3 z-40 flex items-center gap-3">
        <Link href="/app/profile" aria-label="Back to profile" className="p-2 -m-2 text-surface-400 hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-xl font-bold text-white">Settings</h1>
      </header>

      <div className="divide-y divide-surface-800">
        {verification ? (
          <>
            {/* Licence Details */}
            <section className="p-6 border-b border-surface-800">
              <h2 className="text-lg font-semibold text-white mb-4">Licence Details</h2>
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-surface-500 mb-1">Licence Number</p>
                    <p className="text-white font-medium">{verification.licence_number}</p>
                  </div>
                </div>

                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-surface-500 mb-1">District</p>
                    <p className="text-white font-medium">{formatDistrict(verification.licence_district)}</p>
                  </div>
                </div>

                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-surface-500 mb-1">Taxi Type</p>
                    <p className="text-white font-medium capitalize">{verification.taxi_type}</p>
                  </div>
                </div>

                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-surface-500 mb-1">Verification Status</p>
                    <div className="mt-1">
                      {getVerificationStatusBadge(verification.verification_status)}
                    </div>
                  </div>
                </div>

                {verification.verification_status === 'rejected' && verification.rejection_reason && (
                  <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3">
                    <p className="text-sm text-red-400">
                      <span className="font-medium">Rejection reason:</span> {verification.rejection_reason}
                    </p>
                  </div>
                )}
              </div>
            </section>

            {/* Vehicle Details */}
            <section className="p-6 border-b border-surface-800">
              <h2 className="text-lg font-semibold text-white mb-4">Vehicle Details</h2>
              <div className="space-y-4">
                {Object.entries({
                  Plate: verification.vehicle_plate,
                  Make: verification.vehicle_make,
                  Model: verification.vehicle_model,
                  Year: verification.vehicle_year,
                  Colour: verification.vehicle_colour,
                  Seats: verification.vehicle_seats,
                  'Wheelchair Accessible': verification.wheelchair_accessible ? 'Yes' : 'No',
                }).map(([label, value]) => value ? (
                  <div key={label}>
                    <p className="text-sm text-surface-500 mb-1">{label}</p>
                    <p className="text-white font-medium">{value}</p>
                  </div>
                ) : null)}
              </div>
            </section>
          </>
        ) : (
          <section className="p-6 border-b border-surface-800">
            <p className="text-surface-300 mb-4">You have not sent your licence details yet.</p>
            <Link
              href="/app/profile/verification"
              className="inline-block px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl transition-colors"
            >
              Send licence details
            </Link>
          </section>
        )}

        {/* Notifications */}
        {isOn('noticeSettings') && (
          <section className="p-6 border-b border-surface-800">
            <h2 className="text-lg font-semibold text-white mb-4">Notifications</h2>
            <Link
              href="/app/notifications/preferences"
              className="flex items-center gap-3 w-full px-4 py-3 rounded-xl bg-surface-900 hover:bg-surface-800 transition-colors text-surface-300 hover:text-white"
            >
              <Bell className="w-5 h-5" />
              <span>Notification Preferences</span>
            </Link>
          </section>
        )}

        {/* Contact */}
        {operator && (
          <section className="p-6 border-b border-surface-800">
            <h2 className="text-lg font-semibold text-white mb-4">Contact</h2>
            <p className="text-surface-300">To change your licence details or to delete your account, call or write to us:</p>
            <ContactLinks operator={operator} />
          </section>
        )}

        {/* Account */}
        <section className="p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Account</h2>
          <form action="/auth/logout" method="post">
            <button
              type="submit"
              className="flex items-center gap-3 w-full px-4 py-3 rounded-xl bg-surface-900 hover:bg-surface-800 transition-colors text-surface-300 hover:text-white"
            >
              <LogOut className="w-5 h-5" />
              <span>Sign Out</span>
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
