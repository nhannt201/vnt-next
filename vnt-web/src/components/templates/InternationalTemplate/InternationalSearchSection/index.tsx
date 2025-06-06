'use client';
import { useState } from 'react';
import { ExploreCardProps } from '@/components/organisms/ExploreCard';

// Import custom components
import FilterTabs from './FilterTabs';
import SearchInput from './SearchInput';
import SortDropdown from './SortDropdown';
import DateRangePicker from '@/components/form/DateRangePicker';
import ContinentTabs from './ContinentTabs';
import CountryFilter from './CountryFilter';
import ResultsCounter from './ResultsCounter';
import ExploreResults from './ExploreResults';
import MobileFilterSelects from './MobileFilterSelects';

// Define types
interface CountryFilterProps {
  label: string;
  value: string;
  selected: boolean;
}

interface ContinentFilterProps {
  id: string;
  name: string;
  countries: CountryFilterProps[];
}

const InternationalSearchSection = () => {
  // State for filters
  const [selectedContinent, setSelectedContinent] = useState<string>('chau-a');
  const [selectedCountries, setSelectedCountries] = useState<string[]>([
    'viet-nam',
  ]);
  const [searchValue, setSearchValue] = useState('');
  const [sortOption, setSortOption] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);
  const [activeTab, setActiveTab] = useState<string>('all');

  // State for date range picker
  const [dateRange, setDateRange] = useState<{
    startDate: Date | null;
    endDate: Date | null;
  }>({
    startDate: null,
    endDate: null,
  });

  // Handle date range changes
  const handleDateRangeChange = (newDateRange: {
    startDate: Date | null;
    endDate: Date | null;
  }) => {
    setDateRange(newDateRange);
    // Additional logic can be added here for date filtering
  }; // Handler for continent selection
  const handleContinentSelect = (continentId: string) => {
    if (continentId !== selectedContinent) {
      setSelectedContinent(continentId);
      // Reset selected countries when continent changes
      setSelectedCountries([]);
    }
  };

  // Handler for country selection
  const handleCountrySelect = (countryValue: string) => {
    setSelectedCountries((prev) => {
      if (prev.includes(countryValue)) {
        return prev.filter((c) => c !== countryValue);
      } else {
        return [...prev, countryValue];
      }
    });
  }; // Handler for filter tab changes
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'all') {
      setSelectedContinent('');
      setSelectedCountries([]);
      setShowFilters(false);
    } else {
      setSelectedContinent('chau-a');
      setSelectedCountries(['viet-nam']);
      setShowFilters(true);
    }
  };
  // Handle continent selection from mobile dropdown
  const handleMobileContinentSelect = (continentId: string) => {
    if (continentId !== selectedContinent) {
      setSelectedContinent(continentId);
      // Reset selected countries when continent changes
      setSelectedCountries([]);
      // Always show filters on mobile when changing continent
      setShowFilters(true);
    }
  };

  // Mock data for continents and countries
  const continentFilters: ContinentFilterProps[] = [
    {
      id: 'all',
      name: 'Tất cả',
      countries: [],
    },
    {
      id: 'chau-my',
      name: 'Châu Mỹ',
      countries: [
        { label: 'Mỹ', value: 'my', selected: false },
        { label: 'Canada', value: 'canada', selected: false },
      ],
    },
    {
      id: 'chau-au',
      name: 'Châu Âu',
      countries: [
        { label: 'Pháp', value: 'phap', selected: false },
        { label: 'Đức', value: 'duc', selected: false },
        { label: 'Ý', value: 'y', selected: false },
      ],
    },
    {
      id: 'chau-a',
      name: 'Châu Á',
      countries: [
        { label: 'Nhật Bản', value: 'nhat-ban', selected: false },
        { label: 'Hàn Quốc', value: 'han-quoc', selected: true },
        { label: 'Trung Quốc', value: 'trung-quoc', selected: false },
        { label: 'Thái Lan', value: 'thai-lan', selected: true },
        { label: 'Việt Nam', value: 'viet-nam', selected: false },
        { label: 'Myanmar', value: 'myanmar', selected: false },
        { label: 'Philippines', value: 'philippines', selected: false },
        { label: 'Campuchia', value: 'campuchia', selected: false },
        { label: 'Đài Loan', value: 'dai-loan', selected: false },
        { label: 'Uzbekistan', value: 'uzbekistan', selected: false },
        { label: 'Irang', value: 'irang', selected: false },
        { label: 'Yemen', value: 'yemen', selected: false },
        { label: 'Nepal', value: 'nepal', selected: false },
        { label: 'Lào', value: 'lao', selected: false },
        { label: 'Indonesia', value: 'indonesia', selected: false },
        { label: 'Singapore', value: 'singapore', selected: false },
        { label: 'Brunei', value: 'brunei', selected: false },
        { label: 'Tajikistan', value: 'tajikistan', selected: false },
        { label: 'Bangladesh', value: 'bangladesh', selected: false },
        { label: 'Mông Cổ', value: 'mong-co', selected: false },
        {
          label: 'CHDCND Triều Tiên',
          value: 'chdcnd-trieu-tien',
          selected: false,
        },
        { label: 'HongKong', value: 'hongkong', selected: false },
        { label: 'Macao', value: 'macao', selected: false },
        { label: 'Ấn Độ', value: 'an-do', selected: false },
        { label: 'Qatar', value: 'qatar', selected: false },
        { label: 'Ả Rập Saudi', value: 'a-rap-saudi', selected: false },
        { label: 'Thổ Nhĩ Kỳ', value: 'tho-nhi-ky', selected: false },
        { label: 'Liban', value: 'liban', selected: false },
        { label: 'Oman', value: 'oman', selected: false },
        { label: 'Turkmenistan', value: 'turkmenistan', selected: false },
        { label: 'Bắc Ship', value: 'bac-ship', selected: false },
      ],
    },
    {
      id: 'chau-phi',
      name: 'Châu Phi',
      countries: [
        { label: 'Ai Cập', value: 'ai-cap', selected: false },
        { label: 'Nam Phi', value: 'nam-phi', selected: false },
      ],
    },
    {
      id: 'chau-dai-duong',
      name: 'Châu Đại Dương',
      countries: [
        { label: 'Úc', value: 'uc', selected: false },
        { label: 'New Zealand', value: 'new-zealand', selected: false },
      ],
    },
  ];

  // Mock data for the cards
  const exploreCards: ExploreCardProps[] = [
    {
      id: '1',
      image: '/images/thumbnails/di-quoc-te-1.png',
      title: 'Vé máy bay Hà Nội Seoul: Lịch trình bay, giá vé mới nhất 2024',
      description:
        'Gọi ngay 1900 3173. Vé máy bay Hà Nội Seoul: lịch trình, giá vé CHI TIẾT từ A-Z. Booking ko phí ẩn.',
      link: '#',
    },
    {
      id: '2',
      image: '/images/thumbnails/di-quoc-te-1.png',
      title: 'Vé máy bay TP Hồ Chí Minh đi Tokyo: Lịch trình bay mới nhất 2024',
      description:
        'Gọi ngay 1900 3173. Vé máy bay TP HCM Tokyo: lịch trình, giá vé CHI TIẾT từ A-Z. Booking ko phí ẩn.',
      link: '#',
    },
    {
      id: '3',
      image: '/images/thumbnails/di-quoc-te-1.png',
      title: 'Vé máy bay Đà Nẵng Bangkok: Lịch trình bay, giá vé mới nhất 2024',
      description:
        'Gọi ngay 1900 3173. Vé máy bay Đà Nẵng Bangkok: lịch trình, giá vé CHI TIẾT từ A-Z. Booking ko phí ẩn.',
      link: '#',
    },
    {
      id: '4',
      image: '/images/thumbnails/di-quoc-te-1.png',
      title: 'Vé máy bay Sài Gòn Incheon: Lịch trình bay, giá vé mới nhất 2024',
      description:
        'Gọi ngay 1900 3173. Vé máy bay Sài Gòn Incheon: lịch trình, giá vé CHI TIẾT từ A-Z. Booking ko phí ẩn.',
      link: '#',
    },
    {
      id: '5',
      image: '/images/thumbnails/di-quoc-te-1.png',
      title: 'Ưu đãi đặc biệt: Khám phá Indonesia với giảm giá 25% lần đầu',
      description:
        'Gọi ngay 1900 3173. Vé máy bay đi Indonesia: lịch trình, giá vé CHI TIẾT từ A-Z. Booking ko phí ẩn.',
      link: '#',
    },
    {
      id: '6',
      image: '/images/thumbnails/di-quoc-te-1.png',
      title: 'Mùa hè rực rỡ với vé máy bay khứ hồi giá siêu rẻ chỉ từ 15%',
      description:
        'Gọi ngay 1900 3173. Ưu đãi vé máy bay quốc tế: lịch trình, giá vé CHI TIẾT từ A-Z. Booking ko phí ẩn.',
      link: '#',
    },
    {
      id: '7',
      image: '/images/thumbnails/di-quoc-te-1.png',
      title:
        'Vé máy bay Hà Nội Singapore: Lịch trình bay, giá vé mới nhất 2024',
      description:
        'Gọi ngay 1900 3173. Vé máy bay Hà Nội Singapore: lịch trình, giá vé CHI TIẾT từ A-Z. Booking ko phí ẩn.',
      link: '#',
    },
    {
      id: '8',
      image: '/images/thumbnails/di-quoc-te-1.png',
      title: 'Ưu đãi đặc biệt: Vé máy bay Hà Nội - Tokyo giảm giá đến 30%',
      description:
        'Gọi ngay 1900 3173. Vé máy bay Hà Nội Tokyo: lịch trình, giá vé CHI TIẾT từ A-Z. Booking ko phí ẩn.',
      link: '#',
    },
  ];

  // Show only 8 items initially
  const displayedCards = exploreCards.slice(0, 8);
  return (
    <section className="w-full py-8 sm:py-10 md:py-12 bg-[#F5F5F5]">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 md:px-8 lg:px-8">
        <h2 className="text-xl text-[16px] sm:text-[20px] md:text-[23px] font-bold mb-4 sm:mb-5 md:mb-6">
          Khám phá vé máy bay quốc tế
        </h2>
        {/* Filter and Search Bar */}
        <div className="rounded-lg mb-6 w-full">
          {' '}
          {/* Mobile Filter UI - Only visible on small screens */}{' '}
          <div className="block md:hidden mb-4">
            <MobileFilterSelects
              continents={continentFilters.filter((c) => c.id !== 'all')}
              selectedContinent={selectedContinent}
              onContinentChange={handleMobileContinentSelect}
              countries={
                continentFilters.find((c) => c.id === selectedContinent)
                  ?.countries || []
              }
              selectedCountries={selectedCountries}
              onCountryChange={handleCountrySelect}
            />
          </div>
          {/* Desktop Filter UI - Hidden on small screens */}
          <div className="hidden md:block">
            {/* Top Filter Row */}{' '}
            <div className="flex flex-col md:flex-row gap-4 mb-4 w-full">
              {/* Filter tabs with vertical separator */}{' '}
              <div className="md:shrink-0">
                <FilterTabs
                  activeTab={activeTab}
                  onTabChange={handleTabChange}
                />
              </div>
              <div className="w-full flex flex-col md:flex-row items-center gap-4">
                {/* Search Input */}
                <div className="w-full md:flex-1 md:min-w-0">
                  <SearchInput value={searchValue} onChange={setSearchValue} />
                </div>
                {/* Sort Dropdown */}
                <SortDropdown
                  selectedOption={sortOption}
                  onOptionChange={setSortOption}
                />
                {/* Date Range Picker */}
                <div className="w-full md:w-[280px] shrink-0">
                  <DateRangePicker
                    onChange={handleDateRangeChange}
                    initialValue={dateRange}
                    placeholder="T4, 10 tháng 4 - T5, 11 tháng 4"
                    className="w-full h-[45px] bg-white rounded-[5px] font-medium text-[14px]"
                  />
                </div>
              </div>
            </div>
          </div>
          {/* Results Counter - Hidden on mobile */}
          <div className="hidden md:flex justify-end">
            <ResultsCounter
              total={1202}
              showing={{ start: 1, end: 18 }}
              dateRange={dateRange}
            />
          </div>{' '}
          {/* Continent and Country Filters - only shown on desktop when filters are active */}
          {showFilters && (
            <div className="hidden md:block">
              <p className="text-sm text-black mb-2 font-medium text-base">
                Tìm kiếm theo
              </p>
              <div className="bg-white rounded-[5px] p-5">
                <div className="flex h-auto items-start">
                  {/* Continent Tabs with dots SVG */}
                  <ContinentTabs
                    continents={continentFilters.filter((c) => c.id !== 'all')}
                    selectedContinent={selectedContinent}
                    onContinentSelect={handleContinentSelect}
                  />
                  {/* Country Filters - Right column */}
                  <CountryFilter
                    countries={
                      continentFilters.find((c) => c.id === selectedContinent)
                        ?.countries || []
                    }
                    selectedCountries={selectedCountries}
                    onCountrySelect={handleCountrySelect}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Explore Results */}
        <ExploreResults cards={displayedCards} />
      </div>
    </section>
  );
};

export default InternationalSearchSection;
