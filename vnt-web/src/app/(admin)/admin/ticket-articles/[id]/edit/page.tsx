'use client';

// Force dynamic rendering for admin routes that use cookies/session
export const dynamic = 'force-dynamic';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';

import {
  TicketArticleDocument,
  UpdateTicketArticleData,
} from '@/types/ticket-article';
import { CountryDocument } from '@/types/country';
import { ProvinceDocument } from '@/types/province';
import { AirlineDocument } from '@/types/airline';
import {
  getTicketArticle,
  updateTicketArticle,
} from '@/actions/ticket-articles';
import { getCountries } from '@/actions/countries';
import { getProvinces } from '@/actions/provinces';
import { getAirlines } from '@/actions/airlines';
import AdminTicketArticleEditTemplate from '@/components/templates/AdminTicketArticleFormTemplate/AdminTicketArticleEditTemplate';

export default function EditTicketArticlePage() {
  const params = useParams();
  const router = useRouter();
  const [article, setArticle] = useState<TicketArticleDocument | null>(null);
  const [loading, setLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(true);
  const [countries, setCountries] = useState<CountryDocument[]>([]);
  const [provinces, setProvinces] = useState<ProvinceDocument[]>([]);
  const [airlines, setAirlines] = useState<AirlineDocument[]>([]);

  const articleId = params.id as string;

  // Load initial data
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        setDataLoading(true);

        // Load article, countries, provinces and airlines in parallel
        const [
          articleResponse,
          countriesResponse,
          provincesResponse,
          airlinesResponse,
        ] = await Promise.all([
          getTicketArticle(articleId, 'all'), // Lấy cả draft và published
          getCountries({ populate: ['*'], pageSize: 500 }),
          getProvinces({ populate: ['country'], pageSize: 500 }),
          getAirlines({ populate: ['country'], pageSize: 500 }),
        ]);

        if (articleResponse.data) {
          setArticle(articleResponse.data);
        } else {
          toast.error('Không tìm thấy bài viết');
          router.push('/admin/ticket-articles');
          return;
        }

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
        toast.error('Không thể tải dữ liệu');
        router.push('/admin/ticket-articles');
      } finally {
        setDataLoading(false);
      }
    };

    if (articleId) {
      loadInitialData();
    }
  }, [articleId, router]); // Handle form submission
  const handleSave = async (
    data: UpdateTicketArticleData,
    status?: 'draft' | 'published'
  ) => {
    if (!article) return;

    try {
      setLoading(true);

      // Update the article
      const response = await updateTicketArticle(
        article.documentId,
        data,
        status
      );

      if (response.success && response.data) {
        setArticle(response.data);
        toast.success('Cập nhật bài viết thành công');
        router.push(`/admin/ticket-articles/${article.documentId}`);
      } else {
        toast.error(response.error || 'Không thể cập nhật bài viết');
      }
    } catch (error) {
      console.error('Error updating article:', error);
      toast.error('Không thể cập nhật bài viết. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  // Handle preview
  // const handlePreview = () => {
  //   if (article) {
  //     // Open preview in new tab
  //     // router.push(`/admin/ticket-articles/${article.documentId}`);
  //     toast.error('Chức năng xem trước đang phát triển');
  //   }
  // };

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

  if (!article) {
    return null;
  }
  return (
    <AdminTicketArticleEditTemplate
      article={article}
      countries={countries}
      provinces={provinces}
      airlines={airlines}
      onSave={handleSave}
      // onPreview={handlePreview}
      loading={loading}
    />
  );
}
