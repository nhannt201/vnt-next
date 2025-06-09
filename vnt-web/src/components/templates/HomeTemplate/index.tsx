'use client';
import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import Banner from './Banner';
import BookingForm from '@/components/form/BookingForm';
import { FlightImageProps } from './FlightImagesCarousel';

// Dynamic import các component below-the-fold - không skeleton, load xong hiển thị thôi
const AwardsBanner = dynamic(() => import('./AwardsBanner'), {
  ssr: true, // Awards có thể SSR cho SEO
});

const PromotionBanner = dynamic(() => import('./PromotionBanner'), {
  ssr: false,
});

const AboutSection = dynamic(() => import('./AboutSection'), {
  ssr: false,
});

const FlightCatalogSection = dynamic(() => import('./FlightCatalogSection'), {
  ssr: false,
});

const AirlinesSection = dynamic(() => import('./AirlinesSection'), {
  ssr: false,
});

const DestinationSection = dynamic(() => import('./DestinationSection'), {
  ssr: false,
});

const FlightImagesCarousel = dynamic(() => import('./FlightImagesCarousel'), {
  ssr: false,
});

const BookingBanner = dynamic(() => import('./BookingBanner'), {
  ssr: false,
});

const PartnersSection = dynamic(() => import('./PartnersSection'), {
  ssr: false,
});

const TestimonialsSection = dynamic(() => import('./TestimonialsSection'), {
  ssr: false,
});

const HomeTemplate = () => {
  // International flights from Vietnam data
  const internationalFlightImages: FlightImageProps[] = [
    {
      src: '/images/thumbnails/quoc-te-1.png',
      alt: 'International Flight 1',
      title: 'Chuyến bay từ Việt Nam đi Mỹ - Lịch bay 2024',
    },
    {
      src: '/images/thumbnails/quoc-te-2.png',
      alt: 'International Flight 2',
      title: 'Chuyến bay từ Việt Nam đi Canada - Lịch bay 2024',
    },
    {
      src: '/images/thumbnails/quoc-te-3.png',
      alt: 'International Flight 3',
      title: 'Chuyến bay từ Việt Nam đi Úc - Lịch bay 2024',
    },
    {
      src: '/images/thumbnails/quoc-te-4.png',
      alt: 'International Flight 4',
      title: 'Chuyến bay từ Việt Nam đi Châu Âu - Lịch bay 2024',
    },
    {
      src: '/images/thumbnails/viet-nam-1.png',
      alt: 'International Flight 5',
      title: 'Chuyến bay từ Việt Nam đi Nhật Bản - Lịch bay 2024',
    },
  ];

  // International flights to Vietnam data
  const flightsToVietnamImages: FlightImageProps[] = [
    {
      src: '/images/thumbnails/viet-nam-1.png',
      alt: 'Flight to Vietnam 1',
      title: 'Chuyến bay từ Mỹ về Việt Nam - Lịch bay 2024',
    },
    {
      src: '/images/thumbnails/viet-nam-2.png',
      alt: 'Flight to Vietnam 2',
      title: 'Chuyến bay từ Canada về Việt Nam - Lịch bay 2024',
    },
    {
      src: '/images/thumbnails/viet-nam-3.png',
      alt: 'Flight to Vietnam 3',
      title: 'Chuyến bay từ Úc về Việt Nam - Lịch bay 2024',
    },
    {
      src: '/images/thumbnails/viet-nam-4.png',
      alt: 'Flight to Vietnam 4',
      title: 'Chuyến bay từ Châu Âu về Việt Nam - Lịch bay 2024',
    },
    {
      src: '/images/thumbnails/quoc-te-1.png',
      alt: 'Flight to Vietnam 5',
      title: 'Chuyến bay từ Nhật Bản về Việt Nam - Lịch bay 2024',
    },
  ];

  return (
    <div className="w-full">
      <div className="relative">
        {/* Above-the-fold content - load ngay lập tức */}
        <Banner />
        <BookingForm />

        {/* Below-the-fold content - lazy load, không hiển thị gì khi đang load */}
        <Suspense fallback={null}>
          <AwardsBanner />
        </Suspense>

        <Suspense fallback={null}>
          <PromotionBanner />
        </Suspense>

        <Suspense fallback={null}>
          <AboutSection />
        </Suspense>

        <Suspense fallback={null}>
          <FlightCatalogSection />
        </Suspense>

        <Suspense fallback={null}>
          <AirlinesSection />
        </Suspense>

        <Suspense fallback={null}>
          <DestinationSection />
        </Suspense>

        {/* International flights from Vietnam */}
        <Suspense fallback={null}>
          <FlightImagesCarousel
            title="Vé máy bay Việt Nam đi Quốc tế"
            images={internationalFlightImages}
            seeMoreText="Xem thêm"
          />
        </Suspense>

        {/* International flights to Vietnam */}
        <Suspense fallback={null}>
          <FlightImagesCarousel
            title="Chặng bay Quốc Tế về Việt Nam"
            images={flightsToVietnamImages}
            seeMoreText="Xem thêm"
          />
        </Suspense>

        <Suspense fallback={null}>
          <BookingBanner />
        </Suspense>

        <Suspense fallback={null}>
          <PartnersSection />
        </Suspense>

        <Suspense fallback={null}>
          <TestimonialsSection />
        </Suspense>
      </div>
    </div>
  );
};

export default HomeTemplate;
