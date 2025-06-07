import Image from 'next/image';
import ArticleCategoryCard from '@/components/molecules/ArticleCategoryCard';
import Breadcrumb from '@/components/molecules/Breadcrumb';

interface ArticleContentProps {
  title: string;
}

function ArticleContent({ title }: ArticleContentProps) {
  // Mock data for categories
  const categories = [
    'Những lý do để mua vé máy bay đi Hàn Quốc tháng 10',
    'Thông tin khuyến mãi vé máy bay đi Hàn Quốc tháng 10',
    'Một số mẹo du lịch Hàn Quốc tháng 10',
    'Mua vé máy bay đi Hàn Quốc Tháng 10 tại VIETNAM TICKETS',
  ];

  // Mock content sections
  const contentSections = [
    {
      title: 'NHỮNG LÝ DO ĐỂ MUA VÉ MÁY BAY ĐI HÀN QUỐC THÁNG 10',
      content: `<p>Tháng 10 là thời điểm lý tưởng để du lịch Hàn Quốc với thời tiết mát mẻ, khí hậu dễ chịu. Đây cũng là mùa thu đẹp nhất trong năm tại xứ sở kim chi với những cảnh sắc thiên nhiên tuyệt đẹp.</p>
                <p>Giá vé máy bay trong tháng 10 thường có nhiều chương trình khuyến mãi hấp dẫn, giúp bạn tiết kiệm chi phí đáng kể cho chuyến du lịch của mình.</p>`,
    },
    {
      title: 'THÔNG TIN KHUYẾN MÃI VÉ MÁY BAY ĐI HÀN QUỐC THÁNG 10',
      content: `<p>Vietnam Tickets hiện đang có nhiều chương trình khuyến mãi đặc biệt cho vé máy bay đi Hàn Quốc trong tháng 10:</p>
                <ul><li>Giảm giá lên đến 30% cho các chuyến bay của Korean Air</li>
                <li>Ưu đãi đặc biệt cho khách hàng đặt vé sớm</li>
                <li>Tặng voucher khách sạn khi mua vé khứ hồi</li></ul>`,
    },
    {
      title: 'MỘT SỐ MẸO DU LỊCH HÀN QUỐC THÁNG 10',
      content: `<p>Để có chuyến du lịch Hàn Quốc tháng 10 trọn vẹn, bạn nên lưu ý một số điều sau:</p>
                <p>Chuẩn bị quần áo ấm vì thời tiết bắt đầu se lạnh. Nên mang theo áo khoác mỏng và trang phục nhiều lớp.</p>
                <p>Đây là mùa du lịch cao điểm nên nên đặt vé và khách sạn sớm để có giá tốt nhất.</p>`,
    },
    {
      title: 'MUA VÉ MÁY BAY ĐI HÀN QUỐC THÁNG 10 TẠI VIETNAM TICKETS',
      content: `<p>Vietnam Tickets cam kết mang đến cho khách hàng dịch vụ tốt nhất với:</p>
                <ul><li>Giá vé cạnh tranh nhất thị trường</li>
                <li>Hỗ trợ tư vấn 24/7</li>
                <li>Quy trình đặt vé đơn giản, nhanh chóng</li>
                <li>Chính sách hoàn hủy linh hoạt</li></ul>`,
    },
  ];
  // Function to truncate title for breadcrumb
  const truncateTitle = (text: string, maxLength: number = 50) => {
    return text.length > maxLength
      ? text.substring(0, maxLength) + '...'
      : text;
  };

  // Breadcrumb items
  const breadcrumbItems = [
    { label: 'Trang chủ', href: '/' },
    { label: 'Vé quốc tế', href: '/ve-quoc-te' },
    { label: truncateTitle(title) }, // No href for current page
  ];

  return (
    <div className="w-[840px] bg-white p-[25px]">
      {' '}
      {/* Breadcrumb */}
      <div className="flex items-center justify-between mb-6">
        <Breadcrumb items={breadcrumbItems} />

        {/* Share and Rating buttons */}
        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-1 text-blue-600 hover:text-blue-800">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z" />
            </svg>
            <span>Chia sẻ</span>
          </button>
          <button className="flex items-center space-x-1 text-yellow-600 hover:text-yellow-800">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span>Đánh giá</span>
          </button>
        </div>
      </div>
      {/* Article Title */}
      <h1
        className="text-black text-left mb-6"
        style={{
          fontWeight: 600,
          fontSize: '23px',
        }}
      >
        {title}
      </h1>
      {/* Thumbnail Image */}
      <div className="mb-6">
        <Image
          src="/images/thumbnails/seoul-thumb.png"
          alt="Seoul thumbnail"
          width={790}
          height={443}
          className="w-full h-auto"
          priority
        />
      </div>
      {/* Article Category Card */}
      <div className="mb-8">
        <ArticleCategoryCard categories={categories} />
      </div>
      {/* Article Content */}
      <div className="space-y-8">
        {contentSections.map((section, index) => (
          <div key={index}>
            <h2
              className="mb-4"
              style={{
                fontWeight: 600,
                fontSize: '23px',
                color: '#3E67B2',
              }}
            >
              {section.title}
            </h2>
            <div
              className="text-black"
              style={{
                fontWeight: 400,
                fontSize: '16px',
              }}
              dangerouslySetInnerHTML={{ __html: section.content }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ArticleContent;
