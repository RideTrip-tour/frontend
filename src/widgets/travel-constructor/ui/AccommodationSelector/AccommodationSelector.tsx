import { useMemo, useState } from 'react';

import type { Accommodation } from '@/entities/accommodation';
import { SearchInput } from '@/shared/ui/base/SearchInput';
import {
  MAX_PRICE,
  RATING_FILTERS,
  type RatingFilter,
} from '@/widgets/travel-constructor/config/accommodationFilters';
import type { AccommodationSearchState } from '@/widgets/travel-constructor/model/useAccommodationSearch';
import { AccommodationMapModal } from '@/widgets/travel-constructor/ui/AccommodationMapModal';

import { AccommodationFilters } from './AccommodationFilters';
import { AccommodationResults } from './AccommodationResults';

import styles from './AccommodationSelector.module.scss';

interface AccommodationSelectorProps {
  selectedAccommodationId: string | null;
  onSelect: (accommodation: Accommodation) => void;
  state: AccommodationSearchState;
  onRetry: () => void;
  isMapAvailable?: boolean;
  availabilityStatus?: 'available' | 'no-rooms';
}

function toggleValue(values: string[], value: string): string[] {
  return values.includes(value)
    ? values.filter((currentValue) => currentValue !== value)
    : [...values, value];
}

export function AccommodationSelector({
  selectedAccommodationId,
  onSelect,
  state,
  onRetry,
  isMapAvailable = true,
  availabilityStatus = 'available',
}: Readonly<AccommodationSelectorProps>) {
  const [searchQuery, setSearchQuery] = useState('');
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [locationFilters, setLocationFilters] = useState<string[]>([]);
  const [ratingFilter, setRatingFilter] = useState<RatingFilter>(RATING_FILTERS[0]);
  const [amenityFilters, setAmenityFilters] = useState<string[]>([]);
  const [expandedFilters, setExpandedFilters] = useState<string[]>([]);
  const [showAdditionalAmenities, setShowAdditionalAmenities] = useState(false);
  const [isMapOpen, setIsMapOpen] = useState(false);
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase('ru-RU');
  const hasNoAvailableRooms = availabilityStatus === 'no-rooms';
  const minRating =
    ratingFilter === RATING_FILTERS[0]
      ? undefined
      : Number.parseFloat(ratingFilter.replace(',', '.'));

  const filteredAccommodations = useMemo(() => {
    if (hasNoAvailableRooms || state.status !== 'success') {
      return [];
    }

    return state.options.filter((option) => {
      const matchesSearch =
        !normalizedQuery ||
        option.name.toLocaleLowerCase('ru-RU').includes(normalizedQuery) ||
        option.location.toLocaleLowerCase('ru-RU').includes(normalizedQuery);
      const price = option.offerPrice?.value ?? option.pricePerNight;
      const isRublePrice = !option.offerPrice || option.offerPrice.currency === 'RUB';
      const matchesPrice =
        (minPrice === 0 && maxPrice === MAX_PRICE) ||
        (price !== null &&
          isRublePrice &&
          price >= minPrice &&
          (maxPrice === MAX_PRICE || price <= maxPrice));
      const matchesLocation =
        locationFilters.length === 0 ||
        locationFilters.every((filter) => option.locations.includes(filter));
      const matchesAmenities =
        amenityFilters.length === 0 ||
        amenityFilters.every((filter) => option.amenities.includes(filter));
      const matchesExpandedFilters =
        expandedFilters.length === 0 ||
        expandedFilters.every((filter) => option.expandedFilters.includes(filter));
      const matchesRating =
        minRating === undefined || (option.rating !== undefined && option.rating >= minRating);

      return (
        matchesSearch &&
        matchesPrice &&
        matchesLocation &&
        matchesAmenities &&
        matchesExpandedFilters &&
        matchesRating
      );
    });
  }, [
    amenityFilters,
    expandedFilters,
    hasNoAvailableRooms,
    locationFilters,
    maxPrice,
    minPrice,
    minRating,
    normalizedQuery,
    state,
  ]);

  const selectAccommodation = (option: Accommodation) => {
    onSelect({
      ...option,
      minRating,
    });
  };

  return (
    <div className={styles.selector}>
      <SearchInput
        ariaLabel="Поиск места проживания"
        id="accommodation-search"
        name="accommodation-search"
        onChange={setSearchQuery}
        placeholder="Начните вводить название, а мы подскажем"
        value={searchQuery}
      />

      <AccommodationFilters
        accommodations={state.status === 'success' ? state.options : []}
        amenityFilters={amenityFilters}
        expandedFilters={expandedFilters}
        locationFilters={locationFilters}
        maxPrice={maxPrice}
        minPrice={minPrice}
        onAmenityToggle={(option) => setAmenityFilters((filters) => toggleValue(filters, option))}
        onExpandedFilterToggle={(option) =>
          setExpandedFilters((filters) => toggleValue(filters, option))
        }
        onLocationToggle={(option) => setLocationFilters((filters) => toggleValue(filters, option))}
        onMaxPriceChange={setMaxPrice}
        onMinPriceChange={setMinPrice}
        onRatingChange={setRatingFilter}
        onToggleAdditionalAmenities={() => setShowAdditionalAmenities((isShown) => !isShown)}
        ratingFilter={ratingFilter}
        showAdditionalAmenities={showAdditionalAmenities}
      />

      {state.status === 'idle' && <p role="status">Выберите направление поездки.</p>}
      {state.status === 'loading' && <p role="status">Загружаем отели…</p>}
      {state.status === 'error' && (
        <div className={styles.loadError}>
          <p role="alert">{state.message}</p>
          <button
            className={styles.moreButton}
            onClick={onRetry}
            type="button"
          >
            Повторить
          </button>
        </div>
      )}
      {state.status === 'success' && (
        <AccommodationResults
          accommodations={filteredAccommodations}
          hasNoAvailableRooms={hasNoAvailableRooms}
          onOpenMap={() => setIsMapOpen(true)}
          onSelect={selectAccommodation}
          selectedAccommodationId={selectedAccommodationId}
        />
      )}

      <AccommodationMapModal
        isMapAvailable={isMapAvailable}
        isOpen={isMapOpen}
        onClose={() => setIsMapOpen(false)}
      />
    </div>
  );
}
