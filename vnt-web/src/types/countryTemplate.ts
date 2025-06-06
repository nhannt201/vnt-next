import type { ContinentValue } from '@/constants/continents';

// Template-specific country interfaces that work with our AdminCountriesTemplate
export interface Country {
  id: string;
  name: string;
  code: string;
  continent: ContinentValue;
  description?: string;
  status: 'active' | 'inactive';
}

export interface CreateCountryDto {
  name: string;
  code: string;
  continent: ContinentValue;
  description?: string;
  status: 'active' | 'inactive';
}

export interface UpdateCountryDto {
  name?: string;
  code?: string;
  continent?: ContinentValue;
  description?: string;
  status?: 'active' | 'inactive';
}
