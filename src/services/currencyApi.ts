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

  return useQuery({
    queryKey: ['currency', base, cacheKey],
    queryFn: async () => {
      const response = await fetchCurrencyRates({base, symbols});
      upsertCurrencyRates(base, response.rates);
      return response;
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
    staleTime: 1000 * 60 * 30,
    gcTime: 1000 * 60 * 60 * 6,
    retry: 1,
  });
};
