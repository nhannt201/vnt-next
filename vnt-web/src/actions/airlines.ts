'use server';

import { revalidatePath } from 'next/cache';
import strapiClient from '@/lib/strapiClient';
import type {
  AirlineDocument,
  AirlineListResponse,
  AirlineResponse,
  CreateAirlineData,
  UpdateAirlineData,
  ContinentEnum,
} from '@/types/airline';
import type { BaseQueryParams } from '@/types/strapi';

// Get all airlines with optional filters
export async function getAirlines(
  params?: BaseQueryParams & {
    page?: number;
    pageSize?: number;
    search?: string;
    continent?: ContinentEnum;
    country?: string;
    isActive?: string;
  }
): Promise<AirlineListResponse> {
  try {
    const airlines = strapiClient.collection('airlines');

    const filters: Record<string, unknown> = {};

    // Add search filter
    if (params?.search?.trim()) {
      filters.$or = [
        { name: { $containsi: params.search.trim() } },
        { short_name: { $containsi: params.search.trim() } },
      ];
    }

    // Add continent filter
    if (params?.continent) {
      filters.continent = { $eq: params.continent };
    } // Add country filter
    if (params?.country) {
      // Check if it's a country code (2-3 chars) or documentId (longer)
      if (params.country.length <= 3) {
        // It's a country code, need to filter by country.code
        console.log('🔍 Filtering airlines by country code:', params.country);
        filters['country.code'] = { $eq: params.country };
      } else {
        // It's a documentId
        console.log(
          '🔍 Filtering airlines by country documentId:',
          params.country
        );
        filters.country = { $eq: params.country };
      }
    }

    // Add active status filter
    if (params?.isActive) {
      const isActiveFlag = params.isActive === 'active';
      filters.is_active = { $eq: isActiveFlag };
    }
    const response = (await airlines.find({
      sort: ['name:asc'],
      populate: {
        country: {
          fields: ['documentId', 'name', 'code', 'continent'],
        },
        logo: {
          fields: ['name', 'alternativeText', 'url', 'width', 'height'],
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
    })) as AirlineListResponse;

    console.log('✈️ Airlines query filters:', filters);
    console.log('✈️ Airlines response:', response.data?.length, 'items');

    return response;
  } catch (error) {
    console.error('Error fetching airlines:', error);
    throw new Error('Failed to fetch airlines');
  }
}

// Get a single airline by documentId
export async function getAirline(documentId: string): Promise<AirlineResponse> {
  try {
    const airlines = strapiClient.collection('airlines');
    const response = (await airlines.findOne(documentId, {
      populate: {
        country: {
          fields: ['documentId', 'name', 'code'],
        },
        logo: {
          fields: ['name', 'alternativeText', 'url', 'width', 'height'],
        },
        images: {
          fields: ['name', 'alternativeText', 'url', 'width', 'height'],
        },
      },
    })) as AirlineResponse;

    return response;
  } catch (error) {
    console.error('Error fetching airline:', error);
    throw new Error('Failed to fetch airline');
  }
}

// Create a new airline
export async function createAirline(
  data: CreateAirlineData
): Promise<{ success: boolean; data?: AirlineDocument; error?: string }> {
  try {
    // Validate required fields
    if (!data.name?.trim()) {
      return {
        success: false,
        error: 'Tên hãng bay là bắt buộc',
      };
    }
    if (!data.short_name?.trim()) {
      return {
        success: false,
        error: 'Tên viết tắt là bắt buộc',
      };
    }
    if (!data.continent) {
      return {
        success: false,
        error: 'Châu lục là bắt buộc',
      };
    }
    if (!data.country?.trim()) {
      return {
        success: false,
        error: 'Quốc gia là bắt buộc',
      };
    }

    const airlines = strapiClient.collection('airlines');

    // Check if airline name already exists
    const existingAirlines = await airlines.find({
      filters: {
        name: { $eq: data.name.trim() },
      },
    });

    if (existingAirlines.data.length > 0) {
      return {
        success: false,
        error: `Hãng bay "${data.name.trim()}" đã tồn tại`,
      };
    }

    const airlineData = {
      name: data.name.trim(),
      short_name: data.short_name.trim(),
      continent: data.continent,
      country: data.country,
      is_active: data.is_active ?? true,
      description: data.description?.trim() || undefined,
      logo: data.logo,
      images: data.images,
    };

    const response = await airlines.create(airlineData, {
      populate: {
        country: {
          fields: ['documentId', 'name', 'code'],
        },
        logo: {
          fields: ['name', 'alternativeText', 'url', 'width', 'height'],
        },
        images: {
          fields: ['name', 'alternativeText', 'url', 'width', 'height'],
        },
      },
    });

    // Revalidate the airlines page
    revalidatePath('/admin/airlines');

    return {
      success: true,
      data: response.data as AirlineDocument,
    };
  } catch (error) {
    console.error('Error creating airline:', error);
    return {
      success: false,
      error: 'Có lỗi xảy ra khi tạo hãng bay',
    };
  }
}

// Update an existing airline
export async function updateAirline(
  documentId: string,
  data: UpdateAirlineData
): Promise<{ success: boolean; data?: AirlineDocument; error?: string }> {
  try {
    const airlines = strapiClient.collection('airlines');

    // If name is being updated, check for uniqueness
    if (data.name) {
      const existingAirlines = await airlines.find({
        filters: {
          name: { $eq: data.name.trim() },
          documentId: { $ne: documentId },
        },
      });

      if (existingAirlines.data.length > 0) {
        return {
          success: false,
          error: `Hãng bay "${data.name.trim()}" đã tồn tại`,
        };
      }
    }

    const updateData: UpdateAirlineData = {};
    if (data.name !== undefined) updateData.name = data.name.trim();
    if (data.short_name !== undefined)
      updateData.short_name = data.short_name.trim();
    if (data.continent !== undefined) updateData.continent = data.continent;
    if (data.country !== undefined) updateData.country = data.country;
    if (data.is_active !== undefined) updateData.is_active = data.is_active;
    if (data.description !== undefined)
      updateData.description = data.description?.trim() || undefined;
    if (data.logo !== undefined) updateData.logo = data.logo;
    if (data.images !== undefined) updateData.images = data.images;

    const response = await airlines.update(documentId, updateData, {
      populate: {
        country: {
          fields: ['documentId', 'name', 'code'],
        },
        logo: {
          fields: ['name', 'alternativeText', 'url', 'width', 'height'],
        },
        images: {
          fields: ['name', 'alternativeText', 'url', 'width', 'height'],
        },
      },
    });

    // Revalidate the airlines page
    revalidatePath('/admin/airlines');

    return {
      success: true,
      data: response.data as AirlineDocument,
    };
  } catch (error) {
    console.error('Error updating airline:', error);
    return {
      success: false,
      error: 'Có lỗi xảy ra khi cập nhật hãng bay',
    };
  }
}

// Delete an airline
export async function deleteAirline(
  documentId: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const airlines = strapiClient.collection('airlines');
    await airlines.delete(documentId);

    // Revalidate the airlines page
    revalidatePath('/admin/airlines');

    return {
      success: true,
    };
  } catch (error) {
    console.error('Error deleting airline:', error);
    return {
      success: false,
      error: 'Có lỗi xảy ra khi xóa hãng bay',
    };
  }
}

// Search airlines
export async function searchAirlines(
  query: string,
  continent?: ContinentEnum,
  country?: string,
  isActive?: boolean
): Promise<AirlineListResponse> {
  const params: Record<string, unknown> = {
    search: query,
    pageSize: 100,
  };

  if (continent) params.continent = continent;
  if (country) params.country = country;
  if (isActive !== undefined)
    params.isActive = isActive ? 'active' : 'inactive';

  return getAirlines(params);
}
