import type { AccommodationOption } from '@/entities/accommodation/model/types';
import {
  accommodationsApi,
  accommodationsRequestOptions,
} from '@/shared/api/accommodations/accommodationsApi';
import type { SessionRequestOptions } from '@/shared/api/client';
import type {
  HotelImage,
  HotelSnippet,
  MealType,
  SearchApiAccommodationsSearchGetParams,
} from '@/shared/api/generated/accommodations/accommodations';
import { getSessionVersion } from '@/shared/api/sessionEvents';

type AccommodationSearchParams = Omit<SearchApiAccommodationsSearchGetParams, 'query'> & {
  destination?: string;
};

const MEAL_FILTER_LABELS: Partial<Record<MealType, string>> = {
  RO: 'Без питания',
  BB: 'Завтраки',
  HB: 'Завтраки и ужины',
  AI: 'Всё включено',
};

let lastRegion: { query: string; geoId: number; sessionVersion: number } | undefined;

async function getGeoId(
  query: string,
  signal?: AbortSignal,
  sessionOptions?: SessionRequestOptions,
): Promise<number | undefined> {
  const normalizedQuery = query.trim().toLocaleLowerCase('ru-RU');
  const sessionVersion = getSessionVersion();
  if (lastRegion?.query === normalizedQuery && lastRegion.sessionVersion === sessionVersion) {
    return lastRegion.geoId;
  }

  const { data } = await accommodationsApi.suggestApiAccommodationsSuggestGet(
    { query, region_limit: 5, hotel_limit: 1 },
    { ...accommodationsRequestOptions, ...sessionOptions, signal },
  );
  const regions = data.regions.filter(({ geo_id }) => Number.isInteger(geo_id) && geo_id > 0);
  const region =
    regions.find((item) => item.name.trim().toLocaleLowerCase('ru-RU') === normalizedQuery) ??
    regions[0];

  if (!region) return undefined;
  if (!signal?.aborted && sessionVersion === getSessionVersion()) {
    lastRegion = { query: normalizedQuery, geoId: region.geo_id, sessionVersion };
  }

  return region.geo_id;
}

function parseRating(rating: HotelSnippet['rating']): number | undefined {
  const normalizedRating = rating?.trim().replace(',', '.');

  if (!normalizedRating) return undefined;

  const value = Number(normalizedRating);
  return Number.isFinite(value) && value >= 0 && value <= 5 ? value : undefined;
}

function getImageUrl(images: HotelImage[] = []): string | undefined {
  for (const image of images) {
    let url = image.url_template.trim();
    const sizes = image.sizes
      .filter((item) => item.size.trim())
      .sort((first, second) => first.width * first.height - second.width * second.height);
    const size = sizes.find((item) => item.width >= 200 && item.height >= 200) ?? sizes.at(-1);

    if (size) {
      const sizeCode = encodeURIComponent(size.size.trim());
      url = url.replaceAll('%s', sizeCode).replaceAll('{size}', sizeCode);
    }

    if (url && !/%s|[{}]/.test(url)) {
      return url;
    }
  }

  return undefined;
}

function toAccommodationOption(hotel: HotelSnippet): AccommodationOption {
  const offer = hotel.top_offers?.find(
    ({ price }) => Number.isFinite(price.value) && price.value >= 0,
  );
  const meal = offer?.meal_type?.name.trim();
  const mealFilter = offer?.meal_type && MEAL_FILTER_LABELS[offer.meal_type.id];

  return {
    id: hotel.hotel_id,
    name: hotel.name,
    pricePerNight: null,
    offerPrice: offer?.price,
    location: [hotel.location.settlement.name, hotel.location.address].filter(Boolean).join(' · '),
    image: getImageUrl(hotel.images),
    imageAlt: hotel.name,
    rating: parseRating(hotel.rating),
    reviews: hotel.total_review_count,
    locations: [],
    amenities: [],
    expandedFilters: mealFilter ? [mealFilter] : [],
    badges: meal ? [meal] : [],
  };
}

export async function searchAccommodations(
  { destination, ...searchParams }: AccommodationSearchParams,
  signal?: AbortSignal,
  sessionOptions?: SessionRequestOptions,
): Promise<AccommodationOption[]> {
  if (searchParams.location_id == null && searchParams.geo_id == null) {
    const destinationName = destination?.trim();
    if (!destinationName) return [];

    searchParams.geo_id = await getGeoId(destinationName, signal, sessionOptions);
    if (searchParams.geo_id === undefined) return [];
  }

  const { data } = await accommodationsApi.searchApiAccommodationsSearchGet(searchParams, {
    ...accommodationsRequestOptions,
    ...sessionOptions,
    signal,
  });

  return data.hotel_snippets.map(toAccommodationOption);
}
