/** Internal contracts. These are NOT provider schemas; providers are normalised into them. */

export type ProviderId = 'flightlist' | 'serpapi' | 'fixture';

/** Integer minor units (cents) + explicit ISO currency. Never add different currencies. */
export interface Money {
  minor: number;
  currency: string;
}

/** SPEC §5 price status vocabulary. */
export type PriceStatus =
  | 'calendar_estimate'
  | 'search_observed'
  | 'recently_refreshed'
  | 'seller_options_observed'
  | 'checkout_user_confirmed'
  | 'stale'
  | 'unavailable'
  | 'unknown';

export type LegRole = 'baseline' | 'leg_a' | 'leg_b';

export interface LegQuery {
  role: LegRole;
  origins: string[];
  destinations: string[];
  dateFrom: string; // YYYY-MM-DD (local departure date)
  dateTo: string;
  adults: number;
  cabin: 'economy' | 'premium_economy' | 'business' | 'first';
  checkedBags: number;
  cabinBags: number;
  maxStops: number;
  maxDurationHours?: number;
  currency: string;
  locale: string;
  market: string;
  departTime?: 'morning' | 'afternoon' | 'evening' | 'night';
  noCache?: boolean;
}

export interface Segment {
  from: string;
  to: string;
  departLocal: string | null; // YYYY-MM-DDTHH:mm in the airport's local zone
  arriveLocal: string | null;
  flightNumber: string | null; // e.g. "MF 812"
  carrier: string | null;
}

export type BaggageStatus =
  | 'confirmed' // weight + price known for this exact offer
  | 'included_per_search_filter' // provider priced with N checked bags requested; weight not reported
  | 'seller_policy_observed' // seller/booking-options baggage text observed, not verified for weight
  | 'unknown';

export interface BaggageInfo {
  status: BaggageStatus;
  checkedBagsPriced: number; // bags the provider says are included in `price`
  weightKg: number | null;
  feeMinor: number | null; // extra fee beyond price, if known
  notes: string[];
}

export interface Link {
  label: string;
  url: string;
  kind: 'provider_results' | 'provider_booking' | 'seller' | 'airline';
}

export interface FlightQuote {
  id: string; // provider + fingerprint + price + observedAt
  fingerprint: string; // physical itinerary signature
  provider: ProviderId;
  synthetic: boolean;
  role: LegRole;
  origin: string;
  destination: string;
  departLocal: string | null;
  arriveLocal: string | null;
  departUtc: string | null;
  arriveUtc: string | null;
  durationMinutes: number | null;
  stops: number;
  via: { airport: string; layoverMinutes: number | null }[];
  segments: Segment[];
  carriers: string[];
  flightNumbers: string[];
  price: Money;
  baggage: BaggageInfo;
  selfTransfer: 'reported' | 'not_reported' | 'unknown';
  airportChangeWithinLeg: boolean;
  observedAt: string; // UTC ISO
  priceStatus: PriceStatus;
  links: Link[];
  providerRefs: { bookingToken?: string; searchId?: string };
  warnings: string[];
}

export interface CalendarQuote {
  provider: ProviderId;
  synthetic: boolean;
  role: LegRole;
  origin: string;
  destination: string;
  date: string;
  price: Money;
  lowPrice: boolean;
  observedAt: string;
  priceStatus: 'calendar_estimate';
}

export interface SellerQuote {
  provider: ProviderId;
  seller: string;
  price: Money | null;
  separateTickets: boolean;
  isAirline: boolean;
  baggageNotes: string[];
  observedAt: string;
  priceStatus: 'seller_options_observed';
}

export type SearchStatus =
  | 'ok'
  | 'no_results'
  | 'timeout'
  | 'invalid_response'
  | 'auth_failure'
  | 'quota_exhausted'
  | 'rate_limited'
  | 'rejected_input'
  | 'network_error'
  | 'error';

export interface SearchResult<T> {
  provider: ProviderId;
  engine: string;
  query: LegQuery | Record<string, unknown>;
  observedAt: string;
  status: SearchStatus;
  resultCount: number;
  totalAvailable: number | null;
  possibleTruncation: boolean;
  cache: 'hit' | 'miss' | 'unknown';
  metered: boolean;
  providerSearchId: string | null;
  errors: string[];
  observations: T[];
}

export interface FlightProvider {
  id: ProviderId;
  capabilities: { calendar: boolean; dateRange: boolean; baggageFilter: boolean; bookingOptions: boolean };
  searchItineraries(q: LegQuery): Promise<SearchResult<FlightQuote>>;
  searchCalendar?(q: LegQuery): Promise<SearchResult<CalendarQuote>>;
  getBookingOptions?(q: FlightQuote): Promise<SearchResult<SellerQuote>>;
  close?(): Promise<void>;
}

export interface CostLine {
  label: string;
  minor: number | null; // null = unknown
  kind: 'fare' | 'bag' | 'positioning' | 'lodging' | 'transport' | 'food' | 'airport_change';
  estimate: boolean;
}

export interface Combination {
  id: string;
  signature: string;
  origin: string;
  city: string;
  region: string;
  priority: number;
  legA: FlightQuote;
  legB: FlightQuote;
  nights: number;
  gapHours: number;
  airportChange: boolean;
  costs: CostLine[];
  airfareMinor: number;
  travelCostMinor: number; // airfare + required extras + positioning + lodging + transport (unknowns excluded, see costComplete)
  fullBudgetMinor: number; // travel cost + food + Tokyo transfer
  currency: string;
  costComplete: boolean;
  luggageComplete: boolean;
  flags: string[];
  freshnessAt: string; // older leg's observation
  status: PriceStatus;
  alternatives: { provider: ProviderId; airfareMinor: number; legAId: string; legBId: string }[];
  savingsVsBaselineMinor: number | null;
}

export interface Baseline {
  origin: string;
  quote: FlightQuote;
  travelCostMinor: number;
  costComplete: boolean;
  luggageComplete: boolean;
}
