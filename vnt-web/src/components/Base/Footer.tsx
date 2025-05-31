'use client';
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

function Footer() {
  const airlineLogosRef = useRef<HTMLDivElement>(null);
  const airlineLogosWrapperRef = useRef<HTMLDivElement>(null);

  // List of airline logos
  const airlineLogos = [
    { src: "/images/airlines/vietnam-airlines.png", alt: "Vietnam Airlines" },
    { src: "/images/airlines/cathay-pacific.png", alt: "Cathay Pacific" },
    { src: "/images/airlines/malaysia-airines.png", alt: "Malaysia Airlines" },
    { src: "/images/airlines/bamboo-airways.png", alt: "Bamboo Airways" },
    { src: "/images/airlines/delta-airlines.png", alt: "Delta Airlines" },
    { src: "/images/airlines/korean-air.png", alt: "Korean Air" },
    { src: "/images/airlines/philippine-airlines.png", alt: "Philippine Airlines" },
    { src: "/images/airlines/singapore-airlines.png", alt: "Singapore Airlines" },
    { src: "/images/airlines/swiss.png", alt: "Swiss Airlines" },
    { src: "/images/airlines/turkish-airlines.png", alt: "Turkish Airlines" },
  ];

  // Social media icons
  const socialMedia = [
    { src: "/images/socials/facebook.svg", alt: "Facebook", href: "#" },
    { src: "/images/socials/instagram.svg", alt: "Instagram", href: "#" },
    { src: "/images/socials/zalo.svg", alt: "Zalo", href: "#" },
    { src: "/images/socials/linkedin.svg", alt: "LinkedIn", href: "#" },
    { src: "/images/socials/pinterest.svg", alt: "Pinterest", href: "#" },
    { src: "/images/socials/x.svg", alt: "X", href: "#" },
  ];

  // Animation for airline logos
  useEffect(() => {
    if (!airlineLogosRef.current || !airlineLogosWrapperRef.current) return;
    
    const container = airlineLogosRef.current;
    const wrapper = airlineLogosWrapperRef.current;
    
    // Clone the logos for seamless infinite scroll effect
    const cloneLogos = () => {
      const items = container.querySelectorAll('.airline-logo');
      items.forEach(item => {
        const clone = item.cloneNode(true);
        container.appendChild(clone);
      });
    };
    
    cloneLogos();
      // Get the width of the container after cloning
    const scrollWidth = container.scrollWidth;    
    
    // Create infinite scroll animation with CSS
    const startAnimation = () => {
      container.style.setProperty('--scroll-width', `-${scrollWidth / 2}px`);
      container.style.animation = 'scrollEffect 60s linear infinite';
      
      // Add keyframes if not already in document
      if (!document.querySelector('#airlineLogosAnimation')) {
        const style = document.createElement('style');
        style.id = 'airlineLogosAnimation';
        style.textContent = `
          @keyframes scrollEffect {
            0% { transform: translateX(0); }
            100% { transform: translateX(var(--scroll-width)); }
          }
        `;
        document.head.appendChild(style);
      }
    };
    
    startAnimation();
    
    // Pause animation on hover
    const handleMouseEnter = () => {
      container.style.animationPlayState = 'paused';
    };
    
    const handleMouseLeave = () => {
      container.style.animationPlayState = 'running';
    };
    
    wrapper.addEventListener('mouseenter', handleMouseEnter);
    wrapper.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      wrapper.removeEventListener('mouseenter', handleMouseEnter);
      wrapper.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);  return (
    <footer 
      className="relative w-full bg-cover bg-center text-white" 
      style={{ backgroundImage: "url('/images/common/footer-bg.png')" }}
    >
      {/* Main Footer Content */}
      <div className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto pt-10 pb-6">        {/* Newsletter Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <Image 
              src="/images/common/footer-logo.svg" 
              alt="Vietnam Tickets Logo" 
              width={250} 
              height={80} 
              className="w-auto h-auto"
            />
          </div>
          
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 w-full md:w-auto">
            <div>
              <h3 className="font-bold text-xl mb-1">Join our newsletter</h3>
              <p className="text-sm">Subscribe to get deal & update in your email</p>
            </div>
            <div className="relative w-full lg:w-auto">
              <input 
                type="email" 
                placeholder="Nhập email/số điện của bạn" 
                className="px-4 py-2 w-full lg:w-[352px] h-[45px] bg-white text-[#5F5F5F] rounded-[5px] focus:outline-none" 
              />
              <button className="bg-[#FE9900] text-white w-[93px] h-[32px] rounded-[50px] hover:bg-yellow-600 transition absolute right-2 top-1/2 transform -translate-y-1/2">
                GỬI
              </button>
            </div>
          </div>
        </div>
          {/* Information Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-12">
          {/* Office Info */}          <div className="lg:col-span-6">
            <h3 className="text-lg font-bold uppercase mb-4">VĂN PHÒNG TẠI TP HỒ CHÍ MINH</h3>            <div className="text-sm space-y-3">              <p><span className="font-bold">Trụ sở chính:</span> 69 Võ Thị Sáu, P.6, Q.3, TP Hồ Chí Minh</p>
              <p><span className="font-bold">Chi nhánh:</span> 173 Nguyễn Thị Minh Khai, P.Phạm Ngũ Lão, Q.1, TP Hồ Chí Minh</p>
              <p><span className="font-bold">Điện thoại:</span> <span className="text-[#FFD83B] font-semibold text-base md:text-lg lg:text-[20px]">1900 3173 - (028) 3936 2020 - (028) 3925 9950</span></p>              <p><span className="font-bold">Email:</span> info@vietnam-tickets.com</p>              <p><span className="font-bold">Website:</span> vietnam-tickets.com</p>
              <p><span className="font-bold">GPKD:</span> 0314558363</p>            </div>
          </div>

          {/* Right columns */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4">
            {/* About Column */}
            <div>
              <h3 className="text-lg font-bold uppercase mb-4">GIỚI THIỆU</h3>
              <ul className="space-y-3 text-sm">
                <li><Link href="#">Về chúng tôi</Link></li>
                <li><Link href="#">Tuyển dụng</Link></li>
              </ul>
              <div className="flex flex-col mt-8 gap-4">
                <Image 
                  src="/images/others/iata.png" 
                  alt="IATA" 
                  width={80} 
                  height={80} 
                />
                <Image 
                  src="/images/others/bo-cong-thuong.png" 
                  alt="Bộ Công Thương" 
                  width={120} 
                  height={45} 
                />
              </div>
            </div>

            {/* Services Column */}
            <div>
              <h3 className="text-lg font-bold uppercase mb-4">DỊCH VỤ</h3>
              <ul className="space-y-3 text-sm">
                <li><Link href="#">Vé máy bay nội địa</Link></li>
                <li><Link href="#">Vé máy bay quốc tế</Link></li>
                <li><Link href="#">Tour du lịch</Link></li>
                <li><Link href="#">Dịch vụ Visa</Link></li>
                <li><Link href="#">Dịch vụ khách sạn</Link></li>
                <li><Link href="#">Tin tức</Link></li>
              </ul>
            </div>

            {/* Support Column */}
            <div>
              <h3 className="text-lg font-bold uppercase mb-4">HỖ TRỢ</h3>              <ul className="space-y-3 text-sm">
                <li><Link href="#">Liên hệ</Link></li>
                <li><Link href="#">Thanh toán</Link></li>
                <li><Link href="#">Chính sách bảo mật</Link></li>
                <li><Link href="#">Điều khoản sử dụng</Link></li>
                <li><Link href="#">Các đơn vị hợp tác</Link></li>
                <li><Link href="#">Đăng ký đối tác</Link></li>
              </ul>
            </div>
          </div>
        </div>
          {/* Payment Methods and Social Media Row */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-8">
          {/* Payment Methods */}
          <div>
            <p className="font-bold mb-2">Hình thức thanh toán</p>
            <Image 
              src="/images/payment/list-payment.svg" 
              alt="Payment Methods" 
              width={342} 
              height={33} 
              className="w-full max-w-[342px] h-auto"
            />
          </div>
            {/* Social Media Follow */}
          <div>
            <div className="flex flex-col items-start sm:items-end">
              <span className="mb-2 font-bold">Theo dõi chúng tôi</span>
              <div className="flex gap-3">
                {socialMedia.map((social, index) => (
                  <Link key={index} href={social.href}>
                    <Image 
                      src={social.src} 
                      alt={social.alt} 
                      width={30} 
                      height={30} 
                      className="w-auto h-auto"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Airlines Logo Carousel */}
        <div 
          ref={airlineLogosWrapperRef} 
          className="overflow-hidden mb-0"
        >
          <div 
            ref={airlineLogosRef} 
            className="flex gap-6"
            style={{ width: "max-content" }}
          >
            {airlineLogos.map((logo, index) => (
              <div key={index} className="airline-logo flex-shrink-0">
                <Image 
                  src={logo.src} 
                  alt={logo.alt} 
                  width={209} 
                  height={40} 
                  style={{ height: '40px', width: 'auto', objectFit: 'contain' }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>     
       {/* Copyright Section */}
      <div className="border-t border-[#0577CA] max-w-[1260px] mx-auto">
        <div className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto py-5">
          <p className="text-center text-sm">
            © Copyright {new Date().getFullYear()}. Bản quyền thuộc về CÔNG TY CỔ PHẦN VIỆT NAM TICKETS
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;