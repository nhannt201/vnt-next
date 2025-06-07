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
        className="text-black text-left mb-5"
        style={{
          fontWeight: 600,
          fontSize: '18px',
        }}
      >
        Hình thức đặt vé
      </h3>
      {/* Booking Method Cards */}
      <div className="space-y-[5px]">
        {bookingMethods.map((method, index) => (
          <div
            key={index}
            className="flex bg-white"
            style={{
              width: '395px',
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
            />

            {/* Content */}
            <div className="flex flex-col justify-center px-4 flex-1">
              <h4
                className="text-black text-left mb-1"
                style={{
                  fontWeight: 500,
                  fontSize: '16px',
                }}
              >
                {method.title}
              </h4>
              <p
                className="text-black text-left"
                style={{
                  fontWeight: 500,
                  fontSize: '14px',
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
