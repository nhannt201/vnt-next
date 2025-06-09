// Template-specific province interfaces that work with our AdminProvincesTemplate
import type { MediaFile } from './media';

export interface Province {
  id: string;
  name: string;
  country: {
    id: string;
    name: string;
    code: string;
  };
  description?: string;
  status: 'active' | 'inactive';
  images?: MediaFile[];
}

export interface CreateProvinceDto {
  name: string;
  country: string; // Country ID
  description?: string;
  status: 'active' | 'inactive';
  images?: number[]; // Array of media file IDs
}

export interface UpdateProvinceDto {
  name?: string;
  country?: string;
  description?: string;
  status?: 'active' | 'inactive';
  images?: number[]; // Array of media file IDs
}
