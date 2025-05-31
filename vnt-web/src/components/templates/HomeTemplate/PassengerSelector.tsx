'use client';
import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';

// Specialized passenger selector with counter buttons
const PassengerSelector = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node) && isOpen) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleAdultChange = (increment: boolean) => {
    if (increment && adults < 9) {
      setAdults(adults + 1);
    } else if (!increment && adults > 1) {
      setAdults(adults - 1);
    }
  };

  const handleChildrenChange = (increment: boolean) => {
    if (increment && children < 9) {
      setChildren(children + 1);
    } else if (!increment && children > 0) {
      setChildren(children - 1);
    }
  };

  const handleInfantChange = (increment: boolean) => {
    // Usually, airlines limit infants to be at most equal to adults
    if (increment && infants < adults && infants < 9) {
      setInfants(infants + 1);
    } else if (!increment && infants > 0) {
      setInfants(infants - 1);
    }
  };

  const handleDone = () => {
    setIsOpen(false);
  };

  const getPassengerSummary = () => {
    const parts = [];
    
    if (adults > 0) {
      parts.push(`${adults} người lớn`);
    }
    
    if (children > 0) {
      parts.push(`${children} trẻ em`);
    }
    
    if (infants > 0) {
      parts.push(`${infants} trẻ sơ sinh`);
    }
    
    return parts.join(', ');
  };

  return (
    <div className="relative" ref={dropdownRef}>     
     <div 
        className="flex items-center gap-2 cursor-pointer py-2 px-4 hover:bg-gray-100 rounded-full border border-gray-200"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Image src="/images/booking/passenger.svg" alt="Hành khách" width={20} height={20} />
        <span className="text-base font-normal leading-none tracking-[0%]">{getPassengerSummary()}</span>
        <ChevronDown 
          size={18} 
          className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} 
        />
      </div>{isOpen && (
        <div 
          className="absolute top-full left-0 bg-white rounded-lg shadow-lg p-5 z-50 min-w-[320px] border border-gray-100"
          style={{ boxShadow: '0px 0px 10px 0px rgba(0, 0, 0, 0.15)' }}
        >
          <h3 className="text-base font-normal leading-none tracking-[0%] mb-3 ">Vui lòng lựa chọn số lượng hành khách chính xác để xem được mức giá tốt nhất.</h3>
          
          {/* Adult passengers */}
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <Image src="/images/common/adult.svg" alt="Người lớn" width={7} height={7} />
              <span className="text-base font-normal leading-none tracking-[0%]">Người lớn</span>
            </div>            
            <div className="flex items-center gap-3">
              <button 
                className="flex items-center justify-center focus:outline-none"
                onClick={() => handleAdultChange(false)}
                disabled={adults <= 1}
              >
                <Image 
                  src="/images/common/minus-circle.svg" 
                  alt="Giảm" 
                  width={20} 
                  height={20}
                  className={adults <= 1 ? "opacity-50" : ""}
                />
              </button>
              <span className="text-base font-normal leading-none tracking-[0%] w-5 text-center">{adults}</span>
              <button 
                className="flex items-center justify-center focus:outline-none cursor-pointer"
                onClick={() => handleAdultChange(true)}
                disabled={adults >= 9}
              >
                <Image 
                  src="/images/common/plus-circle.svg" 
                  alt="Tăng" 
                  width={20} 
                  height={20} 
                  className={adults >= 9 ? "opacity-50" : ""}
                />
              </button>
            </div>
          </div>
          
          {/* Children passengers */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <Image src="/images/common/children.svg" alt="Trẻ em" width={7} height={7} />
              <span className="text-base font-normal leading-none tracking-[0%]">Trẻ em</span>
            </div>            
            <div className="flex items-center gap-3">
              <button 
                className="flex items-center justify-center focus:outline-none"
                onClick={() => handleChildrenChange(false)}
                disabled={children <= 0}
              >
                <Image 
                  src="/images/common/minus-circle.svg" 
                  alt="Giảm" 
                  width={20} 
                  height={20}                  
                  className={children <= 0 ? "opacity-50" : ""}
                />
              </button>
              <span className="text-base font-normal leading-none tracking-[0%] w-5 text-center">{children}</span>
              <button 
                className="flex items-center justify-center focus:outline-none cursor-pointer"
                onClick={() => handleChildrenChange(true)}
                disabled={children >= 9}
              >
                <Image 
                  src="/images/common/plus-circle.svg" 
                  alt="Tăng" 
                  width={20} 
                  height={20} 
                  className={children >= 9 ? "opacity-50" : ""}
                />              
              </button>
            </div>
          </div>
          <p className="text-base font-normal italic leading-none tracking-[0%] text-[#BC0000] mb-5">Độ tuổi từ 2-11 tuổi tại thời điểm diễn ra chuyến đi</p>
          
          {/* Infant passengers */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <Image src="/images/common/children.svg" alt="Trẻ sơ sinh" width={7} height={7} />
              <span className="text-base font-normal leading-none tracking-[0%]">Trẻ sơ sinh</span>
            </div>            
            <div className="flex items-center gap-3">
              <button 
                className="flex items-center justify-center focus:outline-none"
                onClick={() => handleInfantChange(false)}
                disabled={infants <= 0}
              >
                <Image 
                  src="/images/common/minus-circle.svg" 
                  alt="Giảm" 
                  width={20} 
                  height={20}                  
                  className={infants <= 0 ? "opacity-50" : ""}
                />
              </button>
              <span className="text-base font-normal leading-none tracking-[0%] w-5 text-center">{infants}</span>
              <button 
                className="flex items-center justify-center focus:outline-none cursor-pointer"
                onClick={() => handleInfantChange(true)}
                disabled={infants >= adults || infants >= 9}
              >
                <Image 
                  src="/images/common/plus-circle.svg" 
                  alt="Tăng" 
                  width={20} 
                  height={20} 
                  className={infants >= adults || infants >= 9 ? "opacity-50" : ""}
                />              
              </button>
            </div>
          </div>
          <p className="text-base font-normal italic leading-none tracking-[0%] text-[#BC0000] mb-5">Dưới 2 tuổi tại thời điểm đi</p>
          
          <div className="flex justify-end mt-3">
            <button 
              className="bg-[#1D4DE1] text-white font-normal py-2 px-5 rounded-full text-base leading-none tracking-[0%] cursor-pointer"
              onClick={handleDone}
            >
              Xong
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PassengerSelector;
