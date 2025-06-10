import type {
  Document,
  DocumentResponse,
  DocumentResponseCollection,
} from './strapi';
import type { CountryDocument } from './country';
import type { MediaFile } from './media';

export type ContinentEnum =
  | 'africa'
  | 'antarctica'
  | 'asia'
  | 'europe'
  | 'north-america'
  | 'oceania'
  | 'south-america';

// Airline specific interfaces - extends Strapi Document
export interface AirlineDocument extends Document {
  name: string;
  short_name: string;
  continent: ContinentEnum;
  country: CountryDocument | string; // Relation to Country
  is_active: boolean;
  description?: string;
  logo?: MediaFile;
  images?: MediaFile[];
}

// Use the base types directly
export type AirlineListResponse = DocumentResponseCollection<AirlineDocument>;
export type AirlineResponse = DocumentResponse<AirlineDocument>;

// Form data interfaces for creating/updating airlines
export interface CreateAirlineData {
  name: string;
  short_name: string;
  continent: ContinentEnum;
  country: string; // Country documentId
  is_active?: boolean;
  description?: string;
  logo?: number; // Media file ID for logo
  images?: number[]; // Array of media file IDs
}

// Use Partial directly
export type UpdateAirlineData = Partial<CreateAirlineData>;

// Filter and query interfaces
export interface AirlineFilters {
  continent?: ContinentEnum;
  country?: string;
  is_active?: boolean;
  search?: string;
}

export interface AirlineQueryParams {
  page?: number;
  pageSize?: number;
  sort?: string;
  filters?: AirlineFilters;
}
