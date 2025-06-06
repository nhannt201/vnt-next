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
  url: 'https://vietnam-tickets.com',
  logo: 'https://vietnam-tickets.com/images/common/vietnam-tickets-logo.png',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+84-1900-3173',
    contactType: 'customer service',
    areaServed: 'VN',
    availableLanguage: ['Vietnamese', 'English'],
  },
  sameAs: [
    'https://www.facebook.com/vietnamtickets',
    'https://www.instagram.com/vietnamtickets',
    'https://www.youtube.com/vietnamtickets',
  ],
};
