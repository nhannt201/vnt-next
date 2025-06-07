interface BookingMethod {
  title: string;
  description: string;
  color: string;
}

interface BookingMethodsProps {
  className?: string;
}

function BookingMethods({ className = '' }: BookingMethodsProps) {
  const bookingMethods: BookingMethod[] = [
    {
      title: 'Đặt vé online',
      description: 'Tìm kiếm vé nhanh nhất với giá rẻ và tiện lợi nhất',
      color: '#FFC745',
    },
    {
      title: 'Đến văn phòng',
      description: 'Số 69 Võ Thị Sáu, Phường 6, Quận 3, TP Hồ Chí Minh',
      color: '#1E90FF',
    },
    {
      title: 'Gọi trực tiếp',
      description: 'Gọi ngay số 1900 3173 - Tư vấn miễn phí',
      color: '#FF6B35',
    },
    {
      title: 'Chat đặt vé',
      description: 'Trò chuyện trực tiếp qua bộ chat ở góc phải màn hình',
      color: '#8B4513',
    },
  ];
  return (
    <div className={className}>
      {' '}
      {/* Title */}
      <h3
        className="text-black text-left mb-4 sm:mb-5 text-base sm:text-lg"
        style={{
          fontWeight: 600,
        }}
      >
        Hình thức đặt vé
      </h3>{' '}
      {/* Booking Method Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-4 lg:space-y-[5px] lg:gap-0">
        {bookingMethods.map((method, index) => (
          <div
            key={index}
            className="flex bg-white w-full max-w-full lg:max-w-[395px]"
            style={{
              height: '88px',
              borderTopLeftRadius: '5px',
              borderBottomLeftRadius: '5px',
            }}
          >
            {/* Color indicator */}
            <div
              style={{
                width: '10px',
                height: '88px',
                backgroundColor: method.color,
                borderRadius: '25px',
              }}
            />{' '}
            {/* Content */}
            <div className="flex flex-col justify-center px-3 sm:px-4 flex-1">
              <h4
                className="text-black text-left mb-1 text-sm sm:text-base"
                style={{
                  fontWeight: 500,
                }}
              >
                {method.title}
              </h4>
              <p
                className="text-black text-left text-xs sm:text-sm"
                style={{
                  fontWeight: 500,
                }}
              >
                {method.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BookingMethods;
