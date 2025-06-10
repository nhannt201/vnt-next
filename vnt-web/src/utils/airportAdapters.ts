import type { AirportDocument } from '@/types/airport';
import type {
  Airport,
  CreateAirportDto,
  UpdateAirportDto,
} from '@/types/airportTemplate';
import type { CreateAirportData, UpdateAirportData } from '@/types/airport';

// Convert AirportDocument from Strapi to Airport for template
export function adaptAirportDocumentToAirport(
  airportDoc: AirportDocument
): Airport {
  // Handle country data safely
  let countryData = { id: '', name: '', code: '', continent: 'asia' }; // Default continent to 'asia'

  if (airportDoc.country) {
    if (typeof airportDoc.country === 'string') {
      countryData = {
        id: airportDoc.country,
        name: '',
        code: '',
        continent: 'asia',
      };
    } else if (typeof airportDoc.country === 'object') {
      countryData = {
        id: String(
          airportDoc.country.documentId || airportDoc.country.id || ''
        ),
        name: String(airportDoc.country.name || ''),
        code: String(airportDoc.country.code || ''),
        continent: airportDoc.country.continent || 'asia',
      };
    }
  } else if (
    airportDoc.province &&
    typeof airportDoc.province === 'object' &&
    airportDoc.province.country
  ) {
    // Nếu không có country trực tiếp, lấy từ province
    const provinceCountry = airportDoc.province.country;
    if (typeof provinceCountry === 'object') {
      countryData = {
        id: String(provinceCountry.documentId || provinceCountry.id || ''),
        name: String(provinceCountry.name || ''),
        code: String(provinceCountry.code || ''),
        continent: provinceCountry.continent || 'asia',
      };
    }
  }

  // Handle province data safely
  let provinceData = { id: '', name: '' };

  if (airportDoc.province) {
    if (typeof airportDoc.province === 'string') {
      provinceData = { id: airportDoc.province, name: '' };
    } else if (typeof airportDoc.province === 'object') {
      provinceData = {
        id: String(
          airportDoc.province.documentId || airportDoc.province.id || ''
        ),
        name: String(airportDoc.province.name || ''),
      };
    }
  }

  return {
    id: airportDoc.documentId,
    name: airportDoc.name,
    code: airportDoc.code,
    country: countryData,
    province: provinceData,
    description: airportDoc.description,
    status: airportDoc.is_active ? 'active' : 'inactive',
    images: airportDoc.images || [],
  };
}

// Convert CreateAirportDto from template to CreateAirportData for Strapi
export function adaptCreateAirportDto(
  dto: CreateAirportDto
): CreateAirportData {
  return {
    name: dto.name,
    code: dto.code,
    country: dto.country,
    province: dto.province,
    is_active: dto.status === 'active',
    description: dto.description,
    images: dto.images,
  };
}

// Convert UpdateAirportDto from template to UpdateAirportData for Strapi
export function adaptUpdateAirportDto(
  dto: UpdateAirportDto
): UpdateAirportData {
  const data: UpdateAirportData = {};
  if (dto.name !== undefined) data.name = dto.name;
  if (dto.code !== undefined) data.code = dto.code;
  if (dto.country !== undefined) data.country = dto.country;
  if (dto.province !== undefined) data.province = dto.province;
  if (dto.status !== undefined) data.is_active = dto.status === 'active';
  if (dto.description !== undefined) data.description = dto.description;
  if (dto.images !== undefined) data.images = dto.images;

  return data;
}
