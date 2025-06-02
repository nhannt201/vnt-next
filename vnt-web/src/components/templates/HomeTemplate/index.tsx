'use client';
import Banner from './Banner';
import BookingForm from './BookingForm';
import AwardsBanner from './AwardsBanner';
import PromotionBanner from './PromotionBanner';
import AboutSection from './AboutSection';
import FlightCatalogSection from './FlightCatalogSection';
import AirlinesSection from './AirlinesSection';
import DestinationSection from './DestinationSection';
import FlightImagesCarousel, { FlightImageProps } from './FlightImagesCarousel';
import BookingBanner from './BookingBanner';
import PartnersSection from './PartnersSection';
import TestimonialsSection from './TestimonialsSection';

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
    },    {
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
    },    {
      src: '/images/thumbnails/viet-nam-4.png',
      alt: 'Flight to Vietnam 4',
      title: 'Chuyến bay từ Châu Âu về Việt Nam - Lịch bay 2024',
    },
    {
      src: '/images/thumbnails/quoc-te-1.png',
      alt: 'Flight to Vietnam 5',
      title: 'Chuyến bay từ Nhật Bản về Việt Nam - Lịch bay 2024',
    },];
  
  return (
    <div className="w-full">
      <div className="relative">
        <Banner />
        <BookingForm />
        <AwardsBanner />
        <PromotionBanner />
        <AboutSection />
        <FlightCatalogSection />
        <AirlinesSection />
        <DestinationSection />
        
        {/* International flights from Vietnam */}
        <FlightImagesCarousel 
          title="Vé máy bay Việt Nam đi Quốc tế" 
          images={internationalFlightImages}
          seeMoreText="Xem thêm vé máy bay đi quốc tế"
        />
          {/* International flights to Vietnam */}            
          <FlightImagesCarousel 
          title="Vé máy bay Quốc tế về Việt Nam" 
          images={flightsToVietnamImages}
          seeMoreText="Xem thêm vé máy bay về Việt Nam"
        />
        <BookingBanner />
        <PartnersSection />
        <TestimonialsSection />
      </div>
    </div>
  );
};

export default HomeTemplate;

