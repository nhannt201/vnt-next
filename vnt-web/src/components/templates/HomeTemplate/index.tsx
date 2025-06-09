'use client';
import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import Banner from './Banner';
import BookingForm from '@/components/form/BookingForm';
import { FlightImageProps } from './FlightImagesCarousel';

// Dynamic import các component below-the-fold - có thể SSR
const AwardsBanner = dynamic(() => import('./AwardsBanner'), {
  ssr: true, // Awards có thể SSR
});

const PromotionBanner = dynamic(() => import('./PromotionBanner'), {
  ssr: true, // Promotions có thể SSR
});

const AboutSection = dynamic(() => import('./AboutSection'), {
  ssr: true, // About section có thể SSR
});

const FlightCatalogSection = dynamic(() => import('./FlightCatalogSection'), {
  ssr: true, // Flight catalog có thể SSR
});

const AirlinesSection = dynamic(() => import('./AirlinesSection'), {
  ssr: true, // Airlines có thể SSR
});

const DestinationSection = dynamic(() => import('./DestinationSection'), {
  ssr: true, // Destinations có thể SSR
});

const FlightImagesCarousel = dynamic(() => import('./FlightImagesCarousel'), {
  ssr: true, // Image carousel có thể SSR
});

const BookingBanner = dynamic(() => import('./BookingBanner'), {
  ssr: true, // Booking banner có thể SSR
});

const PartnersSection = dynamic(() => import('./PartnersSection'), {
  ssr: false, // Partner logos không cần SSR (có thể có external scripts)
});

const TestimonialsSection = dynamic(() => import('./TestimonialsSection'), {
  ssr: false, // Testimonials không cần SSR (có thể có user interactions)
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

        {/* Below-the-fold content - lazy load with Suspense */}
        <Suspense fallback={<></>}>
          <AwardsBanner />
        </Suspense>

        <Suspense fallback={<></>}>
          <PromotionBanner />
        </Suspense>

        <Suspense fallback={<></>}>
          <AboutSection />
        </Suspense>

        <Suspense fallback={<></>}>
          <FlightCatalogSection />
        </Suspense>

        <Suspense fallback={<></>}>
          <AirlinesSection />
        </Suspense>

        <Suspense fallback={<></>}>
          <DestinationSection />
        </Suspense>

        {/* International flights from Vietnam */}
        <Suspense fallback={<></>}>
          <FlightImagesCarousel
            title="Vé máy bay Việt Nam đi Quốc tế"
            images={internationalFlightImages}
            seeMoreText="Xem thêm"
          />
        </Suspense>

        {/* International flights to Vietnam */}
        <Suspense fallback={<></>}>
          <FlightImagesCarousel
            title="Chặng bay Quốc Tế về Việt Nam"
            images={flightsToVietnamImages}
            seeMoreText="Xem thêm"
          />
        </Suspense>

        <Suspense fallback={<></>}>
          <BookingBanner />
        </Suspense>

        <Suspense fallback={<></>}>
          <PartnersSection />
        </Suspense>

        <Suspense fallback={<></>}>
          <TestimonialsSection />
        </Suspense>
      </div>
    </div>
  );
};

export default HomeTemplate;
