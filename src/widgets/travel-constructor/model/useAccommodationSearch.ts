import { useEffect, useState } from 'react';

import { searchAccommodations, type AccommodationOption } from '@/entities/accommodation';
import { handleApiError } from '@/shared/api/errors';
import { getSessionVersion } from '@/shared/api/sessionEvents';
import { useAuthStore } from '@/store';

interface AccommodationSearchOptions {
  enabled: boolean;
  destination?: string;
  departureDate: Date | null;
  returnDate: Date | null;
  adults: number;
}

export type AccommodationSearchState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; options: AccommodationOption[] };

type SearchResult = Extract<AccommodationSearchState, { status: 'success' | 'error' }> & {
  requestKey: string;
};

const PAGE_LIMIT = 20;

function formatApiDate(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function useAccommodationSearch({
  enabled,
  destination,
  departureDate,
  returnDate,
  adults,
}: AccommodationSearchOptions) {
  const [result, setResult] = useState<SearchResult>();
  const [retryCount, setRetryCount] = useState(0);
  const sessionVersion = useAuthStore(getSessionVersion);
  const isAuthenticated = useAuthStore((state) => state.isAuth);
  const destinationName = destination?.trim();

  // The mock search requires dates even when the trip dates are not selected yet.
  const checkin = departureDate ?? new Date();
  const checkout =
    returnDate && formatApiDate(returnDate) > formatApiDate(checkin)
      ? returnDate
      : new Date(checkin.getFullYear(), checkin.getMonth(), checkin.getDate() + 1);
  const checkinDate = formatApiDate(checkin);
  const checkoutDate = formatApiDate(checkout);
  const requestKey = JSON.stringify([
    destinationName,
    adults,
    checkinDate,
    checkoutDate,
    sessionVersion,
    retryCount,
  ]);
  const hasResult = result?.requestKey === requestKey;
  const state: AccommodationSearchState = !destinationName
    ? { status: 'idle' }
    : hasResult
      ? result
      : { status: 'loading' };

  useEffect(() => {
    if (!enabled || !destinationName || hasResult) return;

    const controller = new AbortController();
    // Let StrictMode finish its simulated effect cleanup before sending the request.
    const timer = window.setTimeout(() => {
      void searchAccommodations(
        {
          destination: destinationName,
          adults: Math.max(1, adults),
          checkin_date: checkinDate,
          checkout_date: checkoutDate,
          page_limit: PAGE_LIMIT,
          images_limit: 1,
        },
        controller.signal,
        { sessionVersion, skipSessionRefresh: !isAuthenticated },
      )
        .then((options) => {
          if (!controller.signal.aborted) setResult({ status: 'success', options, requestKey });
        })
        .catch((error: unknown) => {
          if (controller.signal.aborted) return;
          const apiError = handleApiError(error);
          const message =
            apiError.status === 429
              ? 'Слишком много запросов. Подождите немного и повторите поиск.'
              : 'Не удалось загрузить отели.';
          setResult({ status: 'error', message, requestKey });
        });
    }, 0);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [
    adults,
    checkinDate,
    checkoutDate,
    destinationName,
    enabled,
    hasResult,
    isAuthenticated,
    requestKey,
    sessionVersion,
  ]);

  return { state, retry: () => setRetryCount((count) => count + 1) };
}
