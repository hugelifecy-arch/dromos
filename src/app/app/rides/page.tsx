'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase-browser';
import { Bell, Clock } from 'lucide-react';
import LegCard from '@/components/ui/LegCard';
import { isOn } from '@/lib/config/features';
import { ROUTES } from '@/lib/constants';
import { useRealtimeLegs } from '@/lib/hooks/useRealtimeLegs';
import { listOpenLegs, NO_FILTERS, type LegFilters, type OpenLeg } from '@/lib/services/legs/list';

interface Answer {
  legs: OpenLeg[];
  filtered: boolean;
}

const FIELD =
  'flex-1 bg-surface-800 border border-surface-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-surface-400 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all';
const CHOICE = `${FIELD} appearance-none bg-no-repeat cursor-pointer`;
const CHOICE_ARROW = {
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%236b7280' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
  backgroundPosition: 'right 8px center',
  paddingRight: '24px',
};
const BUTTON =
  'mt-4 px-5 py-2.5 bg-surface-800 hover:bg-surface-700 text-surface-300 font-medium rounded-xl transition-colors text-sm';

const isFiltered = ({ from, to, date, legType }: LegFilters) =>
  Boolean(from.trim() || to.trim() || date || legType !== 'all');

export default function RidesPage() {
  const supabase = createClient();
  const [filters, setFilters] = useState(NO_FILTERS);
  // Once there is a list, it stays on the screen until the answer to a newer request is there
  const [answer, setAnswer] = useState<Answer | 'loading' | 'failed'>('loading');
  const [round, setRound] = useState(0);
  // The first request goes out at once, every later one waits until the typing stops
  const delay = useRef(0);
  const refresh = useRef(() => {});

  useEffect(() => {
    let outdated = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let asked = 0;
    let shown = 0;

    const load = async () => {
      timer = undefined;
      const number = ++asked;
      // A slow answer can come after the answer to a newer request, then it is too old
      const show = (next: Answer | 'failed') => {
        if (outdated || number < shown) return;
        shown = number;
        setAnswer(next);
      };
      try {
        const legs = await listOpenLegs(supabase, filters, new Date());
        show({ legs, filtered: isFiltered(filters) });
      } catch (error) {
        if (outdated) return;
        console.error('The list of legs could not be loaded:', error);
        // A list for these filters stays on the screen while a newer request waits or is on its way: that one decides
        if (shown && (timer || number < asked)) return;
        show('failed');
      }
    };

    // A request that still waits will see the newest change too, so it is not put off
    refresh.current = () => {
      timer ??= setTimeout(load, delay.current);
    };
    refresh.current();
    delay.current = 500;

    return () => {
      outdated = true;
      clearTimeout(timer);
    };
  }, [supabase, filters, round]);

  // Real-time: refresh list when legs change. The effect does not start again, so an answer on its way still counts
  useRealtimeLegs(useCallback(() => refresh.current(), []));

  const handleFilterChange = (key: keyof LegFilters, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setAnswer('loading');
    setFilters((prev) => ({ ...NO_FILTERS, sort: prev.sort }));
  };

  const tryAgain = () => {
    setAnswer('loading');
    setRound((n) => n + 1);
  };

  const count = typeof answer === 'string' ? 0 : answer.legs.length;
  const status =
    answer === 'loading'
      ? 'Loading available legs...'
      : answer === 'failed'
      ? 'The list could not be loaded'
      : count > 0
      ? `${count} leg${count !== 1 ? 's' : ''} available`
      : answer.filtered
      ? 'No leg matches your filters'
      : 'No open legs right now';

  return (
    <div className="max-w-lg mx-auto">
      {/* Header */}
      <header className="sticky top-0 bg-surface-950/80 backdrop-blur-xl border-b border-surface-800 px-4 py-3 z-40">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-white">Available Legs</h1>
            {/* Always in place, so that a screen reader says every change. Only the number of legs is visible here,
                the other sentences stand below in the place of the list */}
            <p role="status" className={count > 0 ? 'text-xs text-surface-400 mt-1' : 'sr-only'}>{status}</p>
          </div>
          <Link href={ROUTES.notifications} aria-label="Notifications" className="p-1.5 text-surface-400 hover:text-white transition-colors relative">
            <Bell className="w-5 h-5" />
          </Link>
        </div>
      </header>

      {/* Filter Bar */}
      <div className="bg-surface-900 border-b border-surface-800 p-4 space-y-2">
        {/* From & To inputs */}
        <div className="flex gap-2">
          <input
            type="text"
            aria-label="From"
            placeholder="From..."
            value={filters.from}
            onChange={(e) => handleFilterChange('from', e.target.value)}
            className={`${FIELD} min-w-0`}
          />
          <input
            type="text"
            aria-label="To"
            placeholder="To..."
            value={filters.to}
            onChange={(e) => handleFilterChange('to', e.target.value)}
            className={`${FIELD} min-w-0`}
          />
        </div>

        {/* Date and leg type side by side while there is room for both, sorting below them */}
        <div className="flex flex-wrap gap-2">
          <input
            type="date"
            aria-label="Date"
            max="9999-12-31"
            value={filters.date}
            onChange={(e) => handleFilterChange('date', e.target.value)}
            className={`${FIELD} min-w-[8.5rem] appearance-none`}
          />
          <select
            aria-label="Leg type"
            value={filters.legType}
            onChange={(e) => handleFilterChange('legType', e.target.value)}
            className={`${CHOICE} min-w-[8.5rem]`}
            style={CHOICE_ARROW}
          >
            <option value="all">All</option>
            <option value="airport">Airport</option>
            <option value="long_distance">Long Distance</option>
            <option value="standard">Standard</option>
            <option value="repositioning">Repositioning</option>
          </select>
          <select
            aria-label="Sort by"
            value={filters.sort}
            onChange={(e) => handleFilterChange('sort', e.target.value)}
            className={`${CHOICE} basis-full`}
            style={CHOICE_ARROW}
          >
            <option value="soonest">Soonest departure</option>
            <option value="latest">Latest posted</option>
            <option value="lowest-price">Lowest price</option>
            <option value="highest-price">Highest price</option>
          </select>
        </div>
      </div>

      {!isOn('jobDetails') && (
        <p className="px-4 pt-4 text-xs text-surface-400">
          You can see open legs and post your own. Taking a leg in the app is not open yet.
        </p>
      )}

      {/* Leg Cards List */}
      {answer === 'loading' ? (
        <div className="p-8 text-center text-surface-400">
          <Clock className="w-12 h-12 mx-auto mb-3 opacity-50 animate-spin" />
          <p className="text-sm">{status}</p>
        </div>
      ) : answer === 'failed' ? (
        <div className="p-8 text-center">
          <p className="text-lg text-white mb-1">{status}</p>
          <p className="text-sm text-surface-400">Check your connection and try again.</p>
          <button onClick={tryAgain} className={BUTTON}>
            Try again
          </button>
        </div>
      ) : answer.legs.length > 0 ? (
        <div className="p-4 space-y-3">
          {answer.legs.map((leg) => (
            <LegCard key={leg.id} leg={leg} />
          ))}
        </div>
      ) : answer.filtered ? (
        <div className="p-8 text-center">
          <p className="text-lg text-white mb-1">{status}</p>
          <button onClick={clearFilters} className={BUTTON}>
            Clear filters
          </button>
        </div>
      ) : (
        <div className="p-8 text-center">
          <p className="text-lg text-white mb-1">{status}</p>
          <Link href={`${ROUTES.post}?tab=leg`} prefetch className="inline-block py-2 text-sm text-brand-400 hover:underline">
            Do you drive back empty? Post your leg.
          </Link>
        </div>
      )}
    </div>
  );
}
