import type { Metadata } from 'next';
import Link from 'next/link';
import { AFTER_LOGIN, APP_NAME } from '@/lib/constants';
import { isOn } from '@/lib/config/features';
import ReloadAfterSignOut from '@/components/ui/ReloadAfterSignOut';
import { LayoutDashboard, Users, Car, CreditCard, BarChart3, ShieldCheck, Flag, Building2, Phone } from 'lucide-react';

export const metadata: Metadata = { robots: { index: false, follow: false } };

// "as const" keeps every address as it is written, so that the build can check it
const adminNav = [
  { href: '/admin' as const, icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/admin/users' as const, icon: Users, label: 'Users' },
  ...(isOn('callbackForm') ? [{ href: '/admin/callbacks' as const, icon: Phone, label: 'Call back' }] : []),
  ...(isOn('licenceApproval') ? [{ href: '/admin/verifications' as const, icon: ShieldCheck, label: 'Verifications' }] : []),
  ...(isOn('hotels') ? [{ href: '/admin/tenants' as const, icon: Building2, label: 'Tenants' }] : []),
  ...(isOn('oldTrips') ? [{ href: '/admin/rides' as const, icon: Car, label: 'Rides' }] : []),
  ...(isOn('reports') ? [{ href: '/admin/reports' as const, icon: Flag, label: 'Reports' }] : []),
  ...(isOn('paidPlans') ? [{ href: '/admin/subscriptions' as const, icon: CreditCard, label: 'Subscriptions' }] : []),
  ...(isOn('oldTrips') ? [{ href: '/admin/analytics' as const, icon: BarChart3, label: 'Analytics' }] : []),
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-surface-950 flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-surface-800 p-4 hidden md:block">
        <Link href="/admin" className="text-xl font-bold text-white mb-8 block">
          {APP_NAME} <span className="text-xs text-surface-500 font-normal">Admin</span>
        </Link>
        <nav className="space-y-1">
          {adminNav.map(({ href, icon: Icon, label }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 px-3 py-2 rounded-xl text-surface-400 hover:text-white hover:bg-surface-900 transition-colors text-sm"
            >
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          ))}
        </nav>
        <div className="mt-8 pt-4 border-t border-surface-800">
          <Link
            href={AFTER_LOGIN}
            className="text-xs text-surface-500 hover:text-surface-300 transition-colors"
          >
            &larr; Back to App
          </Link>
        </div>
      </aside>

      {/* Mobile nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-surface-950 border-t border-surface-800 z-50">
        <div className="flex overflow-x-auto no-scrollbar">
          {adminNav.map(({ href, icon: Icon, label }) => (
            <Link
              key={href}
              href={href}
              className="flex flex-col items-center gap-1 px-4 py-2 min-w-[72px] text-surface-400 hover:text-white"
            >
              <Icon className="w-4 h-4" />
              <span className="text-[10px]">{label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Main content */}
      <main className="flex-1 overflow-auto pb-16 md:pb-0">{children}</main>
      <ReloadAfterSignOut />
    </div>
  );
}
