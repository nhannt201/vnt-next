import Link from 'next/link';
import ExploreCard, {
  ExploreCardProps,
} from '@/components/organisms/ExploreCard';

const ExploreMoreSection = () => {
  // Mock data for the cards - 16 items total across 4 rows
  const exploreCards: ExploreCardProps[] = [
    {
      id: '1',
      image: '/images/thumbnails/di-quoc-te-1.png',
      title: 'Vé máy bay Đà Nẵng Cà Mau: Lịch trình bay, giá vé mới nhất 2024',
      description:
        'Gọi ngay 1900 3173. Vé máy bay Đà Nẵng Cà Mau: lịch trình, giá vé CHI TIẾT từ A-Z. Booking ko phí ẩn.',
      link: '#',
    },
    {
      id: '2',
      image: '/images/thumbnails/di-quoc-te-1.png',
      title: 'Vé máy bay Đà Nẵng Cà Mau: Lịch trình bay đi về mới nhất',
      description:
        'Gọi ngay 1900 3173. Vé máy bay Đà Nẵng Cà Mau: lịch trình, giá vé CHI TIẾT từ A-Z. Booking ko phí ẩn.',
      link: '#',
    },
    {
      id: '3',
      image: '/images/thumbnails/di-quoc-te-1.png',
      title: 'Vé máy bay Đà Nẵng Cà Mau: Giá vé mới nhất 2024',
      description:
        'Gọi ngay 1900 3173. Vé máy bay Đà Nẵng Cà Mau: lịch trình, giá vé CHI TIẾT từ A-Z. Booking ko phí ẩn.',
      link: '#',
    },
    {
      id: '4',
      image: '/images/thumbnails/di-quoc-te-1.png',
      title: 'Vé máy bay Sài Gòn Incheon: Lịch trình bay, giá vé mới nhất 2024',
      description:
        'Gọi ngay 1900 3173. Vé máy bay Đà Nẵng Cà Mau: lịch trình, giá vé CHI TIẾT từ A-Z. Booking ko phí ẩn.',
      link: '#',
    },
    {
      id: '5',
      image: '/images/thumbnails/di-quoc-te-1.png',
      title: 'Ưu đãi đặc biệt: Khám phá Indonesia với giảm giá 25% lần đầu',
      description:
        'Gọi ngay 1900 3173. Vé máy bay Đà Nẵng Cà Mau: lịch trình, giá vé CHI TIẾT từ A-Z. Booking ko phí ẩn.',
      link: '#',
    },
    {
      id: '6',
      image: '/images/thumbnails/di-quoc-te-1.png',
      title: 'Mùa hè rực rỡ với vé máy bay khứ hồi giá siêu rẻ chỉ từ 15%',
      description:
        'Gọi ngay 1900 3173. Vé máy bay Đà Nẵng Cà Mau: lịch trình, giá vé CHI TIẾT từ A-Z. Booking ko phí ẩn.',
      link: '#',
    },
    {
      id: '7',
      image: '/images/thumbnails/di-quoc-te-1.png',
      title:
        'Vé máy bay Hà Nội Singapore: Lịch trình bay, giá vé mới nhất 2024',
      description:
        'Gọi ngay 1900 3173. Vé máy bay Đà Nẵng Cà Mau: lịch trình, giá vé CHI TIẾT từ A-Z. Booking ko phí ẩn.',
      link: '#',
    },
    {
      id: '8',
      image: '/images/thumbnails/di-quoc-te-1.png',
      title: 'Ưu đãi đặc biệt: Vé máy bay Hà Nội - Tokyo giảm giá đến 30%',
      description:
        'Gọi ngay 1900 3173. Vé máy bay Đà Nẵng Cà Mau: lịch trình, giá vé CHI TIẾT từ A-Z. Booking ko phí ẩn.',
      link: '#',
    },
    {
      id: '9',
      image: '/images/thumbnails/di-quoc-te-1.png',
      title:
        'Vé máy bay TP Hồ Chí Minh đi Los Angeles: Lịch trình bay mới nhất 2024',
      description:
        'Gọi ngay 1900 3173. Vé máy bay Đà Nẵng Cà Mau: lịch trình, giá vé CHI TIẾT từ A-Z. Booking ko phí ẩn.',
      link: '#',
    },
    {
      id: '10',
      image: '/images/thumbnails/di-quoc-te-1.png',
      title: 'Vé máy bay Đà Nẵng Đài Loan: Lịch trình bay, giá vé tốt nhất',
      description:
        'Gọi ngay 1900 3173. Vé máy bay Đà Nẵng Cà Mau: lịch trình, giá vé CHI TIẾT từ A-Z. Booking ko phí ẩn.',
      link: '#',
    },
    {
      id: '11',
      image: '/images/thumbnails/di-quoc-te-1.png',
      title:
        'Vé máy bay Hà Nội Seoul: Khám phá thủ đô Hàn Quốc với giá cực tốt',
      description:
        'Gọi ngay 1900 3173. Vé máy bay Đà Nẵng Cà Mau: lịch trình, giá vé CHI TIẾT từ A-Z. Booking ko phí ẩn.',
      link: '#',
    },
    {
      id: '12',
      image: '/images/thumbnails/di-quoc-te-1.png',
      title: 'Bay đến Bangkok với ưu đãi giảm giá đặc biệt mùa du lịch',
      description:
        'Gọi ngay 1900 3173. Vé máy bay Đà Nẵng Cà Mau: lịch trình, giá vé CHI TIẾT từ A-Z. Booking ko phí ẩn.',
      link: '#',
    },
    {
      id: '13',
      image: '/images/thumbnails/di-quoc-te-1.png',
      title: 'Vé máy bay Cần Thơ Hà Nội: Lịch trình bay, giá vé mới nhất 2024',
      description:
        'Gọi ngay 1900 3173. Vé máy bay Đà Nẵng Cà Mau: lịch trình, giá vé CHI TIẾT từ A-Z. Booking ko phí ẩn.',
      link: '#',
    },
    {
      id: '14',
      image: '/images/thumbnails/di-quoc-te-1.png',
      title: 'Chuyến bay từ TP Hồ Chí Minh đi Phú Quốc: Giá vé ưu đãi',
      description:
        'Gọi ngay 1900 3173. Vé máy bay Đà Nẵng Cà Mau: lịch trình, giá vé CHI TIẾT từ A-Z. Booking ko phí ẩn.',
      link: '#',
    },
    {
      id: '15',
      image: '/images/thumbnails/di-quoc-te-1.png',
      title: 'Vé máy bay Hà Nội Nha Trang: Lịch trình bay, giá vé tốt nhất',
      description:
        'Gọi ngay 1900 3173. Vé máy bay Đà Nẵng Cà Mau: lịch trình, giá vé CHI TIẾT từ A-Z. Booking ko phí ẩn.',
      link: '#',
    },
    {
      id: '16',
      image: '/images/thumbnails/di-quoc-te-1.png',
      title:
        'Chuyến bay từ Đà Nẵng đi Phú Quốc: Lịch trình bay, giá vé tốt nhất',
      description:
        'Gọi ngay 1900 3173. Vé máy bay Đà Nẵng Cà Mau: lịch trình, giá vé CHI TIẾT từ A-Z. Booking ko phí ẩn.',
      link: '#',
    },
  ]; // Using the shared ExploreCard component from organisms

  // Show only 8 items on mobile/tablet, all 16 on desktop
  const displayedCards = exploreCards.slice(0, 8); // Always show 8 items for mobile

  return (
    <section className="w-full py-8 sm:py-10 md:py-12 bg-[#F5F5F5]">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 md:px-8 lg:px-8">
        <h2 className="text-[16px] sm:text-[20px] md:text-[23px] font-bold mb-6 sm:mb-8 md:mb-10">
          Khám phá thêm vé máy bay nội
        </h2>

        {/* Cards Container - Desktop: 4 columns, Tablet: 3 columns, Mobile: 2 columns */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-y-4 sm:gap-y-6 md:gap-y-8 gap-x-3 sm:gap-x-5 md:gap-x-[30px] lg:gap-x-[50px]">
          {displayedCards.map((card) => (
            <div key={card.id} className="flex justify-center">
              <ExploreCard card={card} />
            </div>
          ))}{' '}
        </div>

        {/* See More Link at the bottom */}
        <div className="mt-6 sm:mt-8 text-center">
          <Link
            href="/chi-tiet-ve-may-bay"
            className="text-[#1D4DE1] text-xs sm:text-sm md:text-base font-medium hover:underline"
          >
            Xem thêm
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ExploreMoreSection;
