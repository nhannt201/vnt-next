import type { ContinentValue } from '@/constants/continents';
import type {
  Document,
  DocumentResponse,
  DocumentResponseCollection,
} from './strapi';
import type { MediaFile } from './media';
import { AirlineDocument } from './airline';

// Country specific interfaces - extends Strapi Document
export interface CountryDocument extends Document {
  name: string;
  code: string; // ISO 3166-1 alpha-2 code (e.g., "VN", "US")
  continent: ContinentValue;
  is_active: boolean;
  description?: string;
  images?: MediaFile[];
  airlines?: AirlineDocument[];
}

// Use the base types directly instead of empty interfaces
export type CountryListResponse = DocumentResponseCollection<CountryDocument>;
export type CountryResponse = DocumentResponse<CountryDocument>;

// Form data interfaces for creating/updating countries
export interface CreateCountryData {
  name: string;
  code: string;
  continent: ContinentValue;
  is_active?: boolean;
  description?: string;
  images?: number[]; // Array of media file IDs
}

// Use Partial directly instead of creating empty interface
export type UpdateCountryData = Partial<CreateCountryData>;

// Filter and query interfaces
export interface CountryFilters {
  continent?: ContinentValue;
  is_active?: boolean;
  search?: string;
}

export interface CountryQueryParams {
  page?: number;
  pageSize?: number;
  sort?: string;
  filters?: CountryFilters;
}
