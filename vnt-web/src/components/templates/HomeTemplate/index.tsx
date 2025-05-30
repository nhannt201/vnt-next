'use client';
import Banner from './Banner';
import BookingForm from './BookingForm';


const HomeTemplate = () => {
  return (
    <div className="w-full">
      <div className="relative">
        <Banner />
        <BookingForm />
      </div>
      {/* Nội dung khác của trang Home */}
    </div>
  );
};

export default HomeTemplate;