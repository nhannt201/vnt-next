'use server';

import { revalidatePath } from 'next/cache';
import strapiClient from '@/lib/strapiClient';
import type {
  AirportDocument,
  AirportListResponse,
  AirportResponse,
  CreateAirportData,
  UpdateAirportData,
} from '@/types/airport';
import type { BaseQueryParams } from '@/types/strapi';

// Get all airports with optional filters
export async function getAirports(
  params?: BaseQueryParams & {
    page?: number;
    pageSize?: number;
    search?: string;
    country?: string;
    province?: string;
    isActive?: string;
  }
): Promise<AirportListResponse> {
  try {
    const airports = strapiClient.collection('airports');

    const filters: Record<string, unknown> = {};

    // Add search filter
    if (params?.search?.trim()) {
      filters.$or = [
        { name: { $containsi: params.search.trim() } },
        { code: { $containsi: params.search.trim() } },
      ];
    }

    // Add country filter
    if (params?.country) {
      filters.country = { $eq: params.country };
    }

    // Add province filter
    if (params?.province) {
      filters.province = { $eq: params.province };
    } // Add active status filter
    if (params?.isActive) {
      const isActiveFlag = params.isActive === 'true';
      filters.is_active = { $eq: isActiveFlag };
    }
    const response = await airports.find({
      sort: ['name:asc'],
      populate: {
        country: {
          fields: ['documentId', 'name', 'code', 'continent'],
        },
        province: {
          fields: ['documentId', 'name'],
          populate: {
            country: {
              fields: ['documentId', 'name', 'code', 'continent'],
            },
          },
        },
        images: {
          fields: ['name', 'alternativeText', 'url', 'width', 'height'],
        },
      },
      pagination: {
        page: params?.page || 1,
        pageSize: params?.pageSize || 20,
      },
      filters,
    });

    return response as AirportListResponse;
  } catch (error) {
    console.error('Error fetching airports:', error);
    throw new Error('Failed to fetch airports');
  }
}

// Get a single airport by documentId
export async function getAirport(documentId: string): Promise<AirportResponse> {
  try {
    const airports = strapiClient.collection('airports');
    const response = await airports.findOne(documentId, {
      populate: {
        province: {
          fields: ['documentId', 'name'],
          populate: {
            country: {
              fields: ['documentId', 'name', 'code'],
            },
          },
        },
        images: {
          fields: ['name', 'alternativeText', 'url', 'width', 'height'],
        },
      },
    });

    return response as AirportResponse;
  } catch (error) {
    console.error('Error fetching airport:', error);
    throw new Error('Failed to fetch airport');
  }
}

// Create a new airport
export async function createAirport(
  data: CreateAirportData
): Promise<{ success: boolean; data?: AirportDocument; error?: string }> {
  try {
    // Validate required fields
    if (!data.name?.trim()) {
      return {
        success: false,
        error: 'Tên sân bay là bắt buộc',
      };
    }
    if (!data.code?.trim()) {
      return {
        success: false,
        error: 'Mã sân bay là bắt buộc',
      };
    }
    if (!data.country?.trim()) {
      return {
        success: false,
        error: 'Quốc gia là bắt buộc',
      };
    }
    if (!data.province?.trim()) {
      return {
        success: false,
        error: 'Tỉnh/thành phố là bắt buộc',
      };
    }

    const airports = strapiClient.collection('airports');

    // Check if airport code already exists
    const existingAirports = await airports.find({
      filters: {
        code: { $eq: data.code.trim().toUpperCase() },
      },
    });

    if (existingAirports.data.length > 0) {
      return {
        success: false,
        error: `Mã sân bay "${data.code.trim()}" đã tồn tại`,
      };
    }

    const airportData = {
      name: data.name.trim(),
      code: data.code.trim().toUpperCase(),
      country: data.country,
      province: data.province,
      is_active: data.is_active ?? true,
      description: data.description?.trim() || undefined,
      images: data.images,
    };

    const response = await airports.create(airportData, {
      populate: {
        country: {
          fields: ['documentId', 'name', 'code'],
        },
        province: {
          fields: ['documentId', 'name'],
        },
        images: {
          fields: ['name', 'alternativeText', 'url', 'width', 'height'],
        },
      },
    });

    // Revalidate the airports page
    revalidatePath('/admin/airports');

    return {
      success: true,
      data: response.data as AirportDocument,
    };
  } catch (error) {
    console.error('Error creating airport:', error);
    return {
      success: false,
      error: 'Có lỗi xảy ra khi tạo sân bay',
    };
  }
}

// Update an existing airport
export async function updateAirport(
  documentId: string,
  data: UpdateAirportData
): Promise<{ success: boolean; data?: AirportDocument; error?: string }> {
  try {
    const airports = strapiClient.collection('airports');

    // If updating code, check for uniqueness
    if (data.code?.trim()) {
      const existingAirports = await airports.find({
        filters: {
          code: { $eq: data.code.trim().toUpperCase() },
          documentId: { $ne: documentId },
        },
      });

      if (existingAirports.data.length > 0) {
        return {
          success: false,
          error: `Mã sân bay "${data.code.trim()}" đã tồn tại`,
        };
      }
    }

    const updateData: UpdateAirportData = {};
    if (data.name !== undefined) updateData.name = data.name.trim();
    if (data.code !== undefined)
      updateData.code = data.code.trim().toUpperCase();
    if (data.country !== undefined) updateData.country = data.country;
    if (data.province !== undefined) updateData.province = data.province;
    if (data.is_active !== undefined) updateData.is_active = data.is_active;
    if (data.description !== undefined)
      updateData.description = data.description?.trim() || undefined;
    if (data.images !== undefined) updateData.images = data.images;

    const response = await airports.update(documentId, updateData, {
      populate: {
        country: {
          fields: ['documentId', 'name', 'code'],
        },
        province: {
          fields: ['documentId', 'name'],
        },
        images: {
          fields: ['name', 'alternativeText', 'url', 'width', 'height'],
        },
      },
    });

    // Revalidate the airports page
    revalidatePath('/admin/airports');

    return {
      success: true,
      data: response.data as AirportDocument,
    };
  } catch (error) {
    console.error('Error updating airport:', error);
    return {
      success: false,
      error: 'Có lỗi xảy ra khi cập nhật sân bay',
    };
  }
}

// Delete an airport
export async function deleteAirport(
  documentId: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const airports = strapiClient.collection('airports');
    await airports.delete(documentId);

    // Revalidate the airports page
    revalidatePath('/admin/airports');

    return {
      success: true,
    };
  } catch (error) {
    console.error('Error deleting airport:', error);
    return {
      success: false,
      error: 'Có lỗi xảy ra khi xóa sân bay',
    };
  }
}

// Search airports
export async function searchAirports(
  query: string,
  country?: string,
  province?: string,
  isActive?: boolean
): Promise<AirportListResponse> {
  return getAirports({
    search: query,
    country,
    province,
    isActive: isActive ? 'active' : 'inactive',
    pageSize: 100,
  });
}
