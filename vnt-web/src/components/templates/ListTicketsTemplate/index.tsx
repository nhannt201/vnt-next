import React from 'react';

interface ListTicketsTemplateProps {
  path: string;
}

const ListTicketsTemplate: React.FC<ListTicketsTemplateProps> = ({ path }) => {
  // Mock data for tickets
  const mockTickets = [
    {
      id: 1,
      airline: 'Vietnam Airlines',
      from: 'Hồ Chí Minh',
      to: 'Hà Nội',
      departureTime: '06:00',
      arrivalTime: '08:30',
      price: '2,500,000',
      duration: '2h 30m'
    },
    {
      id: 2,
      airline: 'VietJet Air',
      from: 'Hồ Chí Minh',
      to: 'Hà Nội',
      departureTime: '09:15',
      arrivalTime: '11:45',
      price: '1,850,000',
      duration: '2h 30m'
    },
    {
      id: 3,
      airline: 'Bamboo Airways',
      from: 'Hồ Chí Minh',
      to: 'Hà Nội',
      departureTime: '14:30',
      arrivalTime: '17:00',
      price: '2,200,000',
      duration: '2h 30m'
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Danh sách vé máy bay
        </h1>
        <p className="text-gray-600">
          Đường dẫn: {path}
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Vé máy bay từ Hồ Chí Minh đi Hà Nội
          </h2>
          <div className="text-sm text-gray-600 mb-4">
            Tìm thấy {mockTickets.length} chuyến bay
          </div>
        </div>

        <div className="space-y-4">
          {mockTickets.map((ticket) => (
            <div
              key={ticket.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="font-semibold text-gray-800">
                      {ticket.airline}
                    </div>
                    <div className="text-sm text-gray-500">
                      {ticket.duration}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-8">
                    <div className="text-center">
                      <div className="text-lg font-bold text-gray-800">
                        {ticket.departureTime}
                      </div>
                      <div className="text-sm text-gray-600">
                        {ticket.from}
                      </div>
                    </div>
                    
                    <div className="flex-1 flex items-center justify-center">
                      <div className="w-full h-px bg-gray-300 relative">
                        <div className="absolute right-0 top-0 w-2 h-2 bg-gray-400 rounded-full transform translate-x-1 -translate-y-1"></div>
                      </div>
                    </div>
                    
                    <div className="text-center">
                      <div className="text-lg font-bold text-gray-800">
                        {ticket.arrivalTime}
                      </div>
                      <div className="text-sm text-gray-600">
                        {ticket.to}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="ml-8 text-right">
                  <div className="text-xl font-bold text-orange-600 mb-2">
                    {ticket.price} VND
                  </div>
                  <button className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                    Chọn chuyến bay
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center">
          <p className="text-gray-600 mb-4">
            Đây là trang mock cho đường dẫn: <span className="font-semibold">{path}</span>
          </p>
          <div className="text-sm text-gray-500">
            Template: ListTicketsTemplate
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListTicketsTemplate;
