'use client';
import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { ChevronDown, X } from 'lucide-react';
import { SEAT_CLASS_OPTIONS } from '../FilterOptions/constants';

// Define types for PassengerCount
type PassengerCount = {
  adults: number;
  children: number;
  infants: number;
};

type PassengerSelectorProps = {
  isOpen?: boolean;
  onClose?: () => void;
  onConfirm?: (values: PassengerCount) => void;
  initialValues?: PassengerCount;
  onSelect?: (seatClass: string) => void;
  currentSeatClass?: string;
};

// Specialized passenger selector with counter buttons
const PassengerSelector = ({ 
  isOpen: externalIsOpen, 
  onClose, 
  onConfirm, 
  initialValues,
  onSelect,
  currentSeatClass 
}: PassengerSelectorProps) => {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const [adults, setAdults] = useState(initialValues?.adults || 1);
  const [children, setChildren] = useState(initialValues?.children || 0);
  const [infants, setInfants] = useState(initialValues?.infants || 0);
  const [isMobile, setIsMobile] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Use external isOpen if provided, otherwise use internal state
  const isOpen = externalIsOpen !== undefined ? externalIsOpen : internalIsOpen;

  // Mobile detection
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node) && isOpen) {
        if (onClose) {
          onClose();
        } else {
          setInternalIsOpen(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  // Update internal state when initialValues change
  useEffect(() => {
    if (initialValues) {
      setAdults(initialValues.adults);
      setChildren(initialValues.children);
      setInfants(initialValues.infants);
    }
  }, [initialValues]);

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
    if (onConfirm) {
      onConfirm({ adults, children, infants });
    }
    if (onClose) {
      onClose();
    } else {
      setInternalIsOpen(false);
    }
  };

  const toggleOpen = () => {
    if (onClose) {
      // If external control, don't toggle internally
      return;
    }
    setInternalIsOpen(!internalIsOpen);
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
    <>      {/* For seat class selector (mobile fullscreen) */}
      {onSelect && currentSeatClass && (
        <div className={`fixed inset-0 z-50 flex flex-col bg-white transition-opacity duration-300 ${isMobile ? '' : ''}`}>
          {isMobile ? (
            <>              {/* Simple header */}
              <div className="bg-blue-600 px-4 py-3 flex items-center justify-between">
                <h2 className="text-white font-semibold text-lg">
                  CHỌN HẠNG GHẾ
                </h2>
                <button
                  onClick={onClose}
                  className="text-white"
                  aria-label="Đóng"
                >
                  <X size={24} />
                </button>
              </div>
                {/* Content với padding giống MobileMenu */}
              <div className="flex-1 overflow-y-auto px-[20px] pt-[17px]">
                <div className="space-y-3">
                  {SEAT_CLASS_OPTIONS.map((seatClass) => (
                    <div
                      key={seatClass.code}
                      className={`p-4 border rounded-2xl cursor-pointer ${
                        currentSeatClass === seatClass.label ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
                      }`}
                      onClick={() => onSelect && onSelect(seatClass.label)}
                    >
                      <div className="font-medium">{seatClass.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Chọn hạng ghế</h2>
                <button onClick={onClose} className="p-2 text-2xl">
                  ×
                </button>
              </div>              <div className="space-y-3">
                {SEAT_CLASS_OPTIONS.map((seatClass) => (
                  <div
                    key={seatClass.code}
                    className={`p-4 border rounded-2xl cursor-pointer ${
                      currentSeatClass === seatClass.label ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
                    }`}
                    onClick={() => onSelect && onSelect(seatClass.label)}
                  >
                    <div className="font-medium">{seatClass.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}      {/* For passenger count selector (mobile fullscreen) */}
      {isOpen && onConfirm && (
        <div className={`fixed inset-0 z-50 flex flex-col bg-white transition-opacity duration-300 ${isMobile ? '' : ''}`}>
          {isMobile ? (
            <>              {/* Simple header */}
              <div className="bg-blue-600 px-4 py-3 flex items-center justify-between">
                <h2 className="text-white font-semibold text-lg">
                  CHỌN HÀNH KHÁCH
                </h2>
                <button
                  onClick={onClose}
                  className="text-white"
                  aria-label="Đóng"
                >
                  <X size={24} />
                </button>
              </div>
              
              {/* Content với padding giống MobileMenu */}
              <div className="flex-1 overflow-y-auto px-[20px] pt-[17px] pb-20">
                <div className="space-y-6">
                  {/* Adult passengers */}
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-lg">Người lớn</div>
                      <div className="text-sm text-gray-500">Từ 12 tuổi trở lên</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button 
                        className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center bg-white"
                        onClick={() => handleAdultChange(false)}
                        disabled={adults <= 1}
                      >
                        <span className="text-xl">-</span>
                      </button>
                      <span className="w-10 text-center font-medium text-lg">{adults}</span>
                      <button 
                        className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center bg-white"
                        onClick={() => handleAdultChange(true)}
                        disabled={adults >= 9}
                      >
                        <span className="text-xl">+</span>
                      </button>
                    </div>
                  </div>

                  {/* Children passengers */}
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-lg">Trẻ em</div>
                      <div className="text-sm text-gray-500">Từ 2-11 tuổi</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button 
                        className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center bg-white"
                        onClick={() => handleChildrenChange(false)}
                        disabled={children <= 0}
                      >
                        <span className="text-xl">-</span>
                      </button>
                      <span className="w-10 text-center font-medium text-lg">{children}</span>
                      <button 
                        className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center bg-white"
                        onClick={() => handleChildrenChange(true)}
                        disabled={children >= 9}
                      >
                        <span className="text-xl">+</span>
                      </button>
                    </div>
                  </div>

                  {/* Infant passengers */}
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-lg">Em bé</div>
                      <div className="text-sm text-gray-500">Dưới 2 tuổi</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button 
                        className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center bg-white"
                        onClick={() => handleInfantChange(false)}
                        disabled={infants <= 0}
                      >
                        <span className="text-xl">-</span>
                      </button>
                      <span className="w-10 text-center font-medium text-lg">{infants}</span>
                      <button 
                        className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center bg-white"
                        onClick={() => handleInfantChange(true)}
                        disabled={infants >= adults || infants >= 9}
                      >
                        <span className="text-xl">+</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Fixed bottom button */}
              <div className="absolute bottom-0 left-0 right-0 p-[20px] bg-white border-t border-gray-100">
                <button 
                  className="w-full bg-[#1D4DE1] text-white py-3 rounded-full font-medium text-lg"
                  onClick={handleDone}
                >
                  Xác nhận
                </button>
              </div>
            </>
          ) : (
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Chọn hành khách</h2>
                <button onClick={onClose} className="p-2 text-2xl">
                  ×
                </button>
              </div>
              
              <div className="space-y-4">
                {/* Adult passengers */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Người lớn</div>
                    <div className="text-sm text-gray-500">Từ 12 tuổi trở lên</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button 
                      className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center"
                      onClick={() => handleAdultChange(false)}
                      disabled={adults <= 1}
                    >
                      -
                    </button>
                    <span className="w-8 text-center">{adults}</span>
                    <button 
                      className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center"
                      onClick={() => handleAdultChange(true)}
                      disabled={adults >= 9}
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Children passengers */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Trẻ em</div>
                    <div className="text-sm text-gray-500">Từ 2-11 tuổi</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button 
                      className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center"
                      onClick={() => handleChildrenChange(false)}
                      disabled={children <= 0}
                    >
                      -
                    </button>
                    <span className="w-8 text-center">{children}</span>
                    <button 
                      className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center"
                      onClick={() => handleChildrenChange(true)}
                      disabled={children >= 9}
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Infant passengers */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Em bé</div>
                    <div className="text-sm text-gray-500">Dưới 2 tuổi</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button 
                      className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center"
                      onClick={() => handleInfantChange(false)}
                      disabled={infants <= 0}
                    >
                      -
                    </button>
                    <span className="w-8 text-center">{infants}</span>
                    <button 
                      className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center"
                      onClick={() => handleInfantChange(true)}
                      disabled={infants >= adults || infants >= 9}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div className="fixed bottom-4 left-4 right-4">
                <button 
                  className="w-full bg-blue-600 text-white py-3 rounded-full font-medium"
                  onClick={handleDone}
                >
                  Xác nhận
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Desktop dropdown version */}
      {!onConfirm && (        <div className="relative" ref={dropdownRef}>     
         <div 
            className="flex items-center gap-2 cursor-pointer px-4 h-[40px] hover:bg-gray-100 rounded-full border border-gray-200"
            onClick={toggleOpen}
          >
            <Image src="/images/booking/passenger.svg" alt="Hành khách" width={20} height={20} style={{ width: 'auto', height: 'auto' }} />
            <span className="text-base font-normal leading-none tracking-[0%]">{getPassengerSummary()}</span>
            <ChevronDown 
              size={18} 
              className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} 
            />
          </div>

          {isOpen && (
            <div 
              className="absolute top-full left-0 bg-white rounded-lg shadow-lg p-5 z-50 min-w-[320px] border border-gray-100"
              style={{ boxShadow: '0px 0px 10px 0px rgba(0, 0, 0, 0.15)' }}
            >
              <h3 className="text-base font-normal leading-none tracking-[0%] mb-3 ">Vui lòng lựa chọn số lượng hành khách chính xác để xem được mức giá tốt nhất.</h3>
              
              {/* Adult passengers */}
              <div className="flex items-center justify-between mb-5">                <div className="flex items-center gap-3">
                  <Image src="/images/common/adult.svg" alt="Người lớn" width={7} height={7} style={{ width: 'auto', height: 'auto' }} />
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
              <div className="flex items-center justify-between mb-3">                <div className="flex items-center gap-3">
                  <Image src="/images/common/children.svg" alt="Trẻ em" width={7} height={7} style={{ width: 'auto', height: 'auto' }} />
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
              <div className="flex items-center justify-between mb-3">                <div className="flex items-center gap-3">
                  <Image src="/images/common/children.svg" alt="Trẻ sơ sinh" width={7} height={7} style={{ width: 'auto', height: 'auto' }} />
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
      )}
    </>
  );
};

export default PassengerSelector;