// Strapi Document interface - based on the new Strapi v5 structure
export interface Document {
  documentId: string;
  createdAt: string;
  updatedAt: string;
  [key: string]: unknown;
}

export interface Pagination {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface ResponseMeta {
  pagination?: Pagination;
}

export interface DocumentResponse<T extends Document = Document> {
  data: T;
  meta: ResponseMeta;
}

export interface DocumentResponseCollection<T extends Document = Document> {
  data: T[];
  meta: ResponseMeta;
}

export interface BaseQueryParams {
  populate?: string | string[] | Record<string, unknown>;
  fields?: string[];
  filters?: Record<string, unknown>;
  locale?: string;
  status?: 'draft' | 'published';
  sort?: string | string[];
  pagination?: {
    page?: number;
    pageSize?: number;
    withCount?: boolean;
    start?: number;
    limit?: number;
  };
}

// Error response interface
export interface StrapiError {
  status: number;
  name: string;
  message: string;
  details?: Record<string, unknown>;
}
