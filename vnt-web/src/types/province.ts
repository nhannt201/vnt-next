import type {
  Document,
  DocumentResponse,
  DocumentResponseCollection,
} from './strapi';
import type { CountryDocument } from './country';
import type { MediaFile } from './media';

// Province specific interfaces - extends Strapi Document
export interface ProvinceDocument extends Document {
  name: string;
  country: CountryDocument | string; // Relation to Country
  is_active: boolean;
  description?: string;
  images?: MediaFile[];
}

// Use the base types directly
export type ProvinceListResponse = DocumentResponseCollection<ProvinceDocument>;
export type ProvinceResponse = DocumentResponse<ProvinceDocument>;

// Form data interfaces for creating/updating provinces
export interface CreateProvinceData {
  name: string;
  country: string; // Country documentId
  is_active?: boolean;
  description?: string;
  images?: number[]; // Array of media file IDs
}

// Use Partial directly
export type UpdateProvinceData = Partial<CreateProvinceData>;

// Filter and query interfaces
export interface ProvinceFilters {
  country?: string;
  is_active?: boolean;
  search?: string;
}

export interface ProvinceQueryParams {
  page?: number;
  pageSize?: number;
  sort?: string;
  filters?: ProvinceFilters;
}
