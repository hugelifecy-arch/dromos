import type { Metadata } from 'next';
import BottomNav from '@/components/ui/BottomNav';
import ReloadAfterSignOut from '@/components/ui/ReloadAfterSignOut';
import { ToastProvider } from '@/components/ui/Toast';

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function AppLayout({ children }: { children: React.ReactNode }) {
  // The div is the outer one: with the provider around it the page sometimes did not match the HTML of the
  // server while it started (React error 418)
  return (
    <div className="min-h-screen bg-surface-950 pb-20">
      <ToastProvider>
        {children}
        <BottomNav />
        <ReloadAfterSignOut />
      </ToastProvider>
    </div>
  );
}
