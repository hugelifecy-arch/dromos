'use client';

import { useCallback, useEffect, useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { useRouter } from 'next/navigation';
import { Check } from 'lucide-react';
import { CALLBACK_FORM_TEXTS } from '@/lib/content/callback-form';
import { deleteCallback, isLate, listCallbacks, setCalled, type CallbackEntry } from '@/lib/services/callback/office';
import { createClient } from '@/lib/supabase-browser';

const { districts, sides, languages, sources } = CALLBACK_FORM_TEXTS.en;
// 44 px high, so that a thumb hits them.
const BUTTON = 'inline-flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-xl transition-colors';

export default function CallbacksPage() {
  const supabase = createClient();
  const router = useRouter();
  const [entries, setEntries] = useState<CallbackEntry[] | 'loading' | 'failed'>('loading');

  const load = useCallback(async () => {
    setEntries('loading');
    try {
      setEntries(await listCallbacks(supabase));
    } catch (error) {
      console.error('The list of numbers could not be loaded:', error);
      setEntries('failed');
    }
  }, [supabase]);

  useEffect(() => {
    load();
  }, [load]);

  // The row as the database has it now, or null when it is deleted. It keeps its place until the list is loaded again.
  const change = (id: string, changed: CallbackEntry | null) => {
    setEntries((list) =>
      typeof list === 'string' ? list : list.flatMap((entry) => (entry.id === id ? changed ?? [] : entry)),
    );
    router.refresh();
  };

  // The dashboard counts again after every change. A quick step back would stop that, so it also counts when the list
  // is left.
  useEffect(() => () => router.refresh(), [router]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-white mb-6">Call back</h1>
      {entries === 'loading' ? (
        <p className="text-surface-400">Loading...</p>
      ) : entries === 'failed' ? (
        // A browser that translates the page moves every text, and React does not find it again. With the key it
        // replaces the whole line.
        <p key="failed" className="text-surface-300">
          The list could not be loaded.{' '}
          <button onClick={load} className="py-3 text-brand-400 hover:text-brand-300 underline">Try again.</button>
        </p>
      ) : entries.length === 0 ? (
        <p className="text-surface-400">No numbers yet.</p>
      ) : (
        <ul className="max-w-2xl space-y-3">
          {entries.map((entry) => (
            <Entry key={entry.id} entry={entry} onChange={(changed) => change(entry.id, changed)} />
          ))}
        </ul>
      )}
    </div>
  );
}

function Entry({ entry, onChange }: { entry: CallbackEntry; onChange: (changed: CallbackEntry | null) => void }) {
  const supabase = createClient();
  const [state, setState] = useState<'ready' | 'busy' | 'failed'>('ready');
  const called = entry.called_at !== null;

  // The row changes only after the database has changed it
  async function run(request: () => Promise<CallbackEntry | void>) {
    if (state === 'busy') return;
    setState('busy');
    try {
      onChange((await request()) ?? null);
      setState('ready');
    } catch (error) {
      console.error('The number could not be changed:', error);
      setState('failed');
    }
  }

  return (
    <li className={`bg-surface-900 border border-surface-800 rounded-2xl p-4 text-sm text-surface-300 ${state === 'busy' ? 'opacity-50' : ''}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="min-w-0 text-base font-medium text-white break-words">{entry.name}</h2>
        {isLate(entry, new Date()) && (
          <span className="px-2 py-0.5 rounded-full text-xs bg-red-500/10 text-red-400">Waiting for more than 2 days</span>
        )}
      </div>
      <a href={`tel:${entry.phone}`} className="inline-block max-w-full py-3 text-lg text-brand-400 hover:text-brand-300 underline break-words">
        {entry.phone}
      </a>
      <p>{districts[entry.district]}. {sides[entry.side]}.</p>
      <p>Language: {languages[entry.language]}</p>
      {entry.source && <p>Heard of Dromos: {sources[entry.source]}</p>}
      <p className="mt-1 text-surface-400">{formatDistanceToNow(new Date(entry.created_at), { addSuffix: true })}</p>

      <div className="flex flex-wrap gap-2 mt-3">
        <button
          aria-pressed={called}
          onClick={() => run(() => setCalled(supabase, entry.id, !called))}
          className={`${BUTTON} ${called ? 'bg-green-500/20 text-green-400' : 'bg-surface-800 hover:bg-surface-700 text-white'}`}
        >
          {called && <Check className="w-4 h-4" />}
          {/* In a <span>, so that React finds the place for the mark on a translated page too */}
          <span>Called</span>
        </button>
        <button
          onClick={() => confirm(`Delete the number of ${entry.name}?`) && run(() => deleteCallback(supabase, entry.id))}
          className={`${BUTTON} bg-surface-800 hover:bg-surface-700 text-red-400`}
        >
          Delete
        </button>
      </div>
      {state === 'failed' && <p role="alert" className="mt-3 text-red-400">That did not work. Try again.</p>}
    </li>
  );
}
