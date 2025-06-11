import {
  TicketArticleDocument,
  CreateTicketArticleData,
  ArticleType,
  TripType,
  Continent,
  RedirectMode,
} from '@/types/ticket-article';
import { CountryDocument } from '@/types/country';
import { ProvinceDocument } from '@/types/province';
import { AirlineDocument } from '@/types/airline';
import { MediaFile } from '@/types/media';

export interface FormData {
  title: string;
  slug: string;
  description: string;
  content: string;
  custom_css: string;
  thumbnail?: number;
  keywords: string;
  is_featured: boolean;
  show_table_of_contents: boolean;
  is_active: boolean;
  redirect_enabled: boolean;
  redirect_mode: RedirectMode;
  redirect_url: string;
  article_type: ArticleType;
  continent?: Continent;
  country?: string;
  province?: string;
  airline?: string;
  trip_type: TripType;
  meta_title: string;
  meta_description: string;
}

export interface AdminTicketArticleFormTemplateProps {
  article?: TicketArticleDocument;
  countries: CountryDocument[];
  provinces: ProvinceDocument[];
  airlines: AirlineDocument[];
  onSave: (
    data: CreateTicketArticleData,
    status?: 'draft' | 'published'
  ) => Promise<void>;
  onPreview?: () => void;
  mode: 'create' | 'edit';
}

export interface FormContextType {
  formData: FormData;
  errors: Record<string, string>;
  updateFormData: (
    field: keyof FormData,
    value: string | boolean | number
  ) => void;
  validateForm: () => boolean;
  mode: 'create' | 'edit';
  countries: CountryDocument[];
  provinces: ProvinceDocument[];
  airlines: AirlineDocument[];
  dynamicProvinces: ProvinceDocument[];
  dynamicAirlines: AirlineDocument[];
  dynamicCountries: CountryDocument[];
  isLoadingProvinces: boolean;
  isLoadingAirlines: boolean;
  isLoadingCountries: boolean;
  isCheckingSlug: boolean;
  slugExists: boolean;
  slugError: string | null;
  // Add thumbnail media file for display
  thumbnailMediaFile?: MediaFile;
}

export interface TabConfig {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}
