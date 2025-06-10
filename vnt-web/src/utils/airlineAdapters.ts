import type { AirlineDocument } from '@/types/airline';
import type {
  Airline,
  AirlineTableData,
  CreateAirlineDto,
  UpdateAirlineDto,
} from '@/types/airlineTemplate';
import type { CreateAirlineData, UpdateAirlineData } from '@/types/airline';

// Convert AirlineDocument from Strapi to Airline for template
export function adaptAirlineDocumentToAirline(
  airlineDoc: AirlineDocument
): Airline {
  // Handle country data safely
  let countryData = { id: '', name: '', code: '' };

  if (airlineDoc.country) {
    if (typeof airlineDoc.country === 'string') {
      countryData = { id: airlineDoc.country, name: '', code: '' };
    } else if (typeof airlineDoc.country === 'object') {
      countryData = {
        id: String(
          airlineDoc.country.documentId || airlineDoc.country.id || ''
        ),
        name: String(airlineDoc.country.name || ''),
        code: String(airlineDoc.country.code || ''),
      };
    }
  }
  return {
    id: airlineDoc.documentId,
    name: airlineDoc.name,
    shortName: airlineDoc.short_name,
    continent: airlineDoc.continent,
    country: countryData,
    description: airlineDoc.description,
    status: airlineDoc.is_active ? 'active' : 'inactive',
    logo: airlineDoc.logo,
    images: airlineDoc.images || [],
    createdAt: airlineDoc.createdAt,
    updatedAt: airlineDoc.updatedAt,
  };
}

// Convert Airline to AirlineTableData for table display
export function adaptAirlineToTableData(airline: Airline): AirlineTableData {
  return {
    id: parseInt(airline.id),
    name: airline.name,
    shortName: airline.shortName,
    continent: airline.continent,
    countryName: airline.country.name,
    description: airline.description,
    status: airline.status,
    logo: airline.logo?.url,
    updatedAt: airline.updatedAt,
  };
}

// Convert CreateAirlineDto from template to CreateAirlineData for Strapi
export function adaptCreateAirlineDto(
  dto: CreateAirlineDto
): CreateAirlineData {
  return {
    name: dto.name,
    short_name: dto.shortName,
    continent: dto.continent,
    country: dto.country,
    is_active: dto.status === 'active',
    description: dto.description,
    logo: dto.logo,
    images: dto.images,
  };
}

// Convert UpdateAirlineDto from template to UpdateAirlineData for Strapi
export function adaptUpdateAirlineDto(
  dto: UpdateAirlineDto
): UpdateAirlineData {
  const data: UpdateAirlineData = {};
  if (dto.name !== undefined) data.name = dto.name;
  if (dto.shortName !== undefined) data.short_name = dto.shortName;
  if (dto.continent !== undefined) data.continent = dto.continent;
  if (dto.country !== undefined) data.country = dto.country;
  if (dto.status !== undefined) data.is_active = dto.status === 'active';
  if (dto.description !== undefined) data.description = dto.description;
  if (dto.logo !== undefined) data.logo = dto.logo;
  if (dto.images !== undefined) data.images = dto.images;

  return data;
}
