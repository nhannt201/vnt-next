import type { Pagination } from './strapi';

// Media File interface based on Strapi Upload plugin
export interface MediaFile {
  id: number;
  name: string;
  alternativeText?: string;
  caption?: string;
  width?: number;
  height?: number;
  formats?: {
    thumbnail?: MediaFormat;
    small?: MediaFormat;
    medium?: MediaFormat;
    large?: MediaFormat;
  };
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl?: string;
  provider: string;
  provider_metadata?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  createdBy?: string | { username?: string; email?: string };
}

export interface MediaFormat {
  name: string;
  hash: string;
  ext: string;
  mime: string;
  width: number;
  height: number;
  size: number;
  url: string;
}

// Media Response types for API
export interface MediaResponse {
  data: MediaFile[];
  meta: {
    pagination: Pagination;
  };
}

export interface SingleMediaResponse {
  data: MediaFile;
  meta: Record<string, unknown>;
}

// Upload response
export type UploadResponse = MediaFile;

// Media filters and query params
export interface MediaFilters {
  mime?: { $contains?: string };
  name?: { $containsi?: string };
  alternativeText?: { $containsi?: string };
  caption?: { $containsi?: string };
  $or?: Array<{
    name?: { $containsi: string };
    alternativeText?: { $containsi: string };
    caption?: { $containsi: string };
  }>;
}

export interface MediaQueryParams {
  sort?: string[];
  filters?: MediaFilters;
}

// Update data interface
export interface UpdateMediaData {
  name?: string;
  alternativeText?: string;
  caption?: string;
}
