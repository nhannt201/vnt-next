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

// Get a single ticket article by documentId with status support
export async function getTicketArticle(
  documentId: string,
  status?: 'draft' | 'published' | 'all'
): Promise<TicketArticleResponse> {
  try {
    const ticketArticles = strapiClient.collection('ticket-articles');

    // If status is 'all', try both draft and published, return the most recent
    if (status === 'all') {
      const promises = [
        ticketArticles
          .findOne(documentId, {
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
            status: 'published',
          })
          .catch(() => null),
        ticketArticles
          .findOne(documentId, {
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
            status: 'draft',
          })
          .catch(() => null),
      ];

      const [publishedResponse, draftResponse] = await Promise.all(promises);
      // Return the most recently updated version
      if (publishedResponse?.data && draftResponse?.data) {
        const publishedDate = new Date(publishedResponse.data.updatedAt);
        const draftDate = new Date(draftResponse.data.updatedAt);
        return draftDate > publishedDate
          ? (draftResponse as TicketArticleResponse)
          : (publishedResponse as TicketArticleResponse);
      } else if (publishedResponse?.data) {
        return publishedResponse as TicketArticleResponse;
      } else if (draftResponse?.data) {
        return draftResponse as TicketArticleResponse;
      } else {
        throw new Error('Article not found');
      }
    }

    // For specific status or default behavior
    const queryOptions: Record<string, unknown> = {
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
    };

    if (status === 'draft') {
      queryOptions.status = 'draft';
    } else if (status === 'published') {
      queryOptions.status = 'published';
    }

    const response = await ticketArticles.findOne(documentId, queryOptions);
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
  data: CreateTicketArticleData,
  status?: 'draft' | 'published'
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
      status: status || 'draft',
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
  data: UpdateTicketArticleData,
  status?: 'draft' | 'published'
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

    const updateOptions: Record<string, unknown> = {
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
    };

    // Add status if provided
    if (status) {
      updateOptions.status = status;
    }

    const response = await ticketArticles.update(
      documentId,
      updateData,
      updateOptions
    );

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

// Get all ticket articles including both draft and published with advanced filtering
export async function getAllTicketArticles({
  page = 1,
  pageSize = 20,
  filters,
  sort = ['updatedAt:desc'],
}: {
  page?: number;
  pageSize?: number;
  filters?: {
    searchTerm?: string;
    article_type?: string;
    continent?: string;
    country?: string;
    province?: string;
    airline?: string;
    trip_type?: string;
    status?: 'published' | 'published_with_draft' | 'draft_only' | 'all'; // This is for publication status (status_display)
    is_featured?: boolean;
    is_active?: boolean; // This is for active/inactive status
  };
  sort?: string[];
}): Promise<TicketArticleListResponse> {
  try {
    const ticketArticles = strapiClient.collection('ticket-articles');

    // Prepare base query parameters (excluding is_active filter for now)
    const baseQueryParams: Record<string, unknown> = {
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
      pagination: { limit: 500 }, // Get enough records for potential filtering
      sort,
    };

    // Apply search filter
    if (filters?.searchTerm) {
      baseQueryParams.filters = {
        ...((baseQueryParams.filters as object) || {}),
        $or: [
          { title: { $containsi: filters.searchTerm } },
          { description: { $containsi: filters.searchTerm } },
          { keywords: { $containsi: filters.searchTerm } },
        ],
      };
    }

    // Apply other filters (NOT is_active - we'll handle that after processing)
    if (filters?.article_type) {
      baseQueryParams.filters = {
        ...((baseQueryParams.filters as object) || {}),
        article_type: { $eq: filters.article_type },
      };
    }

    if (filters?.continent) {
      baseQueryParams.filters = {
        ...((baseQueryParams.filters as object) || {}),
        continent: { $eq: filters.continent },
      };
    }

    if (filters?.country) {
      baseQueryParams.filters = {
        ...((baseQueryParams.filters as object) || {}),
        country: { $eq: filters.country },
      };
    }

    if (filters?.province) {
      baseQueryParams.filters = {
        ...((baseQueryParams.filters as object) || {}),
        province: { $eq: filters.province },
      };
    }

    if (filters?.airline) {
      baseQueryParams.filters = {
        ...((baseQueryParams.filters as object) || {}),
        airline: { $eq: filters.airline },
      };
    }

    if (filters?.trip_type) {
      baseQueryParams.filters = {
        ...((baseQueryParams.filters as object) || {}),
        trip_type: { $eq: filters.trip_type },
      };
    }

    if (filters?.is_featured !== undefined) {
      baseQueryParams.filters = {
        ...((baseQueryParams.filters as object) || {}),
        is_featured: { $eq: filters.is_featured },
      };
    }    // Determine which status to fetch based on publication status filter
    const fetchPublished = true;
    const fetchDraft = true;

    // For specific status filters, we might still need both to determine the correct status_display
    if (filters?.status === 'published') {
      // For published filter, we need both to identify pure 'published' vs 'published_with_draft'
      // Will filter in post-processing
    } else if (filters?.status === 'draft_only') {
      // For draft_only, we primarily need drafts but also published to compare
      // Will filter in post-processing    } else if (filters?.status === 'published_with_draft') {
      // Need both to identify published_with_draft status
      // Will filter in post-processing
    }
    // For 'all' or undefined, fetch both (default behavior)

    // Fetch articles based on status requirements
    const promises: Promise<TicketArticleListResponse>[] = [];

    if (fetchPublished) {
      promises.push(
        ticketArticles.find({
          ...baseQueryParams,
          status: 'published',
        }) as Promise<TicketArticleListResponse>
      );
    }

    if (fetchDraft) {
      promises.push(
        ticketArticles.find({
          ...baseQueryParams,
          status: 'draft',
        }) as Promise<TicketArticleListResponse>
      );
    }

    const responses = await Promise.all(promises);

    // Combine responses and group by documentId
    const articleGroups = new Map<
      string,
      {
        published?: TicketArticleDocument;
        draft?: TicketArticleDocument;
      }
    >();

    responses.forEach((response, index) => {
      if (response?.data) {
        const isPublished =
          (fetchPublished && index === 0) || (!fetchDraft && index === 0);

        response.data.forEach((article: TicketArticleDocument) => {
          if (!articleGroups.has(article.documentId)) {
            articleGroups.set(article.documentId, {});
          }

          const group = articleGroups.get(article.documentId)!;
          if (isPublished) {
            group.published = article;
          } else {
            group.draft = article;
          }
        });
      }
    });    // Process each group to determine final status
    const finalArticles: TicketArticleDocument[] = [];

    for (const [, group] of articleGroups) {
      const { published, draft } = group;      // CASE 1: Có cả xuất bản và nháp => kiểm tra ngày
      if (published && draft) {
        const publishedDate = new Date(published.updatedAt);
        const draftDate = new Date(draft.updatedAt);

        if (publishedDate.getTime() === draftDate.getTime()) {
          // Same update time = xuất bản
          finalArticles.push({ 
            ...published, 
            status_display: 'published'
          });
        } else {
          // Dates differ = có bản nháp mới hơn  
          finalArticles.push({ 
            ...published, // Dùng published để hiển thị, nhưng lấy is_active từ draft
            is_active: draft.is_active, // Lấy trạng thái hoạt động từ draft
            status_display: 'published_with_draft'
          });
        }
        continue;
      }

      // CASE 2: Có xuất bản không nháp => xuất bản
      if (published && !draft) {
        finalArticles.push({ 
          ...published, 
          status_display: 'published'
        });
        continue;
      }

      // CASE 3: Có bản nháp không có xuất bản => nháp
      if (draft && !published) {
        finalArticles.push({ 
          ...draft,
          status_display: 'draft_only'
        });
        continue;
      }
    }// Apply is_active filter AFTER processing status_display
    let filteredArticles = finalArticles;
    if (filters?.is_active !== undefined) {
      filteredArticles = finalArticles.filter(article => article.is_active === filters.is_active);
    }    // Apply status_display filter if specified
    if (filters?.status && filters.status !== 'all') {
      filteredArticles = filteredArticles.filter(article => {        switch (filters.status) {
          case 'published':
            return article.status_display === 'published';
          case 'published_with_draft':
            return article.status_display === 'published_with_draft';
          case 'draft_only':
            return article.status_display === 'draft_only';
          default:
            return true;
        }
      });
    }

    // Sort filtered articles based on the sort parameter
    filteredArticles.sort((a, b) => {
      if (sort[0] === 'updatedAt:desc') {
        return (
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
        );
      } else if (sort[0] === 'updatedAt:asc') {
        return (
          new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime()
        );
      } else if (sort[0] === 'createdAt:desc') {
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      } else if (sort[0] === 'createdAt:asc') {
        return (
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        );
      } else if (sort[0] === 'title:asc') {
        return a.title.localeCompare(b.title);
      } else if (sort[0] === 'title:desc') {
        return b.title.localeCompare(a.title);
      }
      return 0;
    });

    // Paginate results manually since we've combined results from two queries
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedArticles = filteredArticles.slice(startIndex, endIndex);

    // Create a merged response
    const response: TicketArticleListResponse = {
      data: paginatedArticles,
      meta: {
        pagination: {
          page,
          pageSize,
          total: filteredArticles.length,
          pageCount: Math.ceil(filteredArticles.length / pageSize),
        },
      },
    };

    return response;
  } catch (error) {
    console.error('Error getting all ticket articles:', error);
    throw new Error('Không thể tải danh sách bài viết');
  }
}
