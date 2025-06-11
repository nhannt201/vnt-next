import type { MediaFile } from './media';
import type {
  Document,
  DocumentResponse,
  DocumentResponseCollection,
} from './strapi';
import type { CountryDocument } from './country';
import type { ProvinceDocument } from './province';
import type { AirlineDocument } from './airline';

// Ticket Article enums
export type ArticleType = 'international' | 'domestic';
export type Continent =
  | 'asia'
  | 'europe'
  | 'north_america'
  | 'south_america'
  | 'africa'
  | 'oceania'
  | 'antarctica';
export type TripType = 'one-way' | 'round-trip';
export type RedirectMode = 'redirect_301' | 'redirect_302';

// Ticket Article interface - extends Strapi Document
export interface TicketArticleDocument extends Document {
  title: string;
  slug: string;
  description?: string;
  content: string;
  custom_css?: string;
  thumbnail?: MediaFile;
  keywords?: string;
  is_featured: boolean;
  show_table_of_contents: boolean;
  is_active: boolean;
  redirect_enabled: boolean;
  redirect_mode: RedirectMode;
  redirect_url?: string;
  article_type: ArticleType;
  continent?: Continent;
  country?: CountryDocument | string; // Relation to Country
  province?: ProvinceDocument | string; // Relation to Province
  airline?: AirlineDocument | string; // Relation to Airline
  trip_type: TripType;
  view_count: number;
  meta_title?: string;
  meta_description?: string;  // Status display for template rendering
  status_display?: 'published' | 'published_with_draft' | 'draft_only';
}

// Use the base types directly
export type TicketArticleListResponse =
  DocumentResponseCollection<TicketArticleDocument>;
export type TicketArticleResponse = DocumentResponse<TicketArticleDocument>;

// Form data interfaces for creating/updating ticket articles
export interface CreateTicketArticleData {
  title: string;
  slug: string;
  description?: string;
  content: string;
  custom_css?: string;
  thumbnail?: number; // MediaFile ID
  keywords?: string;
  is_featured?: boolean;
  show_table_of_contents?: boolean;
  is_active?: boolean;
  redirect_enabled?: boolean;
  redirect_mode?: RedirectMode;
  redirect_url?: string;
  article_type: ArticleType;
  continent?: Continent;
  country?: string; // Country documentId
  province?: string; // Province documentId
  airline?: string; // Airline documentId
  trip_type?: TripType;
  meta_title?: string;
  meta_description?: string;
}

// Use Partial directly
export type UpdateTicketArticleData = Partial<CreateTicketArticleData>;

// Filter and query interfaces
export interface TicketArticleFilters {
  title?: { $containsi?: string };
  slug?: { $eq?: string };
  article_type?: { $eq?: ArticleType };
  continent?: { $eq?: Continent };
  country?: string; // Country documentId
  province?: string; // Province documentId
  airline?: string; // Airline documentId
  is_featured?: boolean;
  is_active?: boolean;
  trip_type?: { $eq?: TripType };
  search?: string;
  $or?: Array<{
    title?: { $containsi?: string };
    description?: { $containsi?: string };
    keywords?: { $containsi?: string };
  }>;
}

export interface TicketArticleQueryParams {
  page?: number;
  pageSize?: number;
  sort?: string;
  filters?: TicketArticleFilters;
}

// Form validation types
export interface TicketArticleFormErrors {
  title?: string;
  slug?: string;
  content?: string;
  article_type?: string;
  country?: string;
  general?: string;
}

// Draft/publish status
export interface ArticleStatus {
  isDraft: boolean;
  isPublished: boolean;
  canPublish: boolean;
  canUnpublish: boolean;
}
