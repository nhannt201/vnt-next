// Template-specific airport interfaces that work with our AdminAirportsTemplate
import type { MediaFile } from './media';

export interface Airport {
  id: string;
  name: string;
  code: string;
  country: {
    id: string;
    name: string;
    code: string;
    continent: string;
  };
  province: {
    id: string;
    name: string;
  };
  description?: string;
  status: 'active' | 'inactive';
  images?: MediaFile[];
}

export interface CreateAirportDto {
  name: string;
  code: string;
  country: string; // Country ID
  province: string; // Province ID
  description?: string;
  status: 'active' | 'inactive';
  images?: number[]; // Array of media file IDs
}

export interface UpdateAirportDto {
  name?: string;
  code?: string;
  country?: string;
  province?: string;
  description?: string;
  status?: 'active' | 'inactive';
  images?: number[]; // Array of media file IDs
}
