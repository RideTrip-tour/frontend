export interface Accommodation {
  id: string;
  name: string;
  /** A package may include a stay without quoting a separate nightly rate. */
  pricePerNight: number | null;
  accommodationType?: string;
  minRating?: number;
  rating?: number;
  provider?: string;
  providerPhone?: string;
  checkInTime?: string;
  checkOutTime?: string;
  bookingNumber?: string;
  bookingUrl?: string;
}

export interface AccommodationOption extends Accommodation {
  offerPrice?: { value: number; currency?: string };
  location: string;
  image?: string;
  imageAlt: string;
  reviews: number;
  locations: string[];
  amenities: string[];
  expandedFilters: string[];
  badges: string[];
}
