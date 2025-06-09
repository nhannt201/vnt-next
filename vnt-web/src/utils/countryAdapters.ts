import {
  Country,
  CreateCountryDto,
  UpdateCountryDto,
} from '../types/countryTemplate';
import {
  CountryDocument,
  CreateCountryData,
  UpdateCountryData,
} from '../types/country';

// Convert CountryDocument from Strapi to Country interface expected by template
export function adaptCountryDocumentToCountry(doc: CountryDocument): Country {
  return {
    id: doc.documentId,
    name: doc.name,
    code: doc.code,
    continent: doc.continent,
    description: doc.description || undefined,
    status: doc.is_active ? 'active' : 'inactive',
    images: doc.images || [],
  };
}

// Convert CreateCountryDto to CreateCountryData
export function adaptCreateCountryDto(
  dto: CreateCountryDto
): CreateCountryData {
  return {
    name: dto.name,
    code: dto.code,
    continent: dto.continent,
    is_active: dto.status === 'active',
    description: dto.description,
    images: dto.images,
  };
}

// Convert UpdateCountryDto to UpdateCountryData
export function adaptUpdateCountryDto(
  dto: UpdateCountryDto
): UpdateCountryData {
  const result: UpdateCountryData = {};

  if (dto.name !== undefined) {
    result.name = dto.name;
  }

  if (dto.code !== undefined) {
    result.code = dto.code;
  }

  if (dto.continent !== undefined) {
    result.continent = dto.continent;
  }

  if (dto.status !== undefined) {
    result.is_active = dto.status === 'active';
  }
  if (dto.description !== undefined) {
    result.description = dto.description;
  }

  if (dto.images !== undefined) {
    result.images = dto.images;
  }

  return result;
}
