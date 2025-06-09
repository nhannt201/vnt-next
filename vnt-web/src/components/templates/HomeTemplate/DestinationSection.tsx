'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

// Define interfaces for our component
interface Country {
  id: string;
  name: string;
}

interface CountryCollection {
  [key: string]: Country[];
}

interface ImageItem {
  id: string;
  image: string;
}

// New interface for flight info
interface FlightInfo {
  price: string;
  departureDate: string;
  returnDate: string;
}

// Screen size types
type ScreenSize = 'mobile' | 'tablet' | 'desktop';

// Custom CSS for extra small screens (added for better mobile support)
// Note: This assumes Tailwind is configured with 'xs' breakpoint at 480px
// If not, you can use standard media queries in a CSS file

const DestinationSection = () => {
  const router = useRouter();

  // State for selected continent and country
  const [activeContinent, setActiveContinent] = useState('asia');
  const [activeCountry, setActiveCountry] = useState('south-korea');
  const [screenSize, setScreenSize] = useState<ScreenSize>('desktop');
  const [itemsToDisplay, setItemsToDisplay] = useState(4);
  // Check screen size and set appropriate values
  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;

      if (width < 640) {
        setScreenSize('mobile');
        setItemsToDisplay(2);
      } else if (width < 1024) {
        setScreenSize('tablet');
        setItemsToDisplay(3);
      } else {
        setScreenSize('desktop');
        setItemsToDisplay(4);
      }
    };

    // Initial check
    checkScreenSize();

    // Add event listener for window resize
    window.addEventListener('resize', checkScreenSize);

    // Cleanup
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // List of continents
  const continents: { id: string; name: string }[] = [
    { id: 'asia', name: 'Châu Á' },
    { id: 'europe', name: 'Châu Âu' },
    { id: 'america', name: 'Châu Mỹ' },
    { id: 'africa', name: 'Châu Phi' },
    { id: 'oceania', name: 'Châu Đại Dương' },
  ];

  // Countries by continent
  const countriesByContinent: CountryCollection = {
    asia: [
      { id: 'afghanistan', name: 'Afghanistan' },
      { id: 'armenia', name: 'Armenia' },
      { id: 'azerbaijan', name: 'Azerbaijan' },
      { id: 'bahrain', name: 'Bahrain' },
      { id: 'bangladesh', name: 'Bangladesh' },
      { id: 'bhutan', name: 'Bhutan' },
      { id: 'brunei', name: 'Brunei' },
      { id: 'cambodia', name: 'Campuchia' },
      { id: 'china', name: 'Trung Quốc' },
      { id: 'cyprus', name: 'Síp' },
      { id: 'georgia', name: 'Georgia' },
      { id: 'india', name: 'Ấn Độ' },
      { id: 'indonesia', name: 'Indonesia' },
      { id: 'iran', name: 'Iran' },
      { id: 'iraq', name: 'Iraq' },
      { id: 'israel', name: 'Israel' },
      { id: 'japan', name: 'Nhật Bản' },
      { id: 'jordan', name: 'Jordan' },
      { id: 'kazakhstan', name: 'Kazakhstan' },
      { id: 'kuwait', name: 'Kuwait' },
      { id: 'kyrgyzstan', name: 'Kyrgyzstan' },
      { id: 'laos', name: 'Lào' },
      { id: 'lebanon', name: 'Liban' },
      { id: 'malaysia', name: 'Malaysia' },
      { id: 'maldives', name: 'Maldives' },
      { id: 'mongolia', name: 'Mông Cổ' },
      { id: 'myanmar', name: 'Myanmar' },
      { id: 'nepal', name: 'Nepal' },
      { id: 'north-korea', name: 'Triều Tiên' },
      { id: 'oman', name: 'Oman' },
      { id: 'pakistan', name: 'Pakistan' },
      { id: 'palestine', name: 'Palestine' },
      { id: 'philippines', name: 'Philippines' },
      { id: 'qatar', name: 'Qatar' },
      { id: 'saudi-arabia', name: 'Ả Rập Xê Út' },
      { id: 'singapore', name: 'Singapore' },
      { id: 'south-korea', name: 'Hàn Quốc' },
      { id: 'sri-lanka', name: 'Sri Lanka' },
      { id: 'syria', name: 'Syria' },
      { id: 'taiwan', name: 'Đài Loan' },
      { id: 'tajikistan', name: 'Tajikistan' },
      { id: 'thailand', name: 'Thái Lan' },
      { id: 'timor-leste', name: 'Đông Timor' },
      { id: 'turkmenistan', name: 'Turkmenistan' },
      { id: 'uae', name: 'Các Tiểu Vương quốc Ả Rập Thống nhất' },
      { id: 'uzbekistan', name: 'Uzbekistan' },
      { id: 'vietnam', name: 'Việt Nam' },
      { id: 'yemen', name: 'Yemen' },
    ],

    europe: [
      { id: 'albania', name: 'Albania' },
      { id: 'andorra', name: 'Andorra' },
      { id: 'armenia', name: 'Armenia' },
      { id: 'austria', name: 'Áo' },
      { id: 'azerbaijan', name: 'Azerbaijan' },
      { id: 'belarus', name: 'Belarus' },
      { id: 'belgium', name: 'Bỉ' },
      { id: 'bosnia', name: 'Bosnia và Herzegovina' },
      { id: 'bulgaria', name: 'Bulgaria' },
      { id: 'croatia', name: 'Croatia' },
      { id: 'cyprus', name: 'Síp' },
      { id: 'czechia', name: 'Séc' },
      { id: 'denmark', name: 'Đan Mạch' },
      { id: 'estonia', name: 'Estonia' },
      { id: 'finland', name: 'Phần Lan' },
      { id: 'france', name: 'Pháp' },
      { id: 'georgia', name: 'Georgia' },
      { id: 'germany', name: 'Đức' },
      { id: 'greece', name: 'Hy Lạp' },
      { id: 'hungary', name: 'Hungary' },
      { id: 'iceland', name: 'Iceland' },
      { id: 'ireland', name: 'Ireland' },
      { id: 'italy', name: 'Ý' },
      { id: 'kazakhstan', name: 'Kazakhstan' },
      { id: 'kosovo', name: 'Kosovo' },
      { id: 'latvia', name: 'Latvia' },
      { id: 'liechtenstein', name: 'Liechtenstein' },
      { id: 'lithuania', name: 'Lithuania' },
      { id: 'luxembourg', name: 'Luxembourg' },
      { id: 'malta', name: 'Malta' },
      { id: 'moldova', name: 'Moldova' },
      { id: 'monaco', name: 'Monaco' },
      { id: 'montenegro', name: 'Montenegro' },
      { id: 'netherlands', name: 'Hà Lan' },
      { id: 'north-macedonia', name: 'Bắc Macedonia' },
      { id: 'norway', name: 'Na Uy' },
      { id: 'poland', name: 'Ba Lan' },
      { id: 'portugal', name: 'Bồ Đào Nha' },
      { id: 'romania', name: 'Rumani' },
      { id: 'russia', name: 'Nga' },
      { id: 'san-marino', name: 'San Marino' },
      { id: 'serbia', name: 'Serbia' },
      { id: 'slovakia', name: 'Slovakia' },
      { id: 'slovenia', name: 'Slovenia' },
      { id: 'spain', name: 'Tây Ban Nha' },
      { id: 'sweden', name: 'Thụy Điển' },
      { id: 'switzerland', name: 'Thụy Sĩ' },
      { id: 'turkey', name: 'Thổ Nhĩ Kỳ' },
      { id: 'ukraine', name: 'Ukraina' },
      { id: 'united-kingdom', name: 'Vương quốc Anh' },
      { id: 'vatican', name: 'Vatican' },
    ],

    america: [
      // Bắc Mỹ
      { id: 'canada', name: 'Canada' },
      { id: 'united-states', name: 'Hoa Kỳ' },
      { id: 'mexico', name: 'Mexico' },

      // Trung Mỹ và Caribe
      { id: 'belize', name: 'Belize' },
      { id: 'costa-rica', name: 'Costa Rica' },
      { id: 'el-salvador', name: 'El Salvador' },
      { id: 'guatemala', name: 'Guatemala' },
      { id: 'honduras', name: 'Honduras' },
      { id: 'nicaragua', name: 'Nicaragua' },
      { id: 'panama', name: 'Panama' },
      { id: 'cuba', name: 'Cuba' },
      { id: 'dominican-republic', name: 'Cộng hòa Dominica' },
      { id: 'haiti', name: 'Haiti' },
      { id: 'jamaica', name: 'Jamaica' },
      { id: 'trinidad-and-tobago', name: 'Trinidad và Tobago' },
      { id: 'bahamas', name: 'Bahamas' },
      { id: 'barbados', name: 'Barbados' },

      // Nam Mỹ
      { id: 'argentina', name: 'Argentina' },
      { id: 'bolivia', name: 'Bolivia' },
      { id: 'brazil', name: 'Brazil' },
      { id: 'chile', name: 'Chile' },
      { id: 'colombia', name: 'Colombia' },
      { id: 'ecuador', name: 'Ecuador' },
      { id: 'guyana', name: 'Guyana' },
      { id: 'paraguay', name: 'Paraguay' },
      { id: 'peru', name: 'Peru' },
      { id: 'suriname', name: 'Suriname' },
      { id: 'uruguay', name: 'Uruguay' },
      { id: 'venezuela', name: 'Venezuela' },
    ],

    africa: [
      { id: 'algeria', name: 'Algeria' },
      { id: 'angola', name: 'Angola' },
      { id: 'benin', name: 'Benin' },
      { id: 'botswana', name: 'Botswana' },
      { id: 'burkina-faso', name: 'Burkina Faso' },
      { id: 'burundi', name: 'Burundi' },
      { id: 'cabo-verde', name: 'Cabo Verde' },
      { id: 'cameroon', name: 'Cameroon' },
      { id: 'central-african-republic', name: 'Cộng hòa Trung Phi' },
      { id: 'chad', name: 'Chad' },
      { id: 'comoros', name: 'Comoros' },
      { id: 'congo', name: 'Cộng hòa Congo' },
      { id: 'dr-congo', name: 'Cộng hòa Dân chủ Congo' },
      { id: 'djibouti', name: 'Djibouti' },
      { id: 'egypt', name: 'Ai Cập' },
      { id: 'equatorial-guinea', name: 'Guinea Xích đạo' },
      { id: 'eritrea', name: 'Eritrea' },
      { id: 'eswatini', name: 'Eswatini' },
      { id: 'ethiopia', name: 'Ethiopia' },
      { id: 'gabon', name: 'Gabon' },
      { id: 'gambia', name: 'Gambia' },
      { id: 'ghana', name: 'Ghana' },
      { id: 'guinea', name: 'Guinea' },
      { id: 'guinea-bissau', name: 'Guinea-Bissau' },
      { id: 'ivory-coast', name: 'Bờ Biển Ngà' },
      { id: 'kenya', name: 'Kenya' },
      { id: 'lesotho', name: 'Lesotho' },
      { id: 'liberia', name: 'Liberia' },
      { id: 'libya', name: 'Libya' },
      { id: 'madagascar', name: 'Madagascar' },
      { id: 'malawi', name: 'Malawi' },
      { id: 'mali', name: 'Mali' },
      { id: 'mauritania', name: 'Mauritania' },
      { id: 'mauritius', name: 'Mauritius' },
      { id: 'morocco', name: 'Maroc' },
      { id: 'mozambique', name: 'Mozambique' },
      { id: 'namibia', name: 'Namibia' },
      { id: 'niger', name: 'Niger' },
      { id: 'nigeria', name: 'Nigeria' },
      { id: 'rwanda', name: 'Rwanda' },
      { id: 'sao-tome-and-principe', name: 'São Tomé và Príncipe' },
      { id: 'senegal', name: 'Senegal' },
      { id: 'seychelles', name: 'Seychelles' },
      { id: 'sierra-leone', name: 'Sierra Leone' },
      { id: 'somalia', name: 'Somalia' },
      { id: 'south-africa', name: 'Nam Phi' },
      { id: 'south-sudan', name: 'Nam Sudan' },
      { id: 'sudan', name: 'Sudan' },
      { id: 'tanzania', name: 'Tanzania' },
      { id: 'togo', name: 'Togo' },
      { id: 'tunisia', name: 'Tunisia' },
      { id: 'uganda', name: 'Uganda' },
      { id: 'zambia', name: 'Zambia' },
      { id: 'zimbabwe', name: 'Zimbabwe' },
    ],

    oceania: [
      { id: 'australia', name: 'Úc' },
      { id: 'new-zealand', name: 'New Zealand' },
      { id: 'fiji', name: 'Fiji' },
      { id: 'kiribati', name: 'Kiribati' },
      { id: 'marshall-islands', name: 'Quần đảo Marshall' },
      { id: 'micronesia', name: 'Micronesia' },
      { id: 'nauru', name: 'Nauru' },
      { id: 'palau', name: 'Palau' },
      { id: 'papua-new-guinea', name: 'Papua New Guinea' },
      { id: 'samoa', name: 'Samoa' },
      { id: 'solomon-islands', name: 'Quần đảo Solomon' },
      { id: 'tonga', name: 'Tonga' },
      { id: 'tuvalu', name: 'Tuvalu' },
      { id: 'vanuatu', name: 'Vanuatu' },
    ],
  };

  // Mock flight information for each destination
  const flightInfos: FlightInfo[] = [
    {
      price: '2.300.000đ',
      departureDate: '15/06/2024',
      returnDate: '20/06/2024',
    },
    {
      price: '2.850.000đ',
      departureDate: '18/06/2024',
      returnDate: '25/06/2024',
    },
    {
      price: '3.100.000đ',
      departureDate: '22/06/2024',
      returnDate: '29/06/2024',
    },
    {
      price: '2.650.000đ',
      departureDate: '25/06/2024',
      returnDate: '01/07/2024',
    },
  ];

  // Mock destination cities
  const destinationCities: { [key: string]: string } = {
    Afghanistan: 'Kabul',
    Armenia: 'Yerevan',
    Azerbaijan: 'Baku',
    Bahrain: 'Manama',
    Bangladesh: 'Dhaka',
    Bhutan: 'Thimphu',
    Brunei: 'Bandar Seri Begawan',
    Campuchia: 'Phnom Penh',
    'Trung Quốc': 'Bắc Kinh',
    Síp: 'Nicosia',
    Georgia: 'Tbilisi',
    'Ấn Độ': 'New Delhi',
    Indonesia: 'Jakarta',
    Iran: 'Tehran',
    Iraq: 'Baghdad',
    Israel: 'Jerusalem',
    'Nhật Bản': 'Tokyo',
    Jordan: 'Amman',
    Kazakhstan: 'Nur-Sultan',
    Kuwait: 'Kuwait City',
    Kyrgyzstan: 'Bishkek',
    Lào: 'Vientiane',
    Liban: 'Beirut',
    Malaysia: 'Kuala Lumpur',
    Maldives: 'Malé',
    'Mông Cổ': 'Ulaanbaatar',
    Myanmar: 'Naypyidaw',
    Nepal: 'Kathmandu',
    'Triều Tiên': 'Bình Nhưỡng',
    Oman: 'Muscat',
    Pakistan: 'Islamabad',
    Palestine: 'Ramallah',
    Philippines: 'Manila',
    Qatar: 'Doha',
    'Ả Rập Xê Út': 'Riyadh',
    Singapore: 'Singapore',
    'Hàn Quốc': 'Seoul',
    'Sri Lanka': 'Colombo',
    Syria: 'Damascus',
    'Đài Loan': 'Đài Bắc',
    Tajikistan: 'Dushanbe',
    'Thái Lan': 'Bangkok',
    'Đông Timor': 'Dili',
    Turkmenistan: 'Ashgabat',
    'Các Tiểu Vương quốc Ả Rập Thống nhất': 'Abu Dhabi',
    Uzbekistan: 'Tashkent',
    'Việt Nam': 'Hà Nội',
    Yemen: "Sana'a",
  };

  // Fixed destination images for all countries
  const destinationImages: ImageItem[] = [
    { id: 'dest1', image: '/images/thumbnails/han-quoc-1.png' },
    { id: 'dest2', image: '/images/thumbnails/han-quoc-2.png' },
    { id: 'dest3', image: '/images/thumbnails/han-quoc-3.png' },
    { id: 'dest4', image: '/images/thumbnails/han-quoc-4.png' },
  ];

  // Set active country when changing continent
  const handleContinentChange = (continentId: string) => {
    setActiveContinent(continentId);
    // Set active country to the first country in this continent
    if (
      countriesByContinent[continentId] &&
      countriesByContinent[continentId].length > 0
    ) {
      setActiveCountry(countriesByContinent[continentId][0].id);
    }
  };

  // Function to format current date as DDMMYYYY
  const getCurrentDateFormatted = () => {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = String(now.getFullYear());
    return `${day}${month}${year}`;
  };

  // Function to handle "Xem thêm chuyến bay" button click
  const handleViewMoreFlights = () => {
    const currentDate = getCurrentDateFormatted();
    // HAN = Noi Bai (Hanoi), ICN = Incheon (Seoul)
    const dtcr = `HANICN${currentDate}-ICNHAN${currentDate}`;
    const dtcp = '100';

    router.push(`/danh-sach-chuyen-bay?dtcr=${dtcr}&dtcp=${dtcp}`);
  };

  // Get countries for the current active continent
  const countries = countriesByContinent[activeContinent] || [];

  // Find the active country name for display
  const activeCountryName =
    countries.find((country) => country.id === activeCountry)?.name || '';
  return (
    <div className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto mb-[50px] sm:mb-[95px]">
      {/* Section Title */}
      <div className="flex flex-col sm:flex-row sm:items-center mb-[20px]">
        <h2 className="text-[20px] sm:text-[24px] font-bold mr-3 mb-2 sm:mb-0">
          VÉ MÁY BAY QUỐC TẾ
        </h2>
        <span
          style={{
            fontFamily: 'Roboto',
            fontWeight: 400,
            fontSize: '14px',
            lineHeight: '100%',
            letterSpacing: '0%',
            color: '#696969',
          }}
          className="text-sm sm:text-base"
        >
          Khám phá các điểm đến hấp dẫn trên toàn thế giới
        </span>
      </div>
      {/* Continent Filter Buttons */}
      <div className="flex flex-wrap gap-[15px] mb-[25px] relative">
        {continents.map((continent) => (
          <button
            key={continent.id}
            onClick={() => handleContinentChange(continent.id)}
            className={`
              h-[28px] sm:h-[33px] rounded-[15px] text-[12px] sm:text-[14px] font-medium px-3 sm:px-4
              transition-colors duration-300 flex items-center justify-center cursor-pointer
              ${
                activeContinent === continent.id
                  ? 'bg-[#1D4DE1] text-white relative'
                  : 'bg-[#F5F5F5] text-[#1D4DE1]'
              }
            `}
          >
            {continent.name}{' '}
            {activeContinent === continent.id && (
              <div className="absolute bottom-[-33px] left-1/2 transform -translate-x-1/2 hidden md:block">
                <Image
                  src="/images/common/arrow-up.svg"
                  alt="Selected continent"
                  width={37}
                  height={37}
                  style={{ width: 'auto', height: 'auto' }}
                />
              </div>
            )}
          </button>
        ))}
      </div>{' '}
      {/* Country Filter Container */}
      <div
        className="w-full mb-[30px] rounded-[5px] bg-[#F5F5F5] p-[15px] sm:p-[20px] relative"
        style={{
          height:
            screenSize === 'mobile'
              ? '120px'
              : screenSize === 'tablet'
                ? '180px'
                : '220px',
          maxHeight:
            screenSize === 'mobile'
              ? '150px'
              : screenSize === 'tablet'
                ? '220px'
                : '260px',
          borderRadius: '5px',
          overflowY: 'auto',
        }}
      >
        {/* Country Filter Buttons */}
        <div className="flex flex-wrap gap-[5px] sm:gap-[8px]">
          {countries.map((country) => (
            <button
              key={country.id}
              onClick={() => setActiveCountry(country.id)}
              className={`
            h-[28px] sm:h-[33px] rounded-[15px] text-[12px] sm:text-[14px] font-medium px-3 sm:px-4
            transition-colors duration-300 flex items-center justify-center cursor-pointer
            ${
              activeCountry === country.id
                ? 'bg-[#F94C86] text-white'
                : 'bg-white text-[#505050]'
            }
          `}
            >
              {country.name}
            </button>
          ))}
        </div>
      </div>{' '}
      {/* Destination Grid */}
      <div
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-[20px]"
        style={{ width: '100%' }}
      >
        {destinationImages.slice(0, itemsToDisplay).map((image, index) => (
          <div
            key={image.id}
            className="relative group"
            style={{ width: '100%', minWidth: '0', maxWidth: '100%' }}
          >
            {/* Destination Image */}
            <div
              className="w-full h-[320px] sm:h-[350px] md:h-[400px] relative rounded-lg overflow-hidden"
              style={{ maxWidth: '100%', minWidth: '0' }}
            >
              <Image
                src={image.image}
                alt={activeCountryName}
                width={300}
                height={400}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                style={{ width: '100%', height: '100%' }}
              />
              {/* Country Tag */}{' '}
              <div
                className="absolute top-[10px] left-[10px] sm:top-[15px] sm:left-[15px] bg-white rounded-[5px] py-[3px] sm:py-[5px] px-[8px] sm:px-[10px] flex items-center justify-center text-xs sm:text-base"
                style={{
                  minWidth: 'min-content',
                  height: 'auto',
                  fontWeight: 500,
                  lineHeight: '140%',
                  letterSpacing: '0%',
                  color: 'black',
                }}
              >
                {activeCountryName}
              </div>
              {/* Flight Info Overlay (always visible on mobile/tablet, visible on hover for desktop) */}
              <div
                className={`absolute inset-0 ${screenSize === 'desktop' ? 'lg:opacity-0 lg:group-hover:opacity-100' : 'opacity-100'} transition-opacity duration-300 flex flex-col justify-end p-2 xs:p-3 sm:p-4 md:p-5`}
                style={{ width: '100%', height: '100%' }}
              >
                <div
                  className="rounded-lg p-2 xs:p-3 sm:p-4 bg-[linear-gradient(180deg,rgba(255,255,255,0.95)_0%,rgba(255,255,255,0.095)_100%)] backdrop-blur-xs will-change-backdrop w-full overflow-hidden"
                  style={{ maxWidth: '100%', minWidth: '0' }}
                >
                  <div
                    className="text-black mb-1 text-[8px] xs:text-[9px] sm:text-xs md:text-sm leading-tight"
                    style={{
                      fontFamily: 'Roboto',
                      fontWeight: 500,
                    }}
                  >
                    Chuyến bay từ Hà Nội
                  </div>
                  <div className="flex items-center mb-1 xs:mb-2 min-w-0 w-full">
                    <div className="w-3 h-3 xs:w-4 xs:h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 mr-1 flex-shrink-0">
                      <Image
                        src="/images/common/plane-hoz.svg"
                        alt="Plane"
                        width={24}
                        height={24}
                        className="text-black w-full h-full"
                        style={{ width: '100%', height: '100%' }}
                      />
                    </div>
                    <div
                      className="text-black truncate text-[8px] xs:text-[9px] sm:text-xs md:text-sm lg:text-base min-w-0 flex-1"
                      style={{
                        fontFamily: 'Roboto',
                        fontWeight: 700,
                        lineHeight: '1.1',
                      }}
                    >
                      {destinationCities[activeCountryName] || 'Thành phố'},{' '}
                      {activeCountryName}
                    </div>
                  </div>
                  <div className="text-gray-700 text-[8px] xs:text-[9px] sm:text-[11px] md:text-xs mb-1 xs:mb-2 leading-tight">
                    Chỉ từ:
                  </div>
                  <div className="text-black font-bold text-[10px] xs:text-[12px] sm:text-sm md:text-base lg:text-lg mb-2 xs:mb-3 leading-tight">
                    {flightInfos[index].price}
                  </div>
                  <div className="flex justify-center w-full px-1 xs:px-2">
                    <button
                      className="cursor-pointer bg-white text-black hover:bg-gray-100 transition-colors border border-gray-200 shadow-sm text-[8px] xs:text-[9px] sm:text-[11px] md:text-xs lg:text-sm px-2 xs:px-3 sm:px-4 py-1.5 xs:py-2 rounded-lg xs:rounded-xl w-full"
                      style={{
                        minHeight: '20px',
                        fontFamily: 'Roboto',
                        fontWeight: 500,
                      }}
                    >
                      Đặt vé ngay
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>{' '}
      {/* View More Button */}
      <div className="flex justify-center mt-[20px] sm:mt-[30px]">
        <button
          onClick={handleViewMoreFlights}
          className="text-[#1D4DE1] font-medium hover:underline text-sm sm:text-base"
        >
          Xem thêm chuyến bay
        </button>
      </div>
    </div>
  );
};

export default DestinationSection;
