export const dynamic = 'force-dynamic';

import { createClient } from '@/lib/supabase-server';
import { Users, ShieldCheck, Phone } from 'lucide-react';
import Link from 'next/link';
import { isOn } from '@/lib/config/features';

export default async function AdminDashboard() {
  const supabase = await createClient();

  const { count: usersCount } = await supabase.from('profiles').select('*', { count: 'exact', head: true });

  // Licence applications that wait for the office
  const { count: waitingApplications } = await supabase
    .from('driver_verification')
    .select('*', { count: 'exact', head: true })
    .eq('verification_status', 'pending');

  // Numbers that visitors left and nobody has called yet
  const { count: numbersToCall } = isOn('callbackForm')
    ? await supabase.from('callback_requests').select('*', { count: 'exact', head: true }).is('called_at', null)
    : { count: null };

  const stats = [
    { label: 'Total Users', value: usersCount || 0, icon: Users, color: 'text-blue-400 bg-blue-400/10', href: '/admin/users' as const },
    { label: 'Waiting applications', value: waitingApplications || 0, icon: ShieldCheck, color: 'text-orange-400 bg-orange-400/10', href: isOn('licenceApproval') ? '/admin/verifications' as const : null },
    ...(isOn('callbackForm')
      ? [{ label: 'Numbers to call', value: numbersToCall ?? '?', icon: Phone, color: 'text-green-400 bg-green-400/10', href: '/admin/callbacks' as const }]
      : []),
  ];

  // Recent signups
  const { data: recentUsers } = await supabase
    .from('profiles')
    .select('id, full_name, email, is_driver, is_verified, created_at')
    .order('created_at', { ascending: false })
    .limit(5);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-white mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {stats.map(({ label, value, icon: Icon, color, href }) => {
          const Card = (
            <div className="bg-surface-900 border border-surface-800 rounded-2xl p-5 hover:border-surface-700 transition-colors">
              <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center mb-3`}>
                <Icon className="w-5 h-5" />
              </div>
              <p className="text-2xl font-bold text-white">{value.toLocaleString()}</p>
              <p className="text-sm text-surface-400">{label}</p>
            </div>
          );
          return href ? <Link key={label} href={href}>{Card}</Link> : <div key={label}>{Card}</div>;
        })}
      </div>

      {/* Recent signups */}
      <div className="bg-surface-900 border border-surface-800 rounded-2xl">
        <div className="p-4 border-b border-surface-800 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">Recent Signups</h2>
          <Link href="/admin/users" className="text-xs text-brand-400 hover:text-brand-300">View all</Link>
        </div>
        <div className="divide-y divide-surface-800">
          {recentUsers?.map((u: any) => (
            <div key={u.id} className="px-4 py-3 flex items-center gap-3">
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white">{u.full_name}</p>
                <p className="text-xs text-surface-500">{u.email}</p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {u.is_driver && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-brand-500/10 text-brand-400">
                    Driver
                  </span>
                )}
                {u.is_verified && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-green-500/10 text-green-400">
                    Verified
                  </span>
                )}
              </div>
            </div>
          ))}
          {(!recentUsers || recentUsers.length === 0) && (
            <div className="px-4 py-8 text-center text-surface-500 text-sm">No users yet</div>
          )}
        </div>
      </div>
    </div>
  );
}
