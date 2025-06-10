// Template-specific airline interfaces that work with our AdminAirlinesTemplate
import type { MediaFile } from './media';
import type { ContinentEnum } from './airline';

export type AirlineStatus = 'active' | 'inactive' | 'pending';

export interface Airline {
  id: string;
  name: string;
  shortName: string;
  continent: ContinentEnum;
  country: {
    id: string;
    name: string;
    code: string;
  };
  description?: string;
  status: AirlineStatus;
  logo?: MediaFile;
  images?: MediaFile[];
  createdAt: string;
  updatedAt: string;
}

// Table-specific interface with flattened data
export interface AirlineTableData {
  id: string;
  name: string;
  shortName: string;
  continent: string;
  countryName: string;
  description?: string;
  status: AirlineStatus;
  logo?: string; // URL to logo image
  updatedAt: string;
}

export interface CreateAirlineDto {
  name: string;
  shortName: string;
  continent: ContinentEnum;
  country: string; // Country ID
  description?: string;
  status: AirlineStatus;
  logo?: number; // Media file ID for logo
  images?: number[]; // Array of media file IDs
}

export interface UpdateAirlineDto {
  name?: string;
  shortName?: string;
  continent?: ContinentEnum;
  country?: string;
  description?: string;
  status?: AirlineStatus;
  logo?: number; // Media file ID for logo
  images?: number[]; // Array of media file IDs
}
