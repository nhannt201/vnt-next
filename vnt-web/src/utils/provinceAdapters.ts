import type { ProvinceDocument } from '@/types/province';
import type {
  Province,
  CreateProvinceDto,
  UpdateProvinceDto,
} from '@/types/provinceTemplate';
import type { CreateProvinceData, UpdateProvinceData } from '@/types/province';

// Convert ProvinceDocument from Strapi to Province for template
export function adaptProvinceDocumentToProvince(
  provinceDoc: ProvinceDocument
): Province {
  // Handle country data safely
  let countryData = { id: '', name: '', code: '' };

  if (provinceDoc.country) {
    if (typeof provinceDoc.country === 'string') {
      countryData = { id: provinceDoc.country, name: '', code: '' };
    } else if (typeof provinceDoc.country === 'object') {
      countryData = {
        id: String(
          provinceDoc.country.documentId || provinceDoc.country.id || ''
        ),
        name: String(provinceDoc.country.name || ''),
        code: String(provinceDoc.country.code || ''),
      };
    }
  }

  return {
    id: provinceDoc.documentId,
    name: provinceDoc.name,
    country: countryData,
    description: provinceDoc.description,
    status: provinceDoc.is_active ? 'active' : 'inactive',
    images: provinceDoc.images || [],
  };
}

// Convert CreateProvinceDto from template to CreateProvinceData for Strapi
export function adaptCreateProvinceDto(
  dto: CreateProvinceDto
): CreateProvinceData {
  return {
    name: dto.name,
    country: dto.country,
    is_active: dto.status === 'active',
    description: dto.description,
    images: dto.images,
  };
}

// Convert UpdateProvinceDto from template to UpdateProvinceData for Strapi
export function adaptUpdateProvinceDto(
  dto: UpdateProvinceDto
): UpdateProvinceData {
  const data: UpdateProvinceData = {};
  if (dto.name !== undefined) data.name = dto.name;
  if (dto.country !== undefined) data.country = dto.country;
  if (dto.status !== undefined) data.is_active = dto.status === 'active';
  if (dto.description !== undefined) data.description = dto.description;
  if (dto.images !== undefined) data.images = dto.images;

  return data;
}
