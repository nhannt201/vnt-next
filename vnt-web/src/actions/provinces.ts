'use server';

import { revalidatePath } from 'next/cache';
import strapiClient from '@/lib/strapiClient';
import type {
  ProvinceDocument,
  ProvinceListResponse,
  ProvinceResponse,
  CreateProvinceData,
  UpdateProvinceData,
} from '@/types/province';
import type { BaseQueryParams } from '@/types/strapi';

// Get all provinces with optional filters
export async function getProvinces(
  params?: BaseQueryParams & {
    page?: number;
    pageSize?: number;
    search?: string;
    country?: string;
    isActive?: string;
  }
): Promise<ProvinceListResponse> {
  try {
    const provinces = strapiClient.collection('provinces');

    const filters: Record<string, unknown> = {}; // Add search filter
    if (params?.search?.trim()) {
      filters.$or = [{ name: { $containsi: params.search.trim() } }];
    } // Add country filter
    if (params?.country) {
      filters.country = { $eq: params.country };
    }

    // Add active status filter
    if (params?.isActive) {
      const isActiveFlag = params.isActive === 'active';
      filters.is_active = { $eq: isActiveFlag };
    }
    const response = await provinces.find({
      sort: ['name:asc'],
      populate: {
        country: {
          fields: ['documentId', 'name', 'code'],
        },
        images: {
          fields: ['name', 'alternativeText', 'url', 'width', 'height'],
        },
      },
      pagination: {
        page: params?.page || 1,
        pageSize: params?.pageSize || 20,
      },
      filters: Object.keys(filters).length > 0 ? filters : undefined,
    });

    return response as ProvinceListResponse;
  } catch (error) {
    console.error('Error fetching provinces:', error);
    throw new Error('Không thể tải danh sách tỉnh/thành phố');
  }
}

// Get a single province by documentId
export async function getProvince(
  documentId: string
): Promise<ProvinceResponse> {
  try {
    const provinces = strapiClient.collection('provinces');
    const response = await provinces.findOne(documentId, {
      populate: {
        country: {
          fields: ['documentId', 'name', 'code'],
        },
        images: {
          fields: ['name', 'alternativeText', 'url', 'width', 'height'],
        },
      },
    });

    return response as ProvinceResponse;
  } catch (error) {
    console.error('Error fetching province:', error);
    throw new Error('Không thể tải thông tin tỉnh/thành phố');
  }
}

// Create a new province
export async function createProvince(
  data: CreateProvinceData
): Promise<{ success: boolean; data?: ProvinceDocument; error?: string }> {
  try {
    // Validate required fields
    if (!data.name?.trim()) {
      return {
        success: false,
        error: 'Tên tỉnh/thành phố là bắt buộc',
      };
    }
    if (!data.country?.trim()) {
      return {
        success: false,
        error: 'Quốc gia là bắt buộc',
      };
    }

    const provinces = strapiClient.collection('provinces');

    // Check if province name already exists in the same country
    const existingProvinces = await provinces.find({
      filters: {
        name: { $eq: data.name.trim() },
        country: { $eq: data.country },
      },
    });

    if (existingProvinces.data.length > 0) {
      return {
        success: false,
        error: `Tỉnh/thành phố "${data.name.trim()}" đã tồn tại trong quốc gia này`,
      };
    }
    const provinceData = {
      name: data.name.trim(),
      country: data.country,
      is_active: data.is_active ?? true,
      description: data.description?.trim() || undefined,
      images: data.images,
    };

    const response = await provinces.create(provinceData, {
      populate: {
        country: {
          fields: ['documentId', 'name', 'code'],
        },
        images: {
          fields: ['name', 'alternativeText', 'url', 'width', 'height'],
        },
      },
    });

    // Revalidate the provinces page
    revalidatePath('/admin/provinces');

    return {
      success: true,
      data: response.data as ProvinceDocument,
    };
  } catch (error) {
    console.error('Error creating province:', error);

    if (error instanceof Error) {
      if (error.message.includes('unique')) {
        return {
          success: false,
          error: 'Mã tỉnh/thành phố đã tồn tại trong quốc gia này',
        };
      }
    }

    return {
      success: false,
      error: 'Có lỗi xảy ra khi tạo tỉnh/thành phố',
    };
  }
}

// Update an existing province
export async function updateProvince(
  documentId: string,
  data: UpdateProvinceData
): Promise<{ success: boolean; data?: ProvinceDocument; error?: string }> {
  try {
    const provinces = strapiClient.collection('provinces');
    const updateData: Record<string, unknown> = {};

    if (data.name?.trim()) {
      // Check if name already exists in the same country (excluding current province)
      if (data.country) {
        const existingProvinces = await provinces.find({
          filters: {
            name: { $eq: data.name.trim() },
            country: { $eq: data.country },
            documentId: { $ne: documentId },
          },
        });

        if (existingProvinces.data.length > 0) {
          return {
            success: false,
            error: `Tỉnh/thành phố "${data.name.trim()}" đã tồn tại trong quốc gia này`,
          };
        }
      }

      updateData.name = data.name.trim();
    }
    if (data.country) {
      updateData.country = data.country;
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
    const response = await provinces.update(documentId, updateData, {
      populate: {
        country: {
          fields: ['documentId', 'name', 'code'],
        },
        images: {
          fields: ['name', 'alternativeText', 'url', 'width', 'height'],
        },
      },
    });

    // Revalidate the provinces page
    revalidatePath('/admin/provinces');

    return {
      success: true,
      data: response.data as ProvinceDocument,
    };
  } catch (error) {
    console.error('Error updating province:', error);
    if (error instanceof Error) {
      if (error.message.includes('unique')) {
        return {
          success: false,
          error: 'Tên tỉnh/thành phố đã tồn tại trong quốc gia này',
        };
      }
      if (error.message.includes('not found')) {
        return {
          success: false,
          error: 'Không tìm thấy tỉnh/thành phố',
        };
      }
    }

    return {
      success: false,
      error: 'Có lỗi xảy ra khi cập nhật tỉnh/thành phố',
    };
  }
}

// Delete a province
export async function deleteProvince(
  documentId: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const provinces = strapiClient.collection('provinces');
    await provinces.delete(documentId);

    // Revalidate the provinces page
    revalidatePath('/admin/provinces');

    return { success: true };
  } catch (error) {
    console.error('Error deleting province:', error);

    if (error instanceof Error) {
      if (error.message.includes('not found')) {
        return {
          success: false,
          error: 'Không tìm thấy tỉnh/thành phố',
        };
      }
    }

    return {
      success: false,
      error: 'Có lỗi xảy ra khi xóa tỉnh/thành phố',
    };
  }
}

// Search provinces
export async function searchProvinces(
  query: string,
  country?: string,
  isActive?: boolean
): Promise<ProvinceListResponse> {
  try {
    const provinces = strapiClient.collection('provinces');

    const filters: Record<string, unknown> = {}; // Add search filter
    if (query.trim()) {
      filters.$or = [{ name: { $containsi: query.trim() } }];
    }

    // Add country filter
    if (country) {
      filters.country = { $eq: country };
    }

    // Add active status filter
    if (typeof isActive === 'boolean') {
      filters.is_active = { $eq: isActive };
    }
    const response = await provinces.find({
      filters: Object.keys(filters).length > 0 ? filters : undefined,
      sort: ['name:asc'],
      pagination: { pageSize: 100 },
      populate: {
        country: {
          fields: ['documentId', 'name', 'code'],
        },
        images: {
          fields: ['name', 'alternativeText', 'url', 'width', 'height'],
        },
      },
    });

    return response as ProvinceListResponse;
  } catch (error) {
    console.error('Error searching provinces:', error);
    throw new Error('Không thể tìm kiếm tỉnh/thành phố');
  }
}
