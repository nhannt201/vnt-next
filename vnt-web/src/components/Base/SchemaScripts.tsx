'use client';
import React from 'react';

interface SchemaScriptsProps {
  schemas: Array<Record<string, unknown>>;
}

/**
 * Component for adding multiple JSON-LD structured data scripts to a page
 *
 * @example
 * ```tsx
 * <SchemaScripts schemas={[
 *   { '@context': 'https://schema.org', '@type': 'WebSite', ... },
 *   { '@context': 'https://schema.org', '@type': 'Organization', ... },
 * ]} />
 * ```
 */
const SchemaScripts: React.FC<SchemaScriptsProps> = ({ schemas }) => {
  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={`schema-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              schema,
              null,
              process.env.NODE_ENV === 'development' ? 2 : 0
            ),
          }}
        />
      ))}
    </>
  );
};

export default SchemaScripts;

/**
 * Schema for Vietnam Tickets Organization
 * Can be reused across the site
 */
export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Vietnam Tickets',
  url: process.env.BASE_DOMAIN_URL || 'https://vietnam-tickets.com',
  logo: `${process.env.BASE_DOMAIN_URL || 'https://vietnam-tickets.com'}/images/common/vietnam-tickets-logo.png`,
  description:
    'Đại lý vé máy bay uy tín tại Việt Nam, cung cấp dịch vụ đặt vé máy bay trong nước và quốc tế với giá tốt nhất',
  foundingDate: '2010',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Tầng 12, Tòa nhà AB Tower, 76 Lê Hàn Phong',
    addressLocality: 'Quận 1',
    addressRegion: 'TP. Hồ Chí Minh',
    postalCode: '700000',
    addressCountry: 'VN',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+84-1900-3173',
    contactType: 'customer service',
    areaServed: 'VN',
    availableLanguage: ['Vietnamese', 'English'],
    hoursAvailable: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '00:00',
      closes: '23:59',
    },
  },
  sameAs: [
    'https://www.facebook.com/vietnamtickets',
    'https://www.instagram.com/vietnamtickets',
    'https://www.youtube.com/vietnamtickets',
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.5',
    reviewCount: '2847',
    bestRating: '5',
    worstRating: '1',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Dịch vụ vé máy bay',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Vé máy bay trong nước',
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
};
