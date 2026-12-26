'use client';

import { startTransition, useEffect } from 'react';
import { AlertTriangle, RefreshCw, Car } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AFTER_LOGIN } from '@/lib/constants';

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();

  useEffect(() => {
    console.error('App error:', error);
  }, [error]);

  // reset() alone would draw the failed answer of the server again
  function retry() {
    startTransition(() => {
      router.refresh();
      reset();
    });
  }

  return (
    <div className="max-w-lg mx-auto flex items-center justify-center min-h-[60vh] px-4">
      <div className="text-center">
        <div className="w-14 h-14 rounded-2xl bg-red-500/10 flex items-center justify-center mx-auto mb-4">
          <AlertTriangle className="w-7 h-7 text-red-400" />
        </div>
        <h2 className="text-lg font-bold text-white mb-2">Something went wrong</h2>
        <p className="text-sm text-surface-400 mb-6">
          Try again. If it happens again, open the list of legs.
        </p>
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={retry}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-medium rounded-xl transition-colors text-sm"
          >
            <RefreshCw className="w-4 h-4" />
            Retry
          </button>
          {/* When the list itself failed, its address is open already, so the link has to try again as well */}
          <Link
            href={AFTER_LOGIN}
            onClick={retry}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-surface-800 hover:bg-surface-700 text-surface-300 font-medium rounded-xl transition-colors text-sm"
          >
            <Car className="w-4 h-4" />
            Legs
          </Link>
        </div>
      </div>
    </div>
  );
}
