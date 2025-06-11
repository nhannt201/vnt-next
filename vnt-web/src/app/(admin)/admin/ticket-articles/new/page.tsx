'use client';

// Force dynamic rendering for admin routes that use cookies/session
export const dynamic = 'force-dynamic';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';

import { CreateTicketArticleData } from '@/types/ticket-article';
import { CountryDocument } from '@/types/country';
import { ProvinceDocument } from '@/types/province';
import { AirlineDocument } from '@/types/airline';
import { createTicketArticle } from '@/actions/ticket-articles';
import { getCountries } from '@/actions/countries';
import { getProvinces } from '@/actions/provinces';
import { getAirlines } from '@/actions/airlines';
import AdminTicketArticleFormTemplate from '@/components/templates/AdminTicketArticleFormTemplate';

export default function CreateTicketArticlePage() {
  const router = useRouter();
  const [dataLoading, setDataLoading] = useState(true);
  const [countries, setCountries] = useState<CountryDocument[]>([]);
  const [provinces, setProvinces] = useState<ProvinceDocument[]>([]);
  const [airlines, setAirlines] = useState<AirlineDocument[]>([]);

  // Load initial data
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        setDataLoading(true); // Load countries, provinces and airlines in parallel
        const [countriesResponse, provincesResponse, airlinesResponse] =
          await Promise.all([
            getCountries({ populate: ['*'], pageSize: 1000 }),
            getProvinces({ populate: ['country'], pageSize: 1000 }),
            getAirlines({ populate: ['country'], pageSize: 1000 }),
          ]);

        if (countriesResponse.data) {
          setCountries(countriesResponse.data);
        }

        if (provincesResponse.data) {
          setProvinces(provincesResponse.data);
        }

        if (airlinesResponse.data) {
          setAirlines(airlinesResponse.data);
        }
      } catch (error) {
        console.error('Error loading initial data:', error);
        toast.error('Không thể tải dữ liệu khởi tạo');
      } finally {
        setDataLoading(false);
      }
    };

    loadInitialData();
  }, []); // Handle form submission
  const handleSave = async (
    data: CreateTicketArticleData,
    status?: 'draft' | 'published'
  ) => {
    try {
      // Create the article
      const response = await createTicketArticle(data, status);
      if (response.success && response.data) {
        toast.success('Tạo bài viết thành công');
        router.push('/admin/ticket-articles');
      } else {
        toast.error(response.error || 'Không thể tạo bài viết');
      }
    } catch (error) {
      console.error('Error creating article:', error);
      toast.error('Không thể tạo bài viết. Vui lòng thử lại.');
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
      airlines={airlines}
      onSave={handleSave}
      onPreview={handlePreview}
      mode="create"
    />
  );
}
