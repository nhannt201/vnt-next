import type { ContinentValue } from '@/constants/continents';
import type { MediaFile } from './media';

// Template-specific country interfaces that work with our AdminCountriesTemplate
export interface Country {
  id: string;
  name: string;
  code: string;
  continent: ContinentValue;
  description?: string;
  status: 'active' | 'inactive';
  images?: MediaFile[];
}

export interface CreateCountryDto {
  name: string;
  code: string;
  continent: ContinentValue;
  description?: string;
  status: 'active' | 'inactive';
  images?: number[]; // Array of media file IDs
}

export interface UpdateCountryDto {
  name?: string;
  code?: string;
  continent?: ContinentValue;
  description?: string;
  status?: 'active' | 'inactive';
  images?: number[]; // Array of media file IDs
}
