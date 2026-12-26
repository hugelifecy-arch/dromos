import type { SupabaseClient } from '@supabase/supabase-js';
import type { EmptyLeg } from '@/lib/types/empty-leg';

export interface LegFilters {
  from: string;
  to: string;
  /** A day as the date field gives it, like "2027-03-28", or empty. */
  date: string;
  legType: 'all' | 'airport' | 'long_distance' | 'standard' | 'repositioning';
  sort: 'soonest' | 'latest' | 'lowest-price' | 'highest-price';
}

export const NO_FILTERS: LegFilters = { from: '', to: '', date: '', legType: 'all', sort: 'soonest' };

/** A leg as the card in the list shows it. */
export interface OpenLeg
  extends Pick<
    EmptyLeg,
    | 'id'
    | 'origin'
    | 'destination'
    | 'departure_datetime'
    | 'is_time_flexible'
    | 'leg_type'
    | 'passenger_capacity'
    | 'luggage_capacity'
    | 'asking_price'
    | 'has_passenger'
  > {
  seller: {
    full_name: string;
    avatar_url: string | null;
    is_verified: boolean;
    rating_avg: number;
  };
}

const ORDER: Record<LegFilters['sort'], { column: string; ascending: boolean }> = {
  soonest: { column: 'departure_datetime', ascending: true },
  latest: { column: 'created_at', ascending: false },
  'lowest-price': { column: 'asking_price', ascending: true },
  'highest-price': { column: 'asking_price', ascending: false },
};

// Every character stands for itself. `ilike` cannot do that: the data interface reads each "*" in it as "anything".
const asWritten = (text: string) => text.replace(/[\\^$.|?*+()[\]{}]/g, '\\$&');

/**
 * The open legs that still lie ahead, each with its seller. Throws when the legs cannot be loaded.
 * When only the names cannot be loaded, every seller is called "Driver".
 */
export async function listOpenLegs(supabase: SupabaseClient, filters: LegFilters, now: Date): Promise<OpenLeg[]> {
  const { column, ascending } = ORDER[filters.sort];
  let query = supabase
    .from('empty_legs')
    // Only what the card shows. Nothing about the passenger, and no notes.
    .select(
      'id, seller_id, origin, destination, departure_datetime, is_time_flexible, leg_type, passenger_capacity, luggage_capacity, asking_price, has_passenger',
    )
    .eq('status', 'open')
    .gt('departure_datetime', now.toISOString())
    .order(column, { ascending });

  const from = filters.from.trim();
  const to = filters.to.trim();
  if (from) query = query.regexIMatch('origin', asWritten(from));
  if (to) query = query.regexIMatch('destination', asWritten(to));

  if (filters.date) {
    // Midnight to midnight on the clock of the phone, so 23 or 25 hours on a day on which the clock changes
    const start = new Date(`${filters.date}T00:00`);
    const end = new Date(start);
    end.setDate(end.getDate() + 1);
    query = query.gte('departure_datetime', start.toISOString()).lt('departure_datetime', end.toISOString());
  }

  if (filters.legType === 'airport') {
    query = query.in('leg_type', ['airport_inbound', 'airport_outbound']);
  } else if (filters.legType !== 'all') {
    query = query.eq('leg_type', filters.legType);
  }

  const { data: legs } = await query.throwOnError();
  if (legs.length === 0) return [];

  // The legs are there, so they do not wait long for the names: one try, three seconds at most.
  // Older phones do not know AbortSignal.timeout.
  const limit = new AbortController();
  const timer = setTimeout(() => limit.abort(), 3000);
  const { data: sellers, error } = await supabase
    .from('profiles')
    .select('id, full_name, avatar_url, is_verified, rating_avg')
    .in('id', Array.from(new Set(legs.map((leg) => leg.seller_id))))
    .retry(false)
    .abortSignal(limit.signal);
  clearTimeout(timer);
  if (error) console.error('The names of the sellers could not be loaded:', error);

  return legs.map(({ seller_id, ...leg }) => {
    const seller = sellers?.find(({ id }) => id === seller_id);
    return {
      ...leg,
      seller: {
        full_name: seller?.full_name || 'Driver',
        avatar_url: seller?.avatar_url ?? null,
        is_verified: seller?.is_verified ?? false,
        rating_avg: seller?.rating_avg ?? 0,
      },
    };
  });
}
