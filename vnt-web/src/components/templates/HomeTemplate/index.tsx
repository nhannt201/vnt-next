'use client';
import Banner from './Banner';
import BookingForm from './BookingForm';
import AwardsBanner from './AwardsBanner';
import PromotionBanner from './PromotionBanner';


const HomeTemplate = () => {
  return (
    <div className="w-full">
      <div className="relative">
        <Banner />
        <BookingForm />
        <AwardsBanner />
        <PromotionBanner />
      </div>
      {/* Nội dung khác của trang Home */}
    </div>
  );
};

export default HomeTemplate;