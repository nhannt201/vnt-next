'use server';

import { revalidatePath } from 'next/cache';
import strapiClient from '@/lib/strapiClient';
import type {
  CountryDocument,
  CountryListResponse,
  CountryResponse,
  CreateCountryData,
  UpdateCountryData,
} from '@/types/country';
import type { BaseQueryParams } from '@/types/strapi';

// Get all countries with optional filters
export async function getCountries(
  params?: BaseQueryParams & {
    page?: number;
    pageSize?: number;
    search?: string;
    continent?: string;
    isActive?: string;
  }
): Promise<CountryListResponse> {
  try {
    const countries = strapiClient.collection('countries');

    const filters: Record<string, unknown> = {};

    // Add search filter
    if (params?.search?.trim()) {
      filters.$or = [
        { name: { $containsi: params.search.trim() } },
        { code: { $containsi: params.search.trim() } },
      ];
    }

    // Add continent filter
    if (params?.continent) {
      filters.continent = { $eq: params.continent };
    } // Add active status filter
    if (params?.isActive) {
      const isActiveFlag = params.isActive === 'active';
      filters.is_active = { $eq: isActiveFlag };
    }
    const response = await countries.find({
      sort: ['name:asc'],
      pagination: {
        page: params?.page || 1,
        pageSize: params?.pageSize || 20,
      },
      filters: Object.keys(filters).length > 0 ? filters : undefined,
      populate: {
        images: {
          fields: ['name', 'alternativeText', 'url', 'width', 'height'],
        },
        airlines: {
          fields: ['documentId', 'name', 'short_name'],
        },
      },
    });

    return response as CountryListResponse;
  } catch (error) {
    console.error('Error fetching countries:', error);
    throw new Error('Không thể tải danh sách quốc gia');
  }
}

// Get a single country by documentId
export async function getCountry(documentId: string): Promise<CountryResponse> {
  try {
    const countries = strapiClient.collection('countries');
    const response = await countries.findOne(documentId, {
      populate: {
        images: {
          fields: ['name', 'alternativeText', 'url', 'width', 'height'],
        },
        airlines: {
          fields: ['documentId', 'name', 'short_name'],
        },
        provinces: {
          fields: ['documentId', 'name', 'is_active'],
        },
      },
    });

    return response as CountryResponse;
  } catch (error) {
    console.error('Error fetching country:', error);
    throw new Error('Không thể tải thông tin quốc gia');
  }
}

// Create a new country
export async function createCountry(
  data: CreateCountryData
): Promise<{ success: boolean; data?: CountryDocument; error?: string }> {
  try {
    // Validate required fields
    if (!data.name?.trim()) {
      return { success: false, error: 'Tên quốc gia là bắt buộc' };
    }

    if (!data.code?.trim()) {
      return { success: false, error: 'Mã quốc gia là bắt buộc' };
    }

    if (!data.continent) {
      return { success: false, error: 'Châu lục là bắt buộc' };
    }

    // Validate country code format (2 characters, uppercase)
    const countryCode = data.code.toUpperCase().trim();
    if (!/^[A-Z]{2}$/.test(countryCode)) {
      return { success: false, error: 'Mã quốc gia phải có 2 ký tự (A-Z)' };
    }

    const countries = strapiClient.collection('countries');

    // Check if country code already exists
    const existingCountries = await countries.find({
      filters: { code: { $eq: countryCode } },
    });

    if (existingCountries.data.length > 0) {
      return {
        success: false,
        error: `Mã quốc gia "${countryCode}" đã tồn tại`,
      };
    }
    const countryData = {
      name: data.name.trim(),
      code: countryCode,
      continent: data.continent,
      is_active: data.is_active ?? true,
      description: data.description?.trim() || undefined,
      images: data.images || [],
    };

    const response = await countries.create(countryData);

    // Revalidate the countries page
    revalidatePath('/admin/countries');

    return {
      success: true,
      data: response.data as CountryDocument,
    };
  } catch (error) {
    console.error('Error creating country:', error);

    if (error instanceof Error) {
      // Check for Strapi validation errors
      if (error.message.includes('unique')) {
        return {
          success: false,
          error: 'Mã quốc gia hoặc tên quốc gia đã tồn tại',
        };
      }
    }

    return {
      success: false,
      error: 'Không thể tạo quốc gia. Vui lòng thử lại.',
    };
  }
}

// Update an existing country
export async function updateCountry(
  documentId: string,
  data: UpdateCountryData
): Promise<{ success: boolean; data?: CountryDocument; error?: string }> {
  try {
    if (!documentId) {
      return { success: false, error: 'ID quốc gia không hợp lệ' };
    }

    const countries = strapiClient.collection('countries');

    // Prepare update data
    const updateData: Record<string, unknown> = {};

    if (data.name?.trim()) {
      updateData.name = data.name.trim();
    }

    if (data.code?.trim()) {
      const countryCode = data.code.toUpperCase().trim();
      if (!/^[A-Z]{2}$/.test(countryCode)) {
        return { success: false, error: 'Mã quốc gia phải có 2 ký tự (A-Z)' };
      }

      // Check if country code already exists (excluding current country)
      const existingCountries = await countries.find({
        filters: {
          code: { $eq: countryCode },
          documentId: { $ne: documentId },
        },
      });

      if (existingCountries.data.length > 0) {
        return {
          success: false,
          error: `Mã quốc gia "${countryCode}" đã tồn tại`,
        };
      }

      updateData.code = countryCode;
    }

    if (data.continent) {
      updateData.continent = data.continent;
    }
    if (typeof data.is_active === 'boolean') {
      updateData.is_active = data.is_active;
    }
    if (data.description !== undefined) {
      updateData.description = data.description?.trim() || null;
    }

    if (data.images !== undefined) {
      updateData.images = data.images;
    }

    if (Object.keys(updateData).length === 0) {
      return { success: false, error: 'Không có dữ liệu để cập nhật' };
    }

    const response = await countries.update(documentId, updateData);

    // Revalidate the countries page
    revalidatePath('/admin/countries');

    return {
      success: true,
      data: response.data as CountryDocument,
    };
  } catch (error) {
    console.error('Error updating country:', error);

    if (error instanceof Error) {
      if (error.message.includes('unique')) {
        return {
          success: false,
          error: 'Mã quốc gia hoặc tên quốc gia đã tồn tại',
        };
      }
      if (error.message.includes('not found')) {
        return { success: false, error: 'Không tìm thấy quốc gia' };
      }
    }

    return {
      success: false,
      error: 'Không thể cập nhật quốc gia. Vui lòng thử lại.',
    };
  }
}

// Delete a country
export async function deleteCountry(
  documentId: string
): Promise<{ success: boolean; error?: string }> {
  try {
    if (!documentId) {
      return { success: false, error: 'ID quốc gia không hợp lệ' };
    }

    const countries = strapiClient.collection('countries');
    await countries.delete(documentId);

    // Revalidate the countries page
    revalidatePath('/admin/countries');

    return { success: true };
  } catch (error) {
    console.error('Error deleting country:', error);

    if (error instanceof Error) {
      if (error.message.includes('not found')) {
        return { success: false, error: 'Không tìm thấy quốc gia' };
      }
    }

    return {
      success: false,
      error: 'Không thể xóa quốc gia. Vui lòng thử lại.',
    };
  }
}

// Search countries
export async function searchCountries(
  query: string,
  continent?: string,
  isActive?: boolean
): Promise<CountryListResponse> {
  try {
    const countries = strapiClient.collection('countries');

    const filters: Record<string, unknown> = {};

    // Add search filter
    if (query.trim()) {
      filters.$or = [
        { name: { $containsi: query.trim() } },
        { code: { $containsi: query.trim() } },
      ];
    }

    // Add continent filter
    if (continent) {
      filters.continent = { $eq: continent };
    }

    // Add active status filter
    if (typeof isActive === 'boolean') {
      filters.is_active = { $eq: isActive };
    }

    const response = await countries.find({
      filters: Object.keys(filters).length > 0 ? filters : undefined,
      sort: ['name:asc'],
      pagination: { pageSize: 100 },
    });

    return response as CountryListResponse;
  } catch (error) {
    console.error('Error searching countries:', error);
    throw new Error('Không thể tìm kiếm quốc gia');
  }
}
