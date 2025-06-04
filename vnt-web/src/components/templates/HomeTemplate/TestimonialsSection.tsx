'use client';
import Image from 'next/image';
import { useRef, useEffect, useState } from 'react';
import { ReactSVG } from 'react-svg';

interface TestimonialProps {
  quote: string;
  author: string;
  email: string;
  avatar: string;
  rating: number;
}

const TestimonialsSection: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [scrollbarWidth, setScrollbarWidth] = useState<number>(0);
  const [scrollPosition, setScrollPosition] = useState<number>(0);

  const testimonials: TestimonialProps[] = [
    {
      quote:
        'Tôi rất thích trang website này vì cung cấp rất nhiều thông tin về các chuyến bay. Dịch vụ khách hàng tuyệt vời và giá cả cạnh tranh.',
      author: 'Nguyễn Thanh Hà',
      email: 'thanhha@gmail.com',
      avatar: '/images/avatars/avt-1.png',
      rating: 5,
    },
    {
      quote:
        'Giá vé rất cạnh tranh so với những nơi khác. Tôi đã tiết kiệm được kha khá cho chuyến du lịch gia đình mình. Sẽ tiếp tục sử dụng dịch vụ.',
      author: 'Trần Minh Đức',
      email: 'minhduc@example.com',
      avatar: '/images/avatars/avt-2.png',
      rating: 4,
    },
    {
      quote:
        'Thủ tục đặt vé đơn giản, dễ hiểu. Tôi không gặp khó khăn gì khi sử dụng website này. Nhân viên hỗ trợ rất nhanh và chuyên nghiệp.',
      author: 'Phạm Thị Lan Anh',
      email: 'lananh@example.com',
      avatar: '/images/avatars/avt-3.png',
      rating: 5,
    },
    {
      quote:
        'Website đáng tin cậy với dịch vụ chăm sóc khách hàng xuất sắc. Tôi đã được hỗ trợ rất nhiệt tình khi gặp sự cố với đặt vé.',
      author: 'Lê Văn Tùng',
      email: 'levantung@example.com',
      avatar: '/images/avatars/avt-1.png',
      rating: 5,
    },
    {
      quote:
        'Giao diện trực quan, dễ sử dụng. Tìm kiếm và so sánh giá vé máy bay rất nhanh chóng và tiện lợi.',
      author: 'Đỗ Thị Hương',
      email: 'dohuong@example.com',
      avatar: '/images/avatars/avt-2.png',
      rating: 5,
    },
    {
      quote:
        'Rất hài lòng với dịch vụ. Tôi đã đặt vé cho cả gia đình và mọi thứ đều diễn ra suôn sẻ từ đặt vé đến check-in.',
      author: 'Hoàng Minh Tuấn',
      email: 'minhtuan@example.com',
      avatar: '/images/avatars/avt-3.png',
      rating: 4,
    },
  ];

  // Function to handle click on scrollbar
  const handleScrollbarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (scrollContainerRef.current) {
      const { clientWidth } = scrollContainerRef.current;
      const { left } = e.currentTarget.getBoundingClientRect();
      const clickPosition = e.clientX - left;

      // Calculate new scroll position based on click position
      const clickPositionRatio = clickPosition / clientWidth;
      const { scrollWidth } = scrollContainerRef.current;
      const newScrollPosition =
        (scrollWidth - clientWidth) * clickPositionRatio;

      scrollContainerRef.current.scrollLeft = newScrollPosition;
    }
  };

  useEffect(() => {
    const updateScrollbarWidth = () => {
      if (scrollContainerRef.current) {
        const { scrollWidth, clientWidth } = scrollContainerRef.current;
        const scrollableWidth = scrollWidth - clientWidth;

        if (scrollableWidth > 0) {
          // Calculate scrollbar width as a percentage of the container width
          const containerWidth = clientWidth;
          const viewportRatio = clientWidth / scrollWidth;
          setScrollbarWidth(Math.max(containerWidth * viewportRatio, 50)); // Minimum thumb size of 50px
        }
      }
    };

    const handleScroll = () => {
      if (scrollContainerRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } =
          scrollContainerRef.current;
        const maxScrollLeft = scrollWidth - clientWidth;

        // Calculate scroll position as percentage
        const scrollPercentage = scrollLeft / maxScrollLeft;
        const maxScrollPosition = clientWidth - scrollbarWidth;
        setScrollPosition(scrollPercentage * maxScrollPosition);
      }
    };

    // Initial calculation
    updateScrollbarWidth();

    // Add listeners
    const currentRef = scrollContainerRef.current;
    if (currentRef) {
      currentRef.addEventListener('scroll', handleScroll);
      window.addEventListener('resize', updateScrollbarWidth);
    }

    // Clean up
    return () => {
      if (currentRef) {
        currentRef.removeEventListener('scroll', handleScroll);
      }
      window.removeEventListener('resize', updateScrollbarWidth);
    };
  }, [scrollbarWidth]);

  return (
    <section className="w-full bg-[#F5F5F5] py-[45px] xss:py-[60px]">
      <div className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto">
        <div className="flex flex-col md:flex-row items-start gap-8">
          {/* Left column - Heading */}
          <div className="w-full md:w-1/3 mb-8 md:mb-0 pt-[67px]">
            <h2 className="text-black font-[500] text-[16px] xss:text-[23px] leading-[100%] mb-[14px] font-roboto">
              Ý KIẾN VÀ CẢM NHẬN CỦA KHÁCH HÀNG
            </h2>
            <p className="text-black font-[400] text-[14px] xss:text-[16px] leading-[100%] font-roboto">
              Những lời nhận xét chân thành của Quý khách hàng
            </p>
          </div>

          {/* Right column - Testimonials */}
          <div className="w-full md:w-2/3">
            {/* Custom testimonials container with scrollbar */}
            <div className="relative">
              {/* Testimonials horizontal scroll container */}
              <div
                ref={scrollContainerRef}
                className="flex overflow-x-auto pb-8 scrollbar-hide relative z-10"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                <div className="flex gap-8">
                  {testimonials.map((testimonial, index) => (
                    <div key={index} className="flex flex-col">
                      {/* Single testimonial with stacked layout */}
                      <div className="w-[320px] relative mb-8">
                        {/* Card with quote background covering all content */}
                        <div className="relative">
                          {/* Full size quote SVG overlay covering entire card */}
                          <div className="absolute inset-0 w-full h-full">
                            <ReactSVG
                              src="/images/common/quote.svg"
                              beforeInjection={(svg) => {
                                svg.setAttribute('width', '320');
                                svg.setAttribute('height', '260');
                                svg.style.objectFit = 'contain';
                                svg.style.objectPosition = 'right top';
                              }}
                              className="w-full h-full"
                            />
                          </div>

                          {/* Content container with z-index to appear above the quote background */}
                          <div className="relative z-10 w-full pt-5 pb-[60px] px-5">
                            {/* Stars rating */}
                            <div className="flex mb-4">
                              {[...Array(testimonial.rating)].map((_, i) => (
                                <ReactSVG
                                  key={i}
                                  src="/images/common/star.svg"
                                  beforeInjection={(svg) => {
                                    svg.setAttribute('width', '22.17');
                                    svg.setAttribute('height', '22.17');
                                  }}
                                  className="inline-block"
                                />
                              ))}
                            </div>

                            {/* Testimonial text */}
                            <p className="text-[16px] leading-[150%] mb-0 h-[96px] line-clamp-4 overflow-hidden">
                              {testimonial.quote}
                            </p>

                            {/* Double quote icon - positioned bottom right */}
                            <div className="absolute bottom-4 right-4">
                              <ReactSVG
                                src="/images/common/db-quote.svg"
                                beforeInjection={(svg) => {
                                  svg.setAttribute('width', '25');
                                  svg.setAttribute('height', '19.23');
                                }}
                                className="text-[#FFD83B]"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Author info positioned at bottom */}
                        <div className="flex items-center self-start ml-2 mt-2">
                          <div className="mr-3">
                            <Image
                              src={testimonial.avatar}
                              alt={testimonial.author}
                              width={59}
                              height={59}
                              className="rounded-full"
                            />
                          </div>
                          <div>
                            <h4 className="font-semibold text-[16px]">
                              {testimonial.author}
                            </h4>
                            <p className="text-gray-500 text-[14px]">
                              {testimonial.email}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Custom scrollbar - with cursor pointer and click handler */}
              <div
                className="relative h-[6px] bg-[#E8E8E8] rounded-full mt-6 cursor-pointer"
                onClick={handleScrollbarClick}
              >
                <div
                  className="absolute h-full bg-[#FFD83B] rounded-full transition-all duration-200"
                  style={{
                    width: `${scrollbarWidth}px`,
                    left: `${scrollPosition}px`,
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
