'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { debounce } from 'lodash';
import { Globe, Settings, Code, FileText } from 'lucide-react';

// Actions
import { getProvinces } from '@/actions/provinces';
import { getAirlines } from '@/actions/airlines';
import { getCountries } from '@/actions/countries';
import { checkSlugExists } from '@/actions/ticket-articles';

// Types
import { ArticleType, RedirectMode, TripType } from '@/types/ticket-article';
import { CountryDocument } from '@/types/country';
import { ProvinceDocument } from '@/types/province';
import { AirlineDocument } from '@/types/airline';
import { MediaFile } from '@/types/media';
import { MediaSelectionResult } from '@/components/organisms/MediaSelectionModal';

// Components
import MediaSelectionModal from '@/components/organisms/MediaSelectionModal';
import { FormProvider } from './components/FormContext';
import FormHeader from './components/FormHeader';
import TabNavigation from './components/TabNavigation';
import ContentTab from './components/ContentTab';
import SEOTab from './components/SEOTab';
import CategoryTab from './components/CategoryTab';
import SettingsTab from './components/SettingsTab';
import CustomCSSTab from './components/CustomCSSTab';

// Types
import {
  AdminTicketArticleFormTemplateProps,
  FormData,
  TabConfig,
} from './types';

export default function AdminTicketArticleFormTemplate({
  article,
  countries = [],
  provinces = [],
  airlines = [],
  onSave,
  onPreview,
  mode,
}: AdminTicketArticleFormTemplateProps) {
  const [activeTab, setActiveTab] = useState('content');
  const [showThumbnailModal, setShowThumbnailModal] = useState(false);
  const [slugGenerated, setSlugGenerated] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [isUnpublishing, setIsUnpublishing] = useState(false);
  // Dynamic data states
  const [dynamicProvinces, setDynamicProvinces] =
    useState<ProvinceDocument[]>(provinces);
  const [dynamicAirlines, setDynamicAirlines] =
    useState<AirlineDocument[]>(airlines);
  const [dynamicCountries, setDynamicCountries] = useState<CountryDocument[]>(
    []
  );
  const [isLoadingProvinces, setIsLoadingProvinces] = useState(false);
  const [isLoadingAirlines, setIsLoadingAirlines] = useState(false);
  const [isLoadingCountries, setIsLoadingCountries] = useState(false);
  // Slug checking states
  const [isCheckingSlug, setIsCheckingSlug] = useState(false);
  const [slugExists, setSlugExists] = useState(false);
  const [slugError, setSlugError] = useState<string | null>(null);

  // Thumbnail MediaFile state
  const [thumbnailMediaFile, setThumbnailMediaFile] = useState<
    MediaFile | undefined
  >(article?.thumbnail);
  // Form data
  const [formData, setFormData] = useState<FormData>({
    title: '',
    slug: '',
    description: '',
    content: '',
    custom_css: '',
    thumbnail: undefined,
    keywords: '',
    is_featured: false,
    show_table_of_contents: false,
    is_active: false,
    redirect_enabled: false,
    redirect_mode: 'redirect_301' as RedirectMode,
    redirect_url: '',
    article_type: 'international' as ArticleType,
    continent: undefined,
    country: '',
    province: '',
    airline: '',
    trip_type: 'one-way' as TripType,
    meta_title: '',
    meta_description: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Tab configuration
  const tabs: TabConfig[] = [
    { id: 'content', label: 'Nội dung', icon: FileText },
    { id: 'seo', label: 'SEO & Meta', icon: Globe },
    { id: 'category', label: 'Phân loại', icon: FileText },
    { id: 'settings', label: 'Cài đặt', icon: Settings },
    { id: 'css', label: 'Custom CSS', icon: Code },
  ];
  // Initialize form data from article
  useEffect(() => {
    if (article && mode === 'edit') {
      setFormData({
        title: article.title || '',
        slug: article.slug || '',
        description: article.description || '',
        content: article.content || '',
        custom_css: article.custom_css || '',
        thumbnail: article.thumbnail?.id || undefined,
        keywords: article.keywords || '',
        is_featured: article.is_featured || false,
        show_table_of_contents: article.show_table_of_contents || false,
        is_active: article.is_active || false,
        redirect_enabled: article.redirect_enabled || false,
        redirect_mode: article.redirect_mode || 'redirect_301',
        redirect_url: article.redirect_url || '',
        article_type: article.article_type || 'international',
        continent: article.continent || undefined,
        country:
          typeof article.country === 'string'
            ? article.country
            : (
                article.country?.documentId ||
                article.country?.id ||
                ''
              ).toString(),
        province:
          typeof article.province === 'string'
            ? article.province
            : (
                article.province?.documentId ||
                article.province?.id ||
                ''
              ).toString(),
        airline:
          typeof article.airline === 'string'
            ? article.airline
            : (
                article.airline?.documentId ||
                article.airline?.id ||
                ''
              ).toString(),
        trip_type: article.trip_type || 'one-way',
        meta_title: article.meta_title || '',
        meta_description: article.meta_description || '',
      });
      setSlugGenerated(true);
    }
  }, [article, mode]);
  // Auto-populate logic removed - let users choose freely
  // Fetch countries when continent changes
  useEffect(() => {
    const fetchCountriesByContinent = async () => {
      if (!formData.continent) {
        setDynamicCountries([]);
        return;
      }

      try {
        setIsLoadingCountries(true);
        const countriesResponse = await getCountries({
          continent: formData.continent,
          pageSize: 100,
        });
        setDynamicCountries(countriesResponse.data || []);
      } catch (error) {
        console.error('Error fetching countries:', error);
        setDynamicCountries([]);
      } finally {
        setIsLoadingCountries(false);
      }
    };

    fetchCountriesByContinent();
  }, [formData.continent]);

  // Fetch provinces and airlines when country changes
  useEffect(() => {
    const fetchDynamicData = async () => {
      if (!formData.country) {
        setDynamicProvinces([]);
        setDynamicAirlines([]);
        return;
      } // Find the country to get its code
      const selectedCountry = [...countries, ...dynamicCountries].find(
        (country) =>
          String(country.documentId || country.id || '') === formData.country
      );

      console.log('Main Component - Fetching Data Debug:', {
        selectedCountryId: formData.country,
        allCountries: countries.length,
        dynamicCountries: dynamicCountries.length,
        foundCountry: selectedCountry,
        countryCode: selectedCountry?.code,
      });

      if (!selectedCountry) {
        console.log('No country found for ID:', formData.country);
        return;
      }
      try {
        // Fetch provinces by country code
        setIsLoadingProvinces(true);
        console.log(
          '🔍 Fetching provinces for country code:',
          selectedCountry.code
        );
        const provincesResponse = await getProvinces({
          country: selectedCountry.code,
          pageSize: 100,
        });
        console.log('📍 Provinces API response:', provincesResponse);
        setDynamicProvinces(provincesResponse.data || []);
        console.log(
          '✅ Provinces loaded:',
          provincesResponse.data?.length || 0
        );
      } catch (error) {
        console.error('❌ Error fetching provinces:', error);
        setDynamicProvinces([]);
      } finally {
        setIsLoadingProvinces(false);
      }

      try {
        // Fetch airlines by country ID (not code!)
        setIsLoadingAirlines(true);
        console.log('🔍 Fetching airlines for country ID:', formData.country);
        const airlinesResponse = await getAirlines({
          country: formData.country,
          pageSize: 100,
        });
        console.log('✈️ Airlines API response:', airlinesResponse);
        setDynamicAirlines(airlinesResponse.data || []);
        console.log('✅ Airlines loaded:', airlinesResponse.data?.length || 0);
      } catch (error) {
        console.error('❌ Error fetching airlines:', error);
        setDynamicAirlines([]);
      } finally {
        setIsLoadingAirlines(false);
      }
    };
    fetchDynamicData();
  }, [formData.country, countries, dynamicCountries]);
  // Debounced slug checking
  const debouncedCheckSlug = useCallback(
    (slug: string) => {
      const checkSlug = debounce(async (slugToCheck: string) => {
        if (!slugToCheck.trim() || !slugGenerated) return;

        setIsCheckingSlug(true);
        setSlugError(null);

        try {
          const result = await checkSlugExists(
            slugToCheck,
            mode === 'edit' ? article?.documentId : undefined
          );

          if (result.error) {
            setSlugError(result.error);
          } else {
            setSlugExists(result.exists);
          }
        } catch (error) {
          console.error('Error checking slug:', error);
          setSlugError('Có lỗi xảy ra khi kiểm tra slug');
        } finally {
          setIsCheckingSlug(false);
        }
      }, 500);

      checkSlug(slug);
    },
    [mode, article?.documentId, slugGenerated]
  );

  // Check slug when it changes
  useEffect(() => {
    if (formData.slug && slugGenerated) {
      debouncedCheckSlug(formData.slug);
    }
  }, [formData.slug, debouncedCheckSlug, slugGenerated]);

  // Generate slug from title
  const generateSlug = (title: string): string => {
    return title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim()
      .replace(/^-|-$/g, '');
  };
  // Update form data
  const updateFormData = (
    field: keyof FormData,
    value: string | boolean | number
  ) => {
    setFormData((prev) => {
      const newData = { ...prev, [field]: value };

      // Auto-generate slug from title if not manually edited
      if (field === 'title' && !slugGenerated) {
        newData.slug = generateSlug(value as string);
      }

      // Reset dependent fields when parent fields change
      if (field === 'article_type') {
        newData.continent = undefined;
        newData.country = '';
        newData.province = '';
        newData.airline = '';
      } else if (field === 'continent') {
        newData.country = '';
        newData.province = '';
        newData.airline = '';
      } else if (field === 'country') {
        newData.province = '';
        newData.airline = '';
      }

      return newData;
    });

    // Clear field-specific errors
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  // Form validation
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Tiêu đề là bắt buộc';
    }

    if (!formData.slug.trim()) {
      newErrors.slug = 'Slug là bắt buộc';
    } else if (slugExists) {
      newErrors.slug = 'Slug này đã được sử dụng';
    }

    if (!formData.content.trim()) {
      newErrors.content = 'Nội dung là bắt buộc';
    }

    if (formData.article_type === 'international' && !formData.continent) {
      newErrors.continent = 'Châu lục là bắt buộc cho bài viết quốc tế';
    }

    if (!formData.country) {
      newErrors.country = 'Quốc gia là bắt buộc';
    }

    if (formData.redirect_enabled && !formData.redirect_url.trim()) {
      newErrors.redirect_url =
        'URL chuyển hướng là bắt buộc khi bật chuyển hướng';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (publish = false) => {
    if (!validateForm()) return;

    const action = publish ? setIsPublishing : setIsPublishing;
    action(true);

    try {
      await onSave({
        title: formData.title.trim(),
        slug: formData.slug.trim(),
        description: formData.description.trim(),
        content: formData.content,
        custom_css: formData.custom_css,
        thumbnail: formData.thumbnail || undefined,
        keywords: formData.keywords.trim(),
        is_featured: formData.is_featured,
        show_table_of_contents: formData.show_table_of_contents,
        is_active: publish,
        redirect_enabled: formData.redirect_enabled,
        redirect_mode: formData.redirect_mode,
        redirect_url: formData.redirect_url.trim(),
        article_type: formData.article_type,
        continent: formData.continent,
        country: formData.country || undefined,
        province: formData.province || undefined,
        airline: formData.airline || undefined,
        trip_type: formData.trip_type,
        meta_title: formData.meta_title.trim(),
        meta_description: formData.meta_description.trim(),
      });
    } finally {
      action(false);
    }
  };

  // Handle publish/unpublish for edit mode
  const handlePublish = () => handleSubmit(true);
  const handleSaveDraft = () => handleSubmit(false);
  const handleUnpublish = async () => {
    setIsUnpublishing(true);
    try {
      await handleSubmit(false);
    } finally {
      setIsUnpublishing(false);
    }
  }; // Handle thumbnail selection
  const handleThumbnailSelect = (result: MediaSelectionResult) => {
    if (result.file) {
      updateFormData('thumbnail', result.file.id);
      setThumbnailMediaFile(result.file); // Update the MediaFile for display
    }
    setShowThumbnailModal(false);
  }; // Create form context value
  const formContextValue = {
    formData,
    errors,
    updateFormData,
    validateForm,
    mode,
    countries,
    provinces,
    airlines,
    dynamicProvinces,
    dynamicAirlines,
    dynamicCountries,
    isLoadingProvinces,
    isLoadingAirlines,
    isLoadingCountries,
    isCheckingSlug,
    slugExists,
    slugError,
    thumbnailMediaFile, // Pass the current MediaFile for display
  };

  return (
    <FormProvider value={formContextValue}>
      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Header */}
        <FormHeader
          mode={mode}
          article={article}
          formData={formData}
          onPreview={onPreview}
          onSaveDraft={handleSaveDraft}
          onPublish={handlePublish}
          onUnpublish={handleUnpublish}
          isPublishing={isPublishing}
          isUnpublishing={isUnpublishing}
        />
        {/* Form */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          {/* Tab Navigation */}
          <TabNavigation
            tabs={tabs}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />

          {/* Tab Content */}
          <div className="min-h-[500px]">
            {activeTab === 'content' && (
              <ContentTab
                onThumbnailSelect={() => setShowThumbnailModal(true)}
                setSlugGenerated={setSlugGenerated}
              />
            )}
            {activeTab === 'seo' && <SEOTab />}
            {activeTab === 'category' && <CategoryTab />}
            {activeTab === 'settings' && <SettingsTab />}
            {activeTab === 'css' && <CustomCSSTab />}
          </div>
        </div>{' '}
        {/* Thumbnail Selection Modal */}
        {showThumbnailModal && (
          <MediaSelectionModal
            isOpen={showThumbnailModal}
            onClose={() => setShowThumbnailModal(false)}
            onSelect={handleThumbnailSelect}
            mediaType="image"
            multiple={false}
            title="Chọn ảnh đại diện"
          />
        )}
      </div>
    </FormProvider>
  );
}
