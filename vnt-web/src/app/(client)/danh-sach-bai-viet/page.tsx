import { Metadata } from 'next';
import ListArticleTemplate from '@/components/templates/ListArticleTemplate';
import SchemaScripts, {
  organizationSchema,
} from '@/components/base/SchemaScripts';
import { createMetadata } from '@/utils/metadata';

// Metadata cho trang danh sách bài viết
export const metadata: Metadata = createMetadata({
  title: 'Cẩm nang du lịch - Kinh nghiệm và Mẹo hay | Vietnam Tickets',
  description:
    'Khám phá cẩm nang du lịch với các bài viết về kinh nghiệm du lịch, review điểm đến, mẹo đặt vé máy bay giá rẻ và thông tin hữu ích cho chuyến đi của bạn.',
  keywords:
    'cẩm nang du lịch, kinh nghiệm du lịch, review du lịch, mẹo đặt vé máy bay, tin tức du lịch, blog du lịch Vietnam Tickets, hướng dẫn du lịch',
  url: '/danh-sach-bai-viet',
  ogImage: '/images/thumbnails/blog-travel-guide-og.jpg',
});

function ListArticlesPage() {
  // Tạo schemas cho structured data
  const currentDate = new Date().toISOString();

  const schemas = [
    // Organization Schema
    organizationSchema,

    // WebPage Schema
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Cẩm nang du lịch - Kinh nghiệm và Mẹo hay | Vietnam Tickets',
      description:
        'Khám phá cẩm nang du lịch với các bài viết về kinh nghiệm du lịch, review điểm đến, mẹo đặt vé máy bay giá rẻ và thông tin hữu ích cho chuyến đi.',
      url: 'https://vietnam-tickets.com/danh-sach-bai-viet',
      inLanguage: 'vi-VN',
      isPartOf: {
        '@type': 'WebSite',
        name: 'Vietnam Tickets',
        url: 'https://vietnam-tickets.com',
      },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Trang chủ',
            item: 'https://vietnam-tickets.com',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Cẩm nang du lịch',
          },
        ],
      },
    },

    // Blog Schema
    {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'Cẩm nang du lịch Vietnam Tickets',
      description:
        'Blog du lịch chuyên cung cấp kinh nghiệm, mẹo hay và thông tin hữu ích về du lịch và đặt vé máy bay',
      url: 'https://vietnam-tickets.com/danh-sach-bai-viet',
      inLanguage: 'vi-VN',
      author: {
        '@type': 'Organization',
        name: 'Vietnam Tickets',
        url: 'https://vietnam-tickets.com',
      },
      publisher: {
        '@type': 'Organization',
        name: 'Vietnam Tickets',
        logo: {
          '@type': 'ImageObject',
          url: 'https://vietnam-tickets.com/images/common/vietnam-tickets-logo.png',
          width: 200,
          height: 60,
        },
      },
      dateModified: currentDate,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://vietnam-tickets.com/danh-sach-bai-viet',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Du lịch',
          description: 'Thông tin và kinh nghiệm du lịch',
        },
        {
          '@type': 'Thing',
          name: 'Vé máy bay',
          description: 'Mẹo và hướng dẫn đặt vé máy bay',
        },
      ],
    },

    // CollectionPage Schema
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Danh sách bài viết du lịch',
      description: 'Tổng hợp các bài viết về du lịch, kinh nghiệm và mẹo hay',
      url: 'https://vietnam-tickets.com/danh-sach-bai-viet',
      mainEntity: {
        '@type': 'ItemList',
        name: 'Bài viết du lịch',
        description: 'Danh sách các bài viết về du lịch và vé máy bay',
        numberOfItems: 50,
        itemListOrder: 'https://schema.org/ItemListOrderDescending',
        itemListElement: [
          {
            '@type': 'Article',
            position: 1,
            name: 'Kinh nghiệm du lịch Hàn Quốc tự túc',
            url: 'https://vietnam-tickets.com/bai-viet/kinh-nghiem-du-lich-han-quoc',
          },
          {
            '@type': 'Article',
            position: 2,
            name: 'Mẹo đặt vé máy bay giá rẻ',
            url: 'https://vietnam-tickets.com/bai-viet/meo-dat-ve-may-bay-gia-re',
          },
          {
            '@type': 'Article',
            position: 3,
            name: 'Top 10 điểm đến châu Á phải đi một lần',
            url: 'https://vietnam-tickets.com/bai-viet/top-10-diem-den-chau-a',
          },
        ],
      },
    },

    // Service Schema cho nội dung blog
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Cẩm nang du lịch Vietnam Tickets',
      description:
        'Cung cấp thông tin, kinh nghiệm và mẹo hay về du lịch và đặt vé máy bay',
      provider: {
        '@type': 'Organization',
        name: 'Vietnam Tickets',
        url: 'https://vietnam-tickets.com',
      },
      serviceType: 'Thông tin du lịch',
      areaServed: {
        '@type': 'Country',
        name: 'Việt Nam',
      },
      audience: {
        '@type': 'Audience',
        audienceType: 'Du khách',
        geographicArea: {
          '@type': 'Country',
          name: 'Việt Nam',
        },
      },
    },

    // FAQPage Schema
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Làm thế nào để tìm vé máy bay giá rẻ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Để tìm vé máy bay giá rẻ, bạn nên: đặt vé sớm 2-3 tháng trước, linh hoạt về thời gian bay, so sánh giá từ nhiều hãng, đăng ký nhận thông báo khuyến mãi.',
          },
        },
        {
          '@type': 'Question',
          name: 'Thời điểm nào trong năm vé máy bay rẻ nhất?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Thường vé máy bay rẻ nhất vào tháng 1-3 và tháng 9-11, tránh các dịp lễ tết, nghỉ hè. Thứ 3, thứ 4, thứ 6 thường có giá tốt hơn.',
          },
        },
        {
          '@type': 'Question',
          name: 'Có nên mua bảo hiểm du lịch không?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Nên mua bảo hiểm du lịch để bảo vệ khỏi rủi ro như hủy chuyến, chậm chuyến, tai nạn, bệnh tật. Chi phí bảo hiểm thường rất nhỏ so với tổng chi phí chuyến đi.',
          },
        },
        {
          '@type': 'Question',
          name: 'Chuẩn bị gì cho chuyến du lịch quốc tế?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Cần chuẩn bị: hộ chiếu còn hạn trên 6 tháng, visa (nếu cần), vé máy bay, đặt khách sạn, bảo hiểm du lịch, tiền mặt và thẻ quốc tế, thuốc cần thiết.',
          },
        },
      ],
    },
  ];

  return (
    <>
      <SchemaScripts schemas={schemas} />
      <ListArticleTemplate />
    </>
  );
}

export default ListArticlesPage;
