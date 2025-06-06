import { HotFlightCardProps } from './HotFlightCard';

// Define types for our banners
export interface BannerContent {
  leftImage: string;
  rightBackground: string;
  title: string;
  destination: string;
  flights: HotFlightCardProps[];
}

// Banner content data
export const bannerContents: BannerContent[] = [
  {
    leftImage: '/images/banner/japan-hot.png',
    rightBackground: '/images/common/bg-hot.png',
    title: 'Tất cả hãng bay đi SENDAI giá rẻ',
    destination: 'SENDAI',
    flights: [
      {
        airline: 'ana',
        airlineName: 'All Nippon Airways',
        fromLocation: 'TP Hồ Chí Minh',
        toLocation: 'Sendai',
        date: 'T3, 9 Thg4',
        seatClass: 'Phổ thông',
        price: '1.950.000đ',
      },
      {
        airline: 'ana',
        airlineName: 'All Nippon Airways',
        fromLocation: 'TP Hồ Chí Minh',
        toLocation: 'Sendai',
        date: 'T3, 9 Thg4',
        seatClass: 'Phổ thông',
        price: '2.150.000đ',
      },
      {
        airline: 'ana',
        airlineName: 'All Nippon Airways',
        fromLocation: 'TP Hồ Chí Minh',
        toLocation: 'Sendai',
        date: 'T4, 10 Thg4',
        seatClass: 'Phổ thông',
        price: '1.850.000đ',
      },
      {
        airline: 'ana',
        airlineName: 'All Nippon Airways',
        fromLocation: 'TP Hồ Chí Minh',
        toLocation: 'Sendai',
        date: 'T5, 11 Thg4',
        seatClass: 'Phổ thông',
        price: '2.050.000đ',
      },
    ],
  },
  {
    leftImage: '/images/banner/korean-hot.png',
    rightBackground: '/images/common/bg-hot-2.png',
    title: 'Tất cả hãng bay đi SEOUL giá rẻ',
    destination: 'SEOUL',
    flights: [
      {
        airline: 'vietnam-airline',
        airlineName: 'Vietnam Airlines',
        fromLocation: 'TP Hồ Chí Minh',
        toLocation: 'Seoul',
        date: 'T2, 8 Thg4',
        seatClass: 'Phổ thông',
        price: '2.350.000đ',
      },
      {
        airline: 'vietjet',
        airlineName: 'Vietjet Air',
        fromLocation: 'Hà Nội',
        toLocation: 'Seoul',
        date: 'T3, 9 Thg4',
        seatClass: 'Phổ thông',
        price: '1.870.000đ',
      },
      {
        airline: 'vietnam-airline',
        airlineName: 'Vietnam Airlines',
        fromLocation: 'Đà Nẵng',
        toLocation: 'Seoul',
        date: 'T4, 10 Thg4',
        seatClass: 'Phổ thông',
        price: '2.255.000đ',
      },
      {
        airline: 'bamboo',
        airlineName: 'Bamboo Airways',
        fromLocation: 'TP Hồ Chí Minh',
        toLocation: 'Seoul',
        date: 'T5, 11 Thg4',
        seatClass: 'Phổ thông',
        price: '2.150.000đ',
      },
    ],
  },
  {
    leftImage: '/images/banner/taiwan-hot.png',
    rightBackground: '/images/common/bg-hot-3.png',
    title: 'Tất cả hãng bay đi TAIPEI giá rẻ',
    destination: 'TAIPEI',
    flights: [
      {
        airline: 'vietnam-airline',
        airlineName: 'Vietnam Airlines',
        fromLocation: 'TP Hồ Chí Minh',
        toLocation: 'Taipei',
        date: 'T2, 8 Thg4',
        seatClass: 'Phổ thông',
        price: '1.750.000đ',
      },
      {
        airline: 'vietjet',
        airlineName: 'Vietjet Air',
        fromLocation: 'Hà Nội',
        toLocation: 'Taipei',
        date: 'T3, 9 Thg4',
        seatClass: 'Phổ thông',
        price: '1.670.000đ',
      },
      {
        airline: 'bamboo',
        airlineName: 'Bamboo Airways',
        fromLocation: 'Đà Nẵng',
        toLocation: 'Taipei',
        date: 'T4, 10 Thg4',
        seatClass: 'Phổ thông',
        price: '2.055.000đ',
      },
      {
        airline: 'vietnam-airline',
        airlineName: 'Vietnam Airlines',
        fromLocation: 'TP Hồ Chí Minh',
        toLocation: 'Taipei',
        date: 'T5, 11 Thg4',
        seatClass: 'Phổ thông',
        price: '1.950.000đ',
      },
    ],
  },
];
