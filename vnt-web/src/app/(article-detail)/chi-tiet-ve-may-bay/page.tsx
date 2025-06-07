import { Metadata } from 'next';
import DetailTicketTemplate from '@/components/templates/DetailTicketTemplate';
import SchemaScripts, {
  organizationSchema,
} from '@/components/base/SchemaScripts';
import { createMetadata } from '@/utils/metadata';

// Metadata cho trang chi tiết vé máy bay
export const metadata: Metadata = createMetadata({
  title: 'Vé máy bay đi Hàn Quốc Tháng 4 chỉ từ 55 USD | Vietnam Tickets',
  description:
    'Đặt vé máy bay đi Hàn Quốc tháng 4 với giá ưu đãi chỉ từ 55 USD. Khám phá xứ sở kim chi với vé máy bay giá rẻ, nhiều khung giờ bay và dịch vụ tốt nhất.',
  keywords:
    'vé máy bay Hàn Quốc, vé máy bay đi Korea, vé máy bay Seoul, vé máy bay Busan, vé máy bay giá rẻ Hàn Quốc, du lịch Hàn Quốc, Vietnam Airlines Hàn Quốc, Korean Air, Asiana Airlines, vé máy bay tháng 4',
  url: '/chi-tiet-ve-may-bay',
  ogImage: '/images/thumbnails/seoul-thumb.png',
});

function DetailTicketPage() {
  // Tạo schemas cho structured data
  const currentDate = new Date().toISOString();
  const articleTitle =
    'Vé máy bay đi Hàn Quốc Tháng 4 chỉ từ 55 USD | Vietnam Tickets';

  const schemas = [
    // Organization Schema
    organizationSchema,

    // WebPage Schema
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: articleTitle,
      description:
        'Đặt vé máy bay đi Hàn Quốc tháng 4 với giá ưu đãi chỉ từ 55 USD. Khám phá xứ sở kim chi với vé máy bay giá rẻ, nhiều khung giờ bay và dịch vụ tốt nhất.',
      url: 'https://vietnam-tickets.com/chi-tiet-ve-may-bay',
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
            name: 'Vé quốc tế',
            item: 'https://vietnam-tickets.com/ve-quoc-te',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Chi tiết vé máy bay đi Hàn Quốc',
          },
        ],
      },
    },

    // Article Schema
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: articleTitle,
      description:
        'Hướng dẫn đặt vé máy bay đi Hàn Quốc tháng 4 với giá ưu đãi từ 55 USD. Thông tin chi tiết về khuyến mãi, lịch bay và kinh nghiệm du lịch Hàn Quốc.',
      image: {
        '@type': 'ImageObject',
        url: 'https://vietnam-tickets.com/images/thumbnails/seoul-thumb.png',
        width: 1200,
        height: 630,
        caption: 'Vé máy bay đi Hàn Quốc giá rẻ',
      },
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
      datePublished: currentDate,
      dateModified: currentDate,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://vietnam-tickets.com/chi-tiet-ve-may-bay',
      },
      articleSection: 'Du lịch quốc tế',
      keywords: [
        'vé máy bay Hàn Quốc',
        'du lịch Hàn Quốc',
        'vé máy bay giá rẻ',
        'Seoul',
        'Korean Air',
      ],
      about: {
        '@type': 'Thing',
        name: 'Vé máy bay đi Hàn Quốc',
        description:
          'Thông tin và dịch vụ đặt vé máy bay từ Việt Nam đi Hàn Quốc',
      },
    },

    // TravelAction Schema cho đặt vé
    {
      '@context': 'https://schema.org',
      '@type': 'TravelAction',
      name: 'Đặt vé máy bay đi Hàn Quốc',
      description: 'Đặt vé máy bay từ Việt Nam đi Hàn Quốc với giá ưu đãi',
      agent: {
        '@type': 'Organization',
        name: 'Vietnam Tickets',
        url: 'https://vietnam-tickets.com',
      },
      fromLocation: {
        '@type': 'Place',
        name: 'Việt Nam',
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'VN',
        },
      },
      toLocation: {
        '@type': 'Place',
        name: 'Hàn Quốc',
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'KR',
        },
      },
      result: {
        '@type': 'Reservation',
        reservationFor: {
          '@type': 'Flight',
          name: 'Chuyến bay đi Hàn Quốc',
        },
      },
    },

    // Product Schema cho vé máy bay
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: 'Vé máy bay đi Hàn Quốc',
      description:
        'Vé máy bay từ Việt Nam đi Hàn Quốc với nhiều hãng hàng không uy tín',
      image: 'https://vietnam-tickets.com/images/thumbnails/seoul-thumb.png',
      brand: {
        '@type': 'Brand',
        name: 'Vietnam Tickets',
      },
      offers: {
        '@type': 'Offer',
        price: '55',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        validFrom: currentDate,
        description: 'Giá vé máy bay đi Hàn Quốc khởi điểm từ 55 USD',
        seller: {
          '@type': 'Organization',
          name: 'Vietnam Tickets',
        },
      },
      category: 'Vé máy bay quốc tế',
    },

    // FAQPage Schema
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Giá vé máy bay đi Hàn Quốc tháng 4 là bao nhiêu?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Giá vé máy bay đi Hàn Quốc tháng 4 khởi điểm từ 55 USD cho vé một chiều, tùy thuộc vào hãng hàng không và thời gian bay.',
          },
        },
        {
          '@type': 'Question',
          name: 'Những hãng hàng không nào bay từ Việt Nam đi Hàn Quốc?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Các hãng hàng không bay từ Việt Nam đi Hàn Quốc bao gồm: Vietnam Airlines, Korean Air, Asiana Airlines, Vietjet Air, Bamboo Airways.',
          },
        },
        {
          '@type': 'Question',
          name: 'Thời gian bay từ Việt Nam đi Hàn Quốc mất bao lâu?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Thời gian bay trực tiếp từ Việt Nam đi Hàn Quốc khoảng 3-4 tiếng đối với các chuyến bay từ TP.HCM và Hà Nội đến Seoul.',
          },
        },
        {
          '@type': 'Question',
          name: 'Có cần visa để đi Hàn Quốc không?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Công dân Việt Nam cần xin visa để nhập cảnh Hàn Quốc, trừ một số trường hợp đặc biệt như transit dưới 24 giờ.',
          },
        },
      ],
    },
  ];

  return (
    <>
      <SchemaScripts schemas={schemas} />
      <DetailTicketTemplate />
    </>
  );
}

export default DetailTicketPage;
