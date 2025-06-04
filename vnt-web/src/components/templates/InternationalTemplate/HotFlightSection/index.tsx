'use client';
import { useState, useEffect } from 'react';
import DestinationBanner from './DestinationBanner';
import FlightGrid from './FlightGrid';
import { bannerContents } from './bannerData';

const HotFlightSection = () => {
  const [activeBannerIndex, setActiveBannerIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Auto-rotate banners every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setActiveBannerIndex((prev) => (prev + 1) % bannerContents.length);
        setIsAnimating(false);
      }, 500); // Wait for fade out before changing content
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  // Get current banner content
  const currentBanner = bannerContents[activeBannerIndex];

  return (
    <div className="w-full bg-white py-8">
      <div className="w-full max-w-[1260px] mx-auto px-4 sm:px-6 md:px-8 lg:px-8">
        <h2 className="text-left font-semibold text-[23px] mb-5 text-[#CC0228]">
          Vé máy bay HOT nhất tháng 4 này
        </h2>
        
        <div className="flex flex-col md:flex-row gap-[18px]">
          {/* Left column - Hot destination banner */}
          <div className="flex-1 w-full md:w-auto">
            <DestinationBanner 
              imageUrl={currentBanner.leftImage}
              isAnimating={isAnimating}
            />
          </div>
          
          {/* Right column - Hot flights */}
          <div className="flex-1 w-full md:w-auto">
            <FlightGrid 
              title={currentBanner.title}
              flights={currentBanner.flights}
              backgroundImage={currentBanner.rightBackground}
              isAnimating={isAnimating}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotFlightSection;
