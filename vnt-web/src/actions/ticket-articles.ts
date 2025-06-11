'use server';

import { revalidatePath } from 'next/cache';
import strapiClient from '@/lib/strapiClient';
import type {
  TicketArticleDocument,
  TicketArticleListResponse,
  TicketArticleResponse,
  CreateTicketArticleData,
  UpdateTicketArticleData,
} from '@/types/ticket-article';
import type { BaseQueryParams } from '@/types/strapi';

// Get all ticket articles with optional filters
export async function getTicketArticles(
  params?: BaseQueryParams & {
    page?: number;
    pageSize?: number;
    search?: string;
    article_type?: string;
    continent?: string;
    country?: string;
    province?: string;
    is_featured?: string;
    is_active?: string;
  }
): Promise<TicketArticleListResponse> {
  try {
    const ticketArticles = strapiClient.collection('ticket-articles');

    const filters: Record<string, unknown> = {};

    // Add search filter
    if (params?.search?.trim()) {
      filters.$or = [
        { title: { $containsi: params.search.trim() } },
        { description: { $containsi: params.search.trim() } },
        { keywords: { $containsi: params.search.trim() } },
      ];
    }

    // Add article type filter
    if (params?.article_type) {
      filters.article_type = { $eq: params.article_type };
    }

    // Add continent filter
    if (params?.continent) {
      filters.continent = { $eq: params.continent };
    }

    // Add country filter
    if (params?.country) {
      filters.country = { $eq: params.country };
    }

    // Add province filter
    if (params?.province) {
      filters.province = { $eq: params.province };
    }

    // Add featured filter
    if (params?.is_featured) {
      const isFeatured = params.is_featured === 'true';
      filters.is_featured = { $eq: isFeatured };
    }

    // Add active status filter
    if (params?.is_active) {
      const isActive = params.is_active === 'true';
      filters.is_active = { $eq: isActive };
    }
    const response = await ticketArticles.find({
      sort: ['createdAt:desc'],
      populate: {
        thumbnail: {
          fields: ['name', 'alternativeText', 'url', 'width', 'height'],
        },
        country: {
          fields: ['documentId', 'name', 'code'],
        },
        province: {
          fields: ['documentId', 'name'],
        },
        airline: {
          fields: ['documentId', 'name'],
        },
      },
      pagination: {
        page: params?.page || 1,
        pageSize: params?.pageSize || 20,
      },
      filters: Object.keys(filters).length > 0 ? filters : undefined,
    });

    return response as TicketArticleListResponse;
  } catch (error) {
    console.error('Error fetching ticket articles:', error);
    throw new Error('Không thể tải danh sách bài viết');
  }
}

// Get a single ticket article by documentId
export async function getTicketArticle(
  documentId: string
): Promise<TicketArticleResponse> {
  try {
    const ticketArticles = strapiClient.collection('ticket-articles');
    const response = await ticketArticles.findOne(documentId, {
      populate: {
        thumbnail: {
          fields: ['name', 'alternativeText', 'url', 'width', 'height'],
        },
        country: {
          fields: ['documentId', 'name', 'code'],
        },
        province: {
          fields: ['documentId', 'name'],
        },
        airline: {
          fields: ['documentId', 'name'],
        },
      },
    });

    return response as TicketArticleResponse;
  } catch (error) {
    console.error('Error fetching ticket article:', error);
    throw new Error('Không thể tải thông tin bài viết');
  }
}

// Check if slug is unique
export async function checkSlugUnique(
  slug: string,
  excludeId?: string
): Promise<{ isUnique: boolean; exists: boolean }> {
  try {
    const ticketArticles = strapiClient.collection('ticket-articles');

    const filters: Record<string, unknown> = { slug: { $eq: slug } };
    if (excludeId) {
      filters.documentId = { $ne: excludeId };
    }

    const response = await ticketArticles.find({
      filters,
      pagination: { pageSize: 1 },
    });

    const exists = response.data && response.data.length > 0;
    return {
      isUnique: !exists,
      exists: !!exists,
    };
  } catch (error) {
    console.error('Error checking slug uniqueness:', error);
    throw new Error('Không thể kiểm tra slug');
  }
}

// Check if slug already exists
export async function checkSlugExists(
  slug: string,
  excludeId?: string
): Promise<{ exists: boolean; error?: string }> {
  try {
    if (!slug.trim()) {
      return { exists: false };
    }

    const ticketArticles = strapiClient.collection('ticket-articles');

    const filters: Record<string, unknown> = {
      slug: { $eq: slug.trim() },
    };

    // Exclude current article if editing
    if (excludeId) {
      filters.documentId = { $ne: excludeId };
    }

    const response = await ticketArticles.find({
      filters,
      pagination: { pageSize: 1 },
    });

    return { exists: response.data.length > 0 };
  } catch (error) {
    console.error('Error checking slug:', error);
    return {
      exists: false,
      error: 'Có lỗi xảy ra khi kiểm tra slug',
    };
  }
}

// Get a single ticket article by slug
export async function getTicketArticleBySlug(
  slug: string
): Promise<TicketArticleResponse | null> {
  try {
    const ticketArticles = strapiClient.collection('ticket-articles');
    const response = await ticketArticles.find({
      filters: { slug: { $eq: slug } },
      populate: {
        thumbnail: {
          fields: ['name', 'alternativeText', 'url', 'width', 'height'],
        },
        country: {
          fields: ['documentId', 'name', 'code'],
        },
        province: {
          fields: ['documentId', 'name'],
        },
        airline: {
          fields: ['documentId', 'name'],
        },
      },
      pagination: { pageSize: 1 },
    });

    if (response.data && response.data.length > 0) {
      return {
        data: response.data[0],
        meta: response.meta,
      } as TicketArticleResponse;
    }

    return null;
  } catch (error) {
    console.error('Error fetching ticket article by slug:', error);
    throw new Error('Không thể tải thông tin bài viết');
  }
}

// Create a new ticket article
export async function createTicketArticle(
  data: CreateTicketArticleData
): Promise<{ success: boolean; data?: TicketArticleDocument; error?: string }> {
  try {
    // Validate required fields
    if (!data.title?.trim()) {
      return {
        success: false,
        error: 'Tiêu đề là bắt buộc',
      };
    }

    if (!data.slug?.trim()) {
      return {
        success: false,
        error: 'Slug là bắt buộc',
      };
    }

    if (!data.content?.trim()) {
      return {
        success: false,
        error: 'Nội dung bài viết là bắt buộc',
      };
    }

    if (!data.article_type) {
      return {
        success: false,
        error: 'Loại vé là bắt buộc',
      };
    }

    if (!data.country) {
      return {
        success: false,
        error: 'Quốc gia là bắt buộc',
      };
    }

    // Check if slug is unique
    const slugCheck = await checkSlugUnique(data.slug.trim());
    if (!slugCheck.isUnique) {
      return {
        success: false,
        error: `Slug "${data.slug.trim()}" đã tồn tại`,
      };
    }

    const ticketArticles = strapiClient.collection('ticket-articles');

    const articleData = {
      title: data.title.trim(),
      slug: data.slug.trim(),
      description: data.description?.trim() || undefined,
      content: data.content.trim(),
      custom_css: data.custom_css?.trim() || undefined,
      thumbnail: data.thumbnail || undefined,
      keywords: data.keywords?.trim() || undefined,
      is_featured: data.is_featured ?? false,
      show_table_of_contents: data.show_table_of_contents ?? false,
      is_active: data.is_active ?? true,
      redirect_enabled: data.redirect_enabled ?? false,
      redirect_mode: data.redirect_mode || 'redirect_301',
      redirect_url: data.redirect_url?.trim() || undefined,
      article_type: data.article_type,
      continent: data.continent || undefined,
      country: data.country,
      province: data.province || undefined,
      airline: data.airline || undefined,
      trip_type: data.trip_type || 'round-trip',
      meta_title: data.meta_title?.trim() || undefined,
      meta_description: data.meta_description?.trim() || undefined,
    };
    const response = await ticketArticles.create(articleData, {
      populate: {
        thumbnail: {
          fields: ['name', 'alternativeText', 'url', 'width', 'height'],
        },
        country: {
          fields: ['documentId', 'name', 'code'],
        },
        province: {
          fields: ['documentId', 'name'],
        },
        airline: {
          fields: ['documentId', 'name'],
        },
      },
    });

    // Revalidate the ticket articles pages
    revalidatePath('/admin/ticket-articles');

    return {
      success: true,
      data: response.data as TicketArticleDocument,
    };
  } catch (error) {
    console.error('Error creating ticket article:', error);

    if (error instanceof Error) {
      if (error.message.includes('unique')) {
        return {
          success: false,
          error: 'Slug đã tồn tại',
        };
      }
    }

    return {
      success: false,
      error: 'Có lỗi xảy ra khi tạo bài viết',
    };
  }
}

// Update an existing ticket article
export async function updateTicketArticle(
  documentId: string,
  data: UpdateTicketArticleData
): Promise<{ success: boolean; data?: TicketArticleDocument; error?: string }> {
  try {
    const ticketArticles = strapiClient.collection('ticket-articles');
    const updateData: Record<string, unknown> = {};

    // Validate and update title
    if (data.title?.trim()) {
      updateData.title = data.title.trim();
    }

    // Validate and update slug
    if (data.slug?.trim()) {
      const slugCheck = await checkSlugUnique(data.slug.trim(), documentId);
      if (!slugCheck.isUnique) {
        return {
          success: false,
          error: `Slug "${data.slug.trim()}" đã tồn tại`,
        };
      }
      updateData.slug = data.slug.trim();
    }

    // Update other fields
    if (data.description !== undefined) {
      updateData.description = data.description?.trim() || null;
    }

    if (data.content?.trim()) {
      updateData.content = data.content.trim();
    }

    if (data.custom_css !== undefined) {
      updateData.custom_css = data.custom_css?.trim() || null;
    }

    if (data.thumbnail !== undefined) {
      updateData.thumbnail = data.thumbnail;
    }

    if (data.keywords !== undefined) {
      updateData.keywords = data.keywords?.trim() || null;
    }

    if (typeof data.is_featured === 'boolean') {
      updateData.is_featured = data.is_featured;
    }

    if (typeof data.show_table_of_contents === 'boolean') {
      updateData.show_table_of_contents = data.show_table_of_contents;
    }

    if (typeof data.is_active === 'boolean') {
      updateData.is_active = data.is_active;
    }

    if (typeof data.redirect_enabled === 'boolean') {
      updateData.redirect_enabled = data.redirect_enabled;
    }

    if (data.redirect_mode) {
      updateData.redirect_mode = data.redirect_mode;
    }

    if (data.redirect_url !== undefined) {
      updateData.redirect_url = data.redirect_url?.trim() || null;
    }

    if (data.article_type) {
      updateData.article_type = data.article_type;
    }

    if (data.continent !== undefined) {
      updateData.continent = data.continent || null;
    }

    if (data.country) {
      updateData.country = data.country;
    }
    if (data.province !== undefined) {
      updateData.province = data.province || null;
    }

    if (data.airline !== undefined) {
      updateData.airline = data.airline || null;
    }

    if (data.trip_type) {
      updateData.trip_type = data.trip_type;
    }

    if (data.meta_title !== undefined) {
      updateData.meta_title = data.meta_title?.trim() || null;
    }

    if (data.meta_description !== undefined) {
      updateData.meta_description = data.meta_description?.trim() || null;
    }

    if (Object.keys(updateData).length === 0) {
      return { success: false, error: 'Không có dữ liệu để cập nhật' };
    }
    const response = await ticketArticles.update(documentId, updateData, {
      populate: {
        thumbnail: {
          fields: ['name', 'alternativeText', 'url', 'width', 'height'],
        },
        country: {
          fields: ['documentId', 'name', 'code'],
        },
        province: {
          fields: ['documentId', 'name'],
        },
        airline: {
          fields: ['documentId', 'name'],
        },
      },
    });

    // Revalidate the ticket articles pages
    revalidatePath('/admin/ticket-articles');

    return {
      success: true,
      data: response.data as TicketArticleDocument,
    };
  } catch (error) {
    console.error('Error updating ticket article:', error);

    if (error instanceof Error) {
      if (error.message.includes('unique')) {
        return {
          success: false,
          error: 'Slug đã tồn tại',
        };
      }
      if (error.message.includes('not found')) {
        return {
          success: false,
          error: 'Không tìm thấy bài viết',
        };
      }
    }

    return {
      success: false,
      error: 'Có lỗi xảy ra khi cập nhật bài viết',
    };
  }
}

// Delete a ticket article
export async function deleteTicketArticle(
  documentId: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const ticketArticles = strapiClient.collection('ticket-articles');
    await ticketArticles.delete(documentId);

    // Revalidate the ticket articles pages
    revalidatePath('/admin/ticket-articles');

    return { success: true };
  } catch (error) {
    console.error('Error deleting ticket article:', error);

    if (error instanceof Error) {
      if (error.message.includes('not found')) {
        return {
          success: false,
          error: 'Không tìm thấy bài viết',
        };
      }
    }

    return {
      success: false,
      error: 'Có lỗi xảy ra khi xóa bài viết',
    };
  }
}
