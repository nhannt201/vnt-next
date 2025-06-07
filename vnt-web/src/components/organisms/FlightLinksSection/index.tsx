'use client';
import { useState } from 'react';

function FlightLinksSection() {
  const [activeTab, setActiveTab] = useState('vietnam');

  const tabs = [
    { id: 'vietnam', label: 'Vé máy bay về Việt Nam' },
    { id: 'domestic', label: 'Vé máy bay nội địa' },
    { id: 'international', label: 'Vé máy bay quốc tế' },
    { id: 'cheap', label: 'Vé máy bay giá rẻ' },
  ];

  const flightLinks = {
    vietnam: [
      'Vé máy bay từ Mỹ về Việt Nam',
      'Vé máy bay từ Canada về Việt Nam',
      'Vé máy bay từ Đức về Việt Nam',
      'Vé máy bay từ Hàn Quốc về Việt Nam',
      'Vé máy bay từ Đài Loan về Việt Nam',
      'Vé máy bay từ Pháp về Việt Nam',
      'Vé máy bay từ Nhật Bản về Việt Nam',
      'Vé máy bay từ Úc về Việt Nam',
      'Vé máy bay từ Singapore về Việt Nam',
    ],
    domestic: [
      'Vé máy bay Hà Nội - TP.HCM',
      'Vé máy bay TP.HCM - Đà Nẵng',
      'Vé máy bay Hà Nội - Đà Nẵng',
      'Vé máy bay TP.HCM - Phú Quốc',
      'Vé máy bay Hà Nội - Nha Trang',
      'Vé máy bay TP.HCM - Huế',
      'Vé máy bay Đà Nẵng - Phú Quốc',
      'Vé máy bay Hà Nội - Cần Thơ',
      'Vé máy bay TP.HCM - Quy Nhon',
    ],
    international: [
      'Vé máy bay Việt Nam - Nhật Bản',
      'Vé máy bay Việt Nam - Hàn Quốc',
      'Vé máy bay Việt Nam - Singapore',
      'Vé máy bay Việt Nam - Thái Lan',
      'Vé máy bay Việt Nam - Malaysia',
      'Vé máy bay Việt Nam - Philippines',
      'Vé máy bay Việt Nam - Úc',
      'Vé máy bay Việt Nam - Mỹ',
      'Vé máy bay Việt Nam - Canada',
    ],
    cheap: [
      'Vé máy bay giá rẻ TP.HCM',
      'Vé máy bay giá rẻ Hà Nội',
      'Vé máy bay giá rẻ Đà Nẵng',
      'Vé máy bay giá rẻ Nha Trang',
      'Vé máy bay giá rẻ Phú Quốc',
      'Vé máy bay giá rẻ Quy Nhon',
      'Vé máy bay giá rẻ Huế',
      'Vé máy bay giá rẻ Cần Thơ',
      'Vé máy bay giá rẻ Đà Lạt',
    ],
  };

  const currentLinks =
    flightLinks[activeTab as keyof typeof flightLinks] || flightLinks.vietnam;
  return (
    <div className="w-full lg:max-w-[840px] bg-white p-4 sm:p-6 md:p-8 lg:p-[25px] mx-auto">
      {/* Title */}
      <h2 className="text-[16px] sm:text-[20px] md:text-[23px] font-semibold text-black text-left mb-4 sm:mb-6">
        Vé máy bay giá rẻ
      </h2>{' '}
      {/* Tabs */}
      <div className="flex flex-wrap gap-2 sm:gap-[10px] mb-4 sm:mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3 sm:px-4 h-[32px] sm:h-[34px] rounded-[3px] transition-colors text-sm sm:text-base ${
              activeTab === tab.id ? 'text-[#F5F5F5]' : 'text-black'
            }`}
            style={{
              backgroundColor: activeTab === tab.id ? '#0577CA' : '#F5F5F5',
              fontWeight: 500,
              fontSize: '14px',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>{' '}
      {/* Flight Links Grid */}
      <div
        className="bg-white p-4 sm:p-6 rounded-md"
        style={{
          boxShadow: '0px 0px 5px 0px #0000001A',
        }}
      >
        {' '}
        {/* Mobile: Horizontal Scroll with Multiple Columns */}
        <div className="block sm:hidden overflow-x-auto">
          <div className="grid grid-cols-3 gap-x-4 gap-y-3 min-w-max">
            {currentLinks.map((link, index) => (
              <div key={index} className="flex items-center min-w-[200px]">
                <a
                  href="#"
                  className="text-black hover:text-blue-600 transition-colors block w-full"
                  style={{
                    fontWeight: 400,
                    fontSize: '14px',
                  }}
                  title={link}
                >
                  {link}
                </a>
              </div>
            ))}
          </div>
        </div>
        {/* Desktop/Tablet: Grid Layout */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-x-4 sm:gap-x-6 lg:gap-x-[40px] gap-y-3 sm:gap-y-4">
          {currentLinks.map((link, index) => (
            <div key={index} className="flex items-center">
              <a
                href="#"
                className="text-black hover:text-blue-600 transition-colors truncate block w-full"
                style={{
                  fontWeight: 400,
                  fontSize: '14px',
                }}
                title={link}
              >
                {link}
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default FlightLinksSection;
