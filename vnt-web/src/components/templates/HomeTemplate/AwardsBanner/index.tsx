import AwardsBannerDesktop from "./Desktop";
import AwardsBannerMobile from "./Mobile";
import { Award } from "./types";

function AwardsBanner() {
  const awards: Award[] = [
      {
        image: '/images/common/award.png',
        title: 'TẠO DỰNG LÒNG TIN',
        subtitle: 'Với 15 năm kinh nghiệm',
        isSpecial: true
      },
      {
        image: '/images/common/uytin.png',
        title: 'Uy tín đặt lên',
        subtitle: 'hàng đầu',
      },
      {
        image: '/images/common/mucgia.png',
        title: 'Luôn cung cấp mức giá',
        subtitle: 'hợp lý',
      },
      {
        image: '/images/common/hailong.png',
        title: '99% khách hàng hài lòng với',
        subtitle: 'dịnh vụ của chúng tôi',
      },
    ];  
    
  return (
   <>
    <div className="hidden xss:block">
        <AwardsBannerDesktop awards={awards} />
    </div>
    <div className="block xss:hidden">
        <AwardsBannerMobile awards={awards} />
    </div>
   </>
  );
}

export default AwardsBanner;