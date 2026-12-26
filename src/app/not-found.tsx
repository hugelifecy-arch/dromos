import Link from 'next/link';
import { MapPinOff } from 'lucide-react';
import { AFTER_LOGIN } from '@/lib/constants';

// Also stands for everything that is switched off in src/lib/config/features.ts
export default function NotFound() {
  return (
    <div className="min-h-screen bg-surface-950 flex items-center justify-center px-4">
      <div className="text-center max-w-sm">
        <div className="w-16 h-16 rounded-2xl bg-surface-800 flex items-center justify-center mx-auto mb-4">
          <MapPinOff className="w-8 h-8 text-surface-500" />
        </div>
        <h2 className="text-xl font-bold text-white mb-2">Page not found</h2>
        <p className="text-sm text-surface-400 mb-2">
          This page does not exist, or it is not open yet.
        </p>
        <p lang="el" className="text-sm text-surface-400 mb-6">
          Η σελίδα δεν υπάρχει ή δεν έχει ανοίξει ακόμα.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white font-medium rounded-xl transition-colors"
          >
            Start page
          </Link>
          <Link
            href={AFTER_LOGIN}
            className="inline-flex items-center gap-2 px-6 py-3 bg-surface-800 hover:bg-surface-700 text-surface-300 font-medium rounded-xl transition-colors"
          >
            Open the app
          </Link>
        </div>
      </div>
    </div>
  );
}
