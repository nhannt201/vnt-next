import { Metadata } from 'next';
import AirlineDetailsTemplate from '@/components/templates/AirlineDetailsTemplate';
import SchemaScripts, {
  organizationSchema,
} from '@/components/base/SchemaScripts';
import { createMetadata } from '@/utils/metadata';

// Metadata cho trang chi tiết hãng bay
export const metadata: Metadata = createMetadata({
  title: "Chi tiết hãng bay T'Way Air - Thông tin & Đặt vé | Vietnam Tickets",
  description:
    "Thông tin chi tiết hãng hàng không T'Way Air: lịch bay, chính sách hành lý, dịch vụ, đánh giá và đặt vé máy bay giá tốt nhất tại Vietnam Tickets.",
  keywords:
    "T'Way Air, hãng bay Hàn Quốc, vé máy bay T'Way Air, thông tin hãng bay, lịch bay T'Way Air, đặt vé máy bay, hãng hàng không giá rẻ",
  url: '/chi-tiet-hang-bay',
  ogImage: '/images/airlines/t-way-air-thumb.png',
});

function AirlineDetailPage() {
  // Tạo schemas cho structured data
  const schemas = [
    // Organization Schema
    organizationSchema,

    // WebPage Schema
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: "Chi tiết hãng bay T'Way Air | Vietnam Tickets",
      description:
        "Thông tin chi tiết hãng hàng không T'Way Air: lịch bay, chính sách hành lý, dịch vụ, đánh giá và đặt vé máy bay giá tốt nhất.",
      url: 'https://vietnam-tickets.com/chi-tiet-hang-bay',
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
            name: 'Hãng hàng không',
            item: 'https://vietnam-tickets.com/hang-hang-khong',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: "Chi tiết T'Way Air",
          },
        ],
      },
    },

    // Airline Organization Schema
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': 'https://schema.org/Airline',
      name: "T'Way Air",
      alternateName: 'Tiway Airlines',
      description:
        'Hãng hàng không giá rẻ của Hàn Quốc, cung cấp các chuyến bay nội địa và quốc tế với giá cả phải chăng.',
      url: 'https://www.twayair.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://vietnam-tickets.com/images/airlines/t-way-air.png',
        width: 200,
        height: 100,
      },
      image: 'https://vietnam-tickets.com/images/airlines/t-way-air-thumb.png',
      foundingDate: '2010',
      headquarters: {
        '@type': 'Place',
        name: 'Seoul, Hàn Quốc',
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'KR',
          addressLocality: 'Seoul',
        },
      },
      parentOrganization: {
        '@type': 'Organization',
        name: "T'Way Holdings",
      },
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        availableLanguage: ['Korean', 'English'],
      },
      sameAs: [
        'https://www.facebook.com/twayair',
        'https://www.instagram.com/twayair_official',
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: "Dịch vụ hàng không T'Way Air",
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Vé máy bay nội địa Hàn Quốc',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Vé máy bay quốc tế',
            },
          },
        ],
      },
    },

    // Service Schema cho dịch vụ đặt vé
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: "Đặt vé máy bay T'Way Air",
      description:
        "Dịch vụ đặt vé máy bay hãng T'Way Air với giá ưu đãi và hỗ trợ 24/7",
      provider: {
        '@type': 'Organization',
        name: 'Vietnam Tickets',
        url: 'https://vietnam-tickets.com',
      },
      serviceType: 'Đặt vé máy bay',
      areaServed: {
        '@type': 'Country',
        name: 'Việt Nam',
      },
      offers: {
        '@type': 'Offer',
        description: "Đặt vé máy bay T'Way Air với giá tốt nhất",
        seller: {
          '@type': 'Organization',
          name: 'Vietnam Tickets',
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
          name: "T'Way Air có bay từ Việt Nam không?",
          acceptedAnswer: {
            '@type': 'Answer',
            text: "T'Way Air hiện chưa có đường bay trực tiếp từ Việt Nam. Tuy nhiên, bạn có thể bay transit qua Seoul hoặc các thành phố khác của Hàn Quốc.",
          },
        },
        {
          '@type': 'Question',
          name: "Chính sách hành lý của T'Way Air như thế nào?",
          acceptedAnswer: {
            '@type': 'Answer',
            text: "T'Way Air cho phép hành lý xách tay 10kg miễn phí. Hành lý ký gửi cần mua thêm theo gói từ 15kg đến 40kg tùy theo hành trình.",
          },
        },
        {
          '@type': 'Question',
          name: "Có thể check-in online với T'Way Air không?",
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Có, T'Way Air hỗ trợ check-in online từ 48 giờ đến 1 giờ trước giờ khởi hành thông qua website hoặc ứng dụng di động.",
          },
        },
        {
          '@type': 'Question',
          name: "T'Way Air có dịch vụ ăn uống trên máy bay không?",
          acceptedAnswer: {
            '@type': 'Answer',
            text: "T'Way Air cung cấp dịch vụ ăn uống có phí. Bạn có thể đặt trước suất ăn hoặc mua trực tiếp trên máy bay.",
          },
        },
      ],
    },
  ];

  return (
    <>
      <SchemaScripts schemas={schemas} />
      <AirlineDetailsTemplate />
    </>
  );
}

export default AirlineDetailPage;
