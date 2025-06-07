import type { Metadata } from 'next';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  url?: string;
  ogImage?: string;
}

/**
 * Helper function to create consistent metadata for all pages
 * @param props SEO properties
 * @returns Metadata object compatible with Next.js
 */
export function createMetadata(props: SEOProps): Metadata {
  const { title, description, keywords, url, ogImage } = props;

  const basePath = process.env.BASE_DOMAIN_URL || 'https://vietnam-tickets.com';
  const fullUrl = url ? `${basePath}${url}` : basePath;
  return {
    title,
    description,
    keywords,
    openGraph: {
      title,
      description,
      url: fullUrl,
      siteName: 'Vietnam Tickets',
      locale: 'vi_VN',
      type: 'website',
      images: ogImage
        ? [
            {
              url: ogImage.startsWith('http')
                ? ogImage
                : `${basePath}${ogImage}`,
              width: 1200,
              height: 630,
              alt: title,
            },
          ]
        : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ogImage
        ? [ogImage.startsWith('http') ? ogImage : `${basePath}${ogImage}`]
        : undefined,
    },
    alternates: {
      canonical: fullUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
