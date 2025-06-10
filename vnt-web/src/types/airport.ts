import type {
  Document,
  DocumentResponse,
  DocumentResponseCollection,
} from './strapi';
import type { CountryDocument } from './country';
import type { ProvinceDocument } from './province';
import type { MediaFile } from './media';

// Airport specific interfaces - extends Strapi Document
export interface AirportDocument extends Document {
  name: string;
  code: string;
  country: CountryDocument | string; // Relation to Country
  province: ProvinceDocument | string; // Relation to Province
  is_active: boolean;
  description?: string;
  images?: MediaFile[];
}

// Use the base types directly
export type AirportListResponse = DocumentResponseCollection<AirportDocument>;
export type AirportResponse = DocumentResponse<AirportDocument>;

// Form data interfaces for creating/updating airports
export interface CreateAirportData {
  name: string;
  code: string;
  country: string; // Country documentId
  province: string; // Province documentId
  is_active?: boolean;
  description?: string;
  images?: number[]; // Array of media file IDs
}

// Use Partial directly
export type UpdateAirportData = Partial<CreateAirportData>;

// Filter and query interfaces
export interface AirportFilters {
  country?: string;
  province?: string;
  is_active?: boolean;
  search?: string;
}

export interface AirportQueryParams {
  page?: number;
  pageSize?: number;
  sort?: string;
  filters?: AirportFilters;
}
