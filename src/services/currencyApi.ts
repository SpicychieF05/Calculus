import axios from 'axios';
import {useMemo} from 'react';
import {useQuery} from '@tanstack/react-query';

import {useAppStore} from '@store/useAppStore';

const BASE_URL = 'https://api.exchangerate.host/latest';

export type CurrencyResponse = {
  base: string;
  rates: Record<string, number>;
  date: string;
};

type FetchArgs = {
  base: string;
  symbols: string[];
};

export const fetchCurrencyRates = async ({base, symbols}: FetchArgs): Promise<CurrencyResponse> => {
  const parts = [`base=${encodeURIComponent(base)}`];
  if (symbols.length > 0) {
    parts.push(`symbols=${encodeURIComponent(symbols.join(','))}`);
  }

  const {data} = await axios.get<CurrencyResponse>(`${BASE_URL}?${parts.join('&')}`);
  return data;
};

export const useCurrencyRates = (base: string, symbols: string[]) => {
  const {currencyCache, upsertCurrencyRates} = useAppStore();

  const cacheKey = useMemo(() => symbols.slice().sort().join(','), [symbols]);
  const cached = currencyCache[base];

  // Check if cached data exists and is recent (within 24 hours for offline fallback)
  const hasFreshCache = useMemo(() => {
    if (!cached) {
      return false;
    }
    const cacheAge = Date.now() - cached.timestamp;
    const maxOfflineCacheAge = 1000 * 60 * 60 * 24; // 24 hours
    return cacheAge < maxOfflineCacheAge;
  }, [cached]);

  return useQuery({
    queryKey: ['currency', base, cacheKey],
    queryFn: async () => {
      try {
        const response = await fetchCurrencyRates({base, symbols});
        upsertCurrencyRates(base, response.rates);
        return response;
      } catch (error) {
        // If network request fails and we have cached data, use it
        if (hasFreshCache && cached) {
          const subset: Record<string, number> = {};
          symbols.forEach(symbol => {
            if (cached.rates[symbol]) {
              subset[symbol] = cached.rates[symbol];
            }
          });
          
          if (Object.keys(subset).length > 0) {
            console.log('Using cached currency rates due to network error');
            return {
              base,
              rates: subset,
              date: new Date(cached.timestamp).toISOString(),
            } satisfies CurrencyResponse;
          }
        }
        // Re-throw error if no cache available
        throw error;
      }
    },
    initialData: () => {
      if (!cached) {
        return undefined;
      }
      const subset: Record<string, number> = {};
      symbols.forEach(symbol => {
        if (cached.rates[symbol]) {
          subset[symbol] = cached.rates[symbol];
        }
      });
      if (Object.keys(subset).length === 0) {
        return undefined;
      }
      return {
        base,
        rates: subset,
        date: new Date(cached.timestamp).toISOString(),
      } satisfies CurrencyResponse;
    },
    // Stale time: data is considered fresh for 30 minutes
    staleTime: 1000 * 60 * 30,
    // Garbage collection: keep data in cache for 6 hours
    gcTime: 1000 * 60 * 60 * 6,
    // Retry once on failure before using cache
    retry: 1,
    // Enable network-only mode with fallback to cache
    networkMode: 'offlineFirst',
    // Refetch on window focus if data is stale
    refetchOnWindowFocus: true,
    // Keep previous data while fetching new data
    placeholderData: (previousData) => previousData,
  });
};
