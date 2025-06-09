import Image from 'next/image';
import ArticleCategoryCard from '@/components/molecules/ArticleCategoryCard';
import Breadcrumb from '@/components/molecules/Breadcrumb';
import { ExploreCardProps } from '@/components/organisms/ExploreCard';
import { ThumbsUp, Share2 } from 'lucide-react';
import dynamic from 'next/dynamic';

// Lazy load non-critical components
const RelatedArticles = dynamic(
  () => import('@/components/organisms/RelatedArticles'),
  {
    loading: () => null,
  }
);

const RegistrationForm = dynamic(
  () => import('@/components/organisms/RegistrationForm'),
  {
    loading: () => null,
  }
);

const FlightLinksSection = dynamic(
  () => import('@/components/organisms/FlightLinksSection'),
  {
    loading: () => null,
  }
);

interface ArticleContentProps {
  title: string;
}

function ArticleContent({ title }: ArticleContentProps) {
  // Mock data for categories
  const categories = [
    'Những lý do để mua vé máy bay đi Hàn Quốc tháng 10',
    'Thông tin khuyến mãi vé máy bay đi Hàn Quốc tháng 10',
    'Một số mẹo du lịch Hàn Quốc tháng 10',
    'Mua vé máy bay đi Hàn Quốc Tháng 10 tại VIETNAM TICKETS',
  ];

  // Mock content sections
  const contentSections = [
    {
      title: 'NHỮNG LÝ DO ĐỂ MUA VÉ MÁY BAY ĐI HÀN QUỐC THÁNG 10',
      content: `<p>Tháng 10 là thời điểm lý tưởng để du lịch Hàn Quốc với thời tiết mát mẻ, khí hậu dễ chịu. Đây cũng là mùa thu đẹp nhất trong năm tại xứ sở kim chi với những cảnh sắc thiên nhiên tuyệt đẹp.</p>
                <p>Giá vé máy bay trong tháng 10 thường có nhiều chương trình khuyến mãi hấp dẫn, giúp bạn tiết kiệm chi phí đáng kể cho chuyến du lịch của mình.</p>`,
    },
    {
      title: 'THÔNG TIN KHUYẾN MÃI VÉ MÁY BAY ĐI HÀN QUỐC THÁNG 10',
      content: `<p>Vietnam Tickets hiện đang có nhiều chương trình khuyến mãi đặc biệt cho vé máy bay đi Hàn Quốc trong tháng 10:</p>
                <ul><li>Giảm giá lên đến 30% cho các chuyến bay của Korean Air</li>
                <li>Ưu đãi đặc biệt cho khách hàng đặt vé sớm</li>
                <li>Tặng voucher khách sạn khi mua vé khứ hồi</li></ul>`,
    },
    {
      title: 'MỘT SỐ MẸO DU LỊCH HÀN QUỐC THÁNG 10',
      content: `<p>Để có chuyến du lịch Hàn Quốc tháng 10 trọn vẹn, bạn nên lưu ý một số điều sau:</p>
                <p>Chuẩn bị quần áo ấm vì thời tiết bắt đầu se lạnh. Nên mang theo áo khoác mỏng và trang phục nhiều lớp.</p>
                <p>Đây là mùa du lịch cao điểm nên nên đặt vé và khách sạn sớm để có giá tốt nhất.</p>`,
    },
    {
      title: 'MUA VÉ MÁY BAY ĐI HÀN QUỐC THÁNG 10 TẠI VIETNAM TICKETS',
      content: `<p>Vietnam Tickets cam kết mang đến cho khách hàng dịch vụ tốt nhất với:</p>
                <ul><li>Giá vé cạnh tranh nhất thị trường</li>
                <li>Hỗ trợ tư vấn 24/7</li>
                <li>Quy trình đặt vé đơn giản, nhanh chóng</li>
                <li>Chính sách hoàn hủy linh hoạt</li></ul>`,
    },
  ];
  // Mock data for related articles
  const relatedArticles: ExploreCardProps[] = [
    {
      id: '1',
      image: '/images/thumbnails/di-quoc-te-1.png',
      title:
        'Chỉ từ 64 USD có ngay vé máy bay Đà Nẵng - Hàn Quốc: Lịch bay rẻ nhất tháng 10',
      description:
        'Vé máy bay Đà Nẵng - Hàn Quốc giá siêu ưu đãi chỉ từ 64 USD ngay hôm nay bay đến xứ sở kim chi.',
      link: '/article/1',
    },
    {
      id: '2',
      image: '/images/thumbnails/di-quoc-te-1.png',
      title:
        'Vé máy bay Hà Nội - Tokyo giá ưu đãi: Khám phá đất nước mặt trời mọc',
      description:
        'Đặt vé máy bay Hà Nội - Tokyo với giá tốt nhất, trải nghiệm văn hóa Nhật Bản độc đáo.',
      link: '/article/2',
    },
    {
      id: '3',
      image: '/images/thumbnails/di-quoc-te-1.png',
      title: 'Du lịch Singapore với vé máy bay siêu tiết kiệm từ TP.HCM',
      description:
        'Khám phá đảo quốc sư tử với vé máy bay TP.HCM - Singapore giá ưu đãi nhất.',
      link: '/article/3',
    },
    {
      id: '4',
      image: '/images/thumbnails/di-quoc-te-1.png',
      title:
        'Vé máy bay đi Thái Lan: Bangkok - Phuket với giá không thể tốt hơn',
      description:
        'Trải nghiệm xứ sở chùa vàng với vé máy bay đi Thái Lan giá rẻ nhất thị trường.',
      link: '/article/4',
    },
    {
      id: '5',
      image: '/images/thumbnails/di-quoc-te-1.png',
      title: 'Malaysia - điểm đến lý tưởng với vé máy bay ưu đãi từ Việt Nam',
      description:
        'Khám phá Malaysia với vé máy bay giá rẻ, trải nghiệm đất nước đa văn hóa.',
      link: '/article/5',
    },
    {
      id: '6',
      image: '/images/thumbnails/di-quoc-te-1.png',
      title: 'Vé máy bay đi Úc: Sydney - Melbourne với ưu đãi đặc biệt',
      description:
        'Khám phá nước Úc xinh đẹp với vé máy bay giá ưu đãi, trải nghiệm thiên nhiên hoang dã.',
      link: '/article/6',
    },
  ];

  // Breadcrumb items
  const breadcrumbItems = [
    { label: 'Trang chủ', href: '/' },
    { label: 'Vé quốc tế', href: '/ve-quoc-te' },
    { label: title }, // No href for current page - let Breadcrumb handle truncation
  ];

  // Generate structured data for SEO
  const generateStructuredData = () => {
    const currentDate = new Date().toISOString();
    return {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: title,
      description: `Hướng dẫn chi tiết về ${title} với những thông tin hữu ích và cập nhật nhất`,
      image: '/images/thumbnails/seoul-thumb.png',
      author: {
        '@type': 'Organization',
        name: 'Vietnam Tickets',
        url: 'https://vietnamtickets.vn',
      },
      publisher: {
        '@type': 'Organization',
        name: 'Vietnam Tickets',
        logo: {
          '@type': 'ImageObject',
          url: 'https://vietnamtickets.vn/logo.png',
        },
      },
      datePublished: currentDate,
      dateModified: currentDate,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `https://vietnamtickets.vn/chi-tiet-bai-viet`,
      },
      articleSection: 'Du lịch',
      keywords: [
        'vé máy bay',
        'du lịch',
        'Vietnam Tickets',
        title.toLowerCase(),
      ],
    };
  };
  return (
    <>
      {/* SEO Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateStructuredData()),
        }}
      />

      <div className="space-y-4 sm:space-y-6 md:bg-transparent md:shadow-none md:mt-0 md:relative md:z-auto md:rounded-none bg-white shadow-lg -mt-6 relative z-10 rounded-t-[15px]">
        {/* First Row - Main Article Content */}
        <div className="w-full bg-transparent md:bg-white p-3 sm:p-4 md:p-[25px]">
          {' '}
          {/* Breadcrumb and Share/Rating Section */}
          <div className="mb-4 sm:mb-6">
            {/* Desktop: Same row, Mobile/Tablet: Stack when needed */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
              {/* Breadcrumb */}
              <div className="flex-1 min-w-0">
                <Breadcrumb items={breadcrumbItems} />
              </div>

              {/* Share and Rating buttons */}
              <div className="flex items-center space-x-2 sm:space-x-3 flex-shrink-0">
                <button className="flex items-center space-x-1 sm:space-x-2 text-gray-700 hover:text-gray-900 text-xs sm:text-sm">
                  <ThumbsUp className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span
                    style={{
                      fontWeight: 400,
                    }}
                    className="text-xs sm:text-sm"
                  >
                    1,2k đánh giá
                  </span>
                </button>
                <div className="w-px h-3 sm:h-4 bg-gray-300"></div>
                <button className="flex items-center text-gray-700 hover:text-gray-900">
                  <Share2 className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="ml-1 text-xs sm:text-sm lg:hidden">
                    Chia sẻ
                  </span>
                </button>
              </div>
            </div>
          </div>
          {/* Article Title */}
          <h1
            className="text-black text-left mb-3 sm:mb-4 text-lg sm:text-xl md:text-2xl"
            style={{
              fontWeight: 600,
            }}
          >
            {title}
          </h1>
          {/* Separator Line */}
          <div
            className="mb-4 sm:mb-6"
            style={{
              border: '1px solid #E8E8E8',
              width: '100%',
            }}
          ></div>
          {/* Article Description */}
          <p
            className="text-black mb-3 sm:mb-4 text-sm sm:text-base"
            style={{
              fontWeight: 600,
              fontStyle: 'italic',
            }}
          >
            Ẩn mình trong lòng một rừng cây tuyết tùng rậm rạp là ngôi đền
            Sengen. Tên đầy đủ của nó là đền Kitaguchi Hongu Fuji Sengen, và đây
            là một trong những ngôi đền Asama được xây dựng để thờ thần núi Phú
            Sĩ, người được gọi là Konohanasakuya-hime.{' '}
          </p>{' '}
          {/* Thumbnail Image - Hidden on mobile */}
          <div className="mb-4 sm:mb-6 hidden sm:block">
            <Image
              src="/images/thumbnails/seoul-thumb.png"
              alt="Seoul thumbnail"
              width={790}
              height={443}
              className="w-full h-auto rounded-[5px]"
              priority
            />
          </div>
          {/* Article Category Card */}
          <div className="mb-6 sm:mb-8">
            <ArticleCategoryCard categories={categories} />
          </div>
          {/* Article Content */}
          <div className="space-y-6 sm:space-y-8">
            {contentSections.map((section, index) => (
              <div key={index}>
                <h2
                  className="mb-3 sm:mb-4 text-lg sm:text-xl md:text-2xl"
                  style={{
                    fontWeight: 600,
                    color: '#3E67B2',
                  }}
                >
                  {section.title}
                </h2>
                <div
                  className="text-black text-sm sm:text-base"
                  style={{
                    fontWeight: 400,
                  }}
                  dangerouslySetInnerHTML={{ __html: section.content }}
                />{' '}
              </div>
            ))}
          </div>
        </div>
        {/* Second Row - Related Articles Section */}
        <RelatedArticles articles={relatedArticles} />{' '}
        {/* Third Row - Registration Form Section */} <RegistrationForm />
        {/* Fourth Row - Flight Links Section */}
        <FlightLinksSection />
      </div>
    </>
  );
}

export default ArticleContent;
