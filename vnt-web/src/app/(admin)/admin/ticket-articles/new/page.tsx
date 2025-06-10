'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';

import { CreateTicketArticleData } from '@/types/ticket-article';
import { CountryDocument } from '@/types/country';
import { ProvinceDocument } from '@/types/province';
import { createTicketArticle } from '@/actions/ticket-articles';
import { getCountries } from '@/actions/countries';
import { getProvinces } from '@/actions/provinces';
import AdminTicketArticleFormTemplate from '@/components/templates/AdminTicketArticleFormTemplate';

export default function CreateTicketArticlePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(true);
  const [countries, setCountries] = useState<CountryDocument[]>([]);
  const [provinces, setProvinces] = useState<ProvinceDocument[]>([]);

  // Load initial data
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        setDataLoading(true);
        // Load countries and provinces in parallel
        const [countriesResponse, provincesResponse] = await Promise.all([
          getCountries({ populate: ['*'] }),
          getProvinces({ populate: ['country'] }),
        ]);

        if (countriesResponse.data) {
          setCountries(countriesResponse.data);
        }

        if (provincesResponse.data) {
          setProvinces(provincesResponse.data);
        }
      } catch (error) {
        console.error('Error loading initial data:', error);
        toast.error('Không thể tải dữ liệu khởi tạo');
      } finally {
        setDataLoading(false);
      }
    };

    loadInitialData();
  }, []);
  // Handle form submission
  const handleSave = async (data: CreateTicketArticleData) => {
    try {
      setLoading(true);

      // Create the article
      const response = await createTicketArticle(data);

      if (response.success && response.data) {
        toast.success('Tạo bài viết thành công');
        router.push(`/admin/ticket-articles/${response.data.documentId}`);
      } else {
        toast.error(response.error || 'Không thể tạo bài viết');
      }
    } catch (error) {
      console.error('Error creating article:', error);
      toast.error('Không thể tạo bài viết. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  // Handle preview
  const handlePreview = () => {
    // Implement preview functionality
    // Could open a modal or navigate to a preview page
    toast('Tính năng xem trước đang được phát triển');
  };

  if (dataLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="flex items-center space-x-2">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
          <span className="text-gray-600">Đang tải dữ liệu...</span>
        </div>
      </div>
    );
  }

  return (
    <AdminTicketArticleFormTemplate
      countries={countries}
      provinces={provinces}
      onSave={handleSave}
      onPreview={handlePreview}
      loading={loading}
      mode="create"
    />
  );
}
