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
    <div className="w-full max-w-[840px] md:w-[840px] bg-white p-4 md:p-[25px]">
      {/* Title */}
      <h2
        className="text-black text-left mb-6"
        style={{
          fontWeight: 600,
          fontSize: '23px',
        }}
      >
        Vé máy bay giá rẻ
      </h2>

      {/* Tabs */}
      <div className="flex flex-wrap gap-[10px] mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 h-[34px] rounded-[3px] transition-colors ${
              activeTab === tab.id ? 'text-[#F5F5F5]' : 'text-black'
            }`}
            style={{
              backgroundColor: activeTab === tab.id ? '#0577CA' : '#F5F5F5',
              fontWeight: 500,
              fontSize: '16px',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Flight Links Grid */}
      <div
        className="bg-white p-6 rounded-md"
        style={{
          boxShadow: '0px 0px 5px 0px #0000001A',
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-4 md:gap-x-[40px] gap-y-4">
          {currentLinks.map((link, index) => (
            <div key={index} className="flex items-center">
              <a
                href="#"
                className="text-black hover:text-blue-600 transition-colors truncate block"
                style={{
                  fontWeight: 400,
                  fontSize: '16px',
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
