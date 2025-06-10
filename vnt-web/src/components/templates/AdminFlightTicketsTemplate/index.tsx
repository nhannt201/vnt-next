'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import { debounce } from 'lodash';
import FlightTicketsTable from './FlightTicketsTable';
import FlightTicketFormModal from './FlightTicketFormModal';
import FlightTicketDeleteModal from './FlightTicketDeleteModal';
import Input from '@/components/atoms/Input';
import Select from '@/components/atoms/Select';
import AdminPageHeader from '@/components/molecules/AdminPageHeader';
import {
  FlightTicket,
  FlightTicketTableData,
  CreateFlightTicketDto,
  UpdateFlightTicketDto,
} from '@/types/flightTicketTemplate';
import {
  FLIGHT_TYPE_OPTIONS,
  SEAT_CLASS_OPTIONS,
} from '@/constants/flightFilters';
import { Search } from 'lucide-react';

interface AdminFlightTicketsTemplateProps {
  initialFlightTickets: FlightTicket[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
  initialSearchTerm?: string;
  initialDepartureAirport?: string;
  initialArrivalAirport?: string;
  initialAirline?: string;
  initialFlightType?: string;
  initialSeatClass?: string;
  initialStatus?: string;
  initialContinent?: string;
  initialCountry?: string;
  airports: Array<{
    id: string;
    name: string;
    code: string;
    provinceName?: string;
    countryName?: string;
  }>;
  airlines: Array<{
    id: string;
    name: string;
    short_name: string;
  }>;
  countries: Array<{
    id: string;
    name: string;
    code: string;
    continent: string;
    airlines?: Array<{
      id: string;
      name: string;
      short_name: string;
    }>;
  }>;
  onCreateFlightTicket: (data: CreateFlightTicketDto) => Promise<FlightTicket>;
  onUpdateFlightTicket: (
    id: string,
    data: UpdateFlightTicketDto
  ) => Promise<FlightTicket>;
  onDeleteFlightTicket: (id: string) => Promise<void>;
  onPageChange: (
    page: number,
    search?: string,
    departureAirport?: string,
    arrivalAirport?: string,
    airline?: string,
    flightType?: string,
    seatClass?: string,
    status?: string,
    continent?: string,
    country?: string
  ) => Promise<void>;
}

const AdminFlightTicketsTemplate: React.FC<AdminFlightTicketsTemplateProps> = ({
  initialFlightTickets,
  totalCount,
  currentPage,
  totalPages,
  initialSearchTerm = '',
  initialDepartureAirport = '',
  initialArrivalAirport = '',
  initialAirline = '',
  initialFlightType = '',
  initialSeatClass = '',
  initialStatus = '',
  initialContinent = '',
  initialCountry = '',
  airports,
  airlines,
  countries,
  onCreateFlightTicket,
  onUpdateFlightTicket,
  onDeleteFlightTicket,
  onPageChange,
}) => {
  const router = useRouter();

  // State management
  const [searchTerm, setSearchTerm] = useState(initialSearchTerm);
  const [selectedDepartureAirport, setSelectedDepartureAirport] = useState(
    initialDepartureAirport
  );
  const [selectedArrivalAirport, setSelectedArrivalAirport] = useState(
    initialArrivalAirport
  );
  const [selectedAirline, setSelectedAirline] = useState(initialAirline);
  const [selectedFlightType, setSelectedFlightType] =
    useState(initialFlightType);
  const [selectedSeatClass, setSelectedSeatClass] = useState(initialSeatClass);
  const [selectedStatus, setSelectedStatus] = useState(initialStatus);
  const [selectedContinent, setSelectedContinent] = useState(
    initialContinent || ''
  );
  const [selectedCountry, setSelectedCountry] = useState(initialCountry);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedFlightTicket, setSelectedFlightTicket] =
    useState<FlightTicket | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  // Debounced filter change handler
  const debouncedFiltersChange = useMemo(
    () =>
      debounce(
        (
          searchValue: string,
          departureAirport: string,
          arrivalAirport: string,
          airline: string,
          flightType: string,
          seatClass: string,
          status: string,
          continent: string,
          country: string
        ) => {
          setIsSearching(true);
          const params = new URLSearchParams();
          params.set('page', '1');
          if (searchValue) params.set('search', searchValue);
          if (departureAirport)
            params.set('departureAirport', departureAirport);
          if (arrivalAirport) params.set('arrivalAirport', arrivalAirport);
          if (airline) params.set('airline', airline);
          if (flightType) params.set('flightType', flightType);
          if (seatClass) params.set('seatClass', seatClass);
          if (status) params.set('status', status);
          if (continent) params.set('continent', continent);
          if (country) params.set('country', country);

          router.push(`/admin/flight-tickets?${params.toString()}`);
        },
        500
      ),
    [router]
  );
  // Handle filter changes
  useEffect(() => {
    debouncedFiltersChange(
      searchTerm,
      selectedDepartureAirport,
      selectedArrivalAirport,
      selectedAirline,
      selectedFlightType,
      selectedSeatClass,
      selectedStatus,
      selectedContinent,
      selectedCountry
    );
  }, [
    searchTerm,
    selectedDepartureAirport,
    selectedArrivalAirport,
    selectedAirline,
    selectedFlightType,
    selectedSeatClass,
    selectedStatus,
    selectedContinent,
    selectedCountry,
    debouncedFiltersChange,
  ]);

  // Reset search state when filters are applied
  useEffect(() => {
    if (isSearching) {
      const timer = setTimeout(() => setIsSearching(false), 1000);
      return () => clearTimeout(timer);
    }
  }, [isSearching]);

  // Create airport options with province and country info
  const airportOptions = useMemo(() => {
    return [
      { value: '', label: 'Tất cả sân bay' },
      ...airports.map((airport) => ({
        value: airport.id,
        label: `${airport.name} (${airport.code}) - ${airport.provinceName}`,
      })),
    ];
  }, [airports]);

  // Create airline options
  const airlineOptions = useMemo(() => {
    return [
      { value: '', label: 'Tất cả hãng bay' },
      ...airlines.map((airline) => ({
        value: airline.id,
        label: `${airline.name} (${airline.short_name})`,
      })),
    ];
  }, [airlines]);

  // Create flight type options
  const flightTypeOptions = useMemo(() => {
    return [
      { value: '', label: 'Tất cả loại vé' },
      ...FLIGHT_TYPE_OPTIONS.map((option) => ({
        value: option.code,
        label: option.label,
      })),
    ];
  }, []);

  // Create seat class options
  const seatClassOptions = useMemo(() => {
    return [
      { value: '', label: 'Tất cả hạng ghế' },
      ...SEAT_CLASS_OPTIONS.filter((option) => option.code !== 'all').map(
        (option) => ({
          value: option.code,
          label: option.label,
        })
      ),
    ];
  }, []);
  // Status options
  const statusOptions = [
    { value: '', label: 'Tất cả trạng thái' },
    { value: 'true', label: 'Hoạt động' },
    { value: 'false', label: 'Không hoạt động' },
  ];

  // Continent options
  const continentOptions = useMemo(() => {
    return [
      { value: '', label: 'Tất cả châu lục' },
      { value: 'asia', label: 'Châu Á' },
      { value: 'europe', label: 'Châu Âu' },
      { value: 'north-america', label: 'Bắc Mỹ' },
      { value: 'south-america', label: 'Nam Mỹ' },
      { value: 'africa', label: 'Châu Phi' },
      { value: 'oceania', label: 'Châu Đại Dương' },
    ];
  }, []);

  // Country options (filtered by continent)
  const countryOptions = useMemo(() => {
    const filteredCountries = selectedContinent
      ? countries.filter((country) => country.continent === selectedContinent)
      : countries;

    return [
      { value: '', label: 'Tất cả quốc gia' },
      ...filteredCountries.map((country) => ({
        value: country.id,
        label: `${country.name} (${country.code})`,
      })),
    ];
  }, [countries, selectedContinent]);

  // Convert flight tickets to table data
  const tableData: FlightTicketTableData[] = useMemo(() => {
    return initialFlightTickets.map((ticket) => ({
      id: ticket.id,
      route: `${ticket.departureAirport.code} → ${ticket.arrivalAirport.code}`,
      departureAirportName: ticket.departureAirport.name,
      departureAirportCode: ticket.departureAirport.code,
      departureProvinceName: ticket.departureAirport.provinceName,
      arrivalAirportName: ticket.arrivalAirport.name,
      arrivalAirportCode: ticket.arrivalAirport.code,
      arrivalProvinceName: ticket.arrivalAirport.provinceName,
      airlineName: ticket.airline.name,
      price: ticket.price,
      currency: ticket.currency,
      flightType: ticket.flightType,
      seatClass: ticket.seatClass,
      departureDate: ticket.departureDate,
      returnDate: ticket.returnDate,
      isActive: ticket.isActive,
      thumbnail: ticket.thumbnail?.url,
      updatedAt: ticket.updatedAt,
    }));
  }, [initialFlightTickets]);
  // Handle pagination
  const handlePageChange = async (page: number) => {
    setIsLoading(true);
    try {
      await onPageChange(
        page,
        searchTerm,
        selectedDepartureAirport,
        selectedArrivalAirport,
        selectedAirline,
        selectedFlightType,
        selectedSeatClass,
        selectedStatus,
        selectedContinent,
        selectedCountry
      );
    } catch (error) {
      console.error('Error loading page:', error);
      toast.error('Lỗi khi tải dữ liệu');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle create
  const handleCreate = async (data: CreateFlightTicketDto) => {
    setIsLoading(true);
    try {
      await onCreateFlightTicket(data);
      setIsCreateModalOpen(false);
      toast.success('Tạo vé máy bay thành công');
    } catch (error) {
      toast.error('Lỗi khi tạo vé máy bay');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };
  // Handle edit
  const handleEdit = (flightTicketTableData: FlightTicketTableData) => {
    // Find the original FlightTicket from initialFlightTickets using the ID
    const originalFlightTicket = initialFlightTickets.find(
      (ticket) => ticket.id === flightTicketTableData.id
    );

    if (originalFlightTicket) {
      console.log(
        'Found original flight ticket for edit:',
        originalFlightTicket
      );
      setSelectedFlightTicket(originalFlightTicket);
      setIsEditModalOpen(true);
    } else {
      console.error(
        'Could not find original flight ticket with ID:',
        flightTicketTableData.id
      );
      toast.error('Lỗi: Không thể tìm thấy thông tin vé máy bay');
    }
  };

  const handleUpdate = async (data: UpdateFlightTicketDto) => {
    if (!selectedFlightTicket) return;

    setIsLoading(true);
    try {
      await onUpdateFlightTicket(selectedFlightTicket.id, data);
      setIsEditModalOpen(false);
      setSelectedFlightTicket(null);
      toast.success('Cập nhật vé máy bay thành công');
    } catch (error) {
      toast.error('Lỗi khi cập nhật vé máy bay');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };
  // Handle delete
  const handleDelete = (flightTicketTableData: FlightTicketTableData) => {
    // Find the original FlightTicket from initialFlightTickets using the ID
    const originalFlightTicket = initialFlightTickets.find(
      (ticket) => ticket.id === flightTicketTableData.id
    );

    if (originalFlightTicket) {
      setSelectedFlightTicket(originalFlightTicket);
      setIsDeleteModalOpen(true);
    } else {
      console.error(
        'Could not find original flight ticket with ID:',
        flightTicketTableData.id
      );
      toast.error('Lỗi: Không thể tìm thấy thông tin vé máy bay');
    }
  };

  const handleConfirmDelete = async () => {
    if (!selectedFlightTicket) return;

    setIsLoading(true);
    try {
      await onDeleteFlightTicket(selectedFlightTicket.id);
      setIsDeleteModalOpen(false);
      setSelectedFlightTicket(null);
      toast.success('Xóa vé máy bay thành công');
    } catch (error) {
      console.error('Error deleting flight ticket:', error);
      toast.error('Lỗi khi xóa vé máy bay');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {' '}
      {/* Header */}
      <AdminPageHeader
        title="Quản lý Vé máy bay"
        subtitle="Quản lý thông tin vé máy bay, tuyến đường và giá cả"
        primaryAction={{
          label: 'Thêm vé mới',
          onClick: () => setIsCreateModalOpen(true),
        }}
      />{' '}
      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {/* Search */}
          <div className="lg:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Tìm kiếm vé máy bay..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          {/* Continent */}
          <div>
            <Select
              value={selectedContinent}
              onChange={(e) => {
                setSelectedContinent(e.target.value);
                if (e.target.value !== selectedContinent) {
                  setSelectedCountry(''); // Reset country when continent changes
                }
              }}
              options={continentOptions}
              placeholder="Châu lục"
            />
          </div>
          {/* Country */}
          <div>
            <Select
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              options={countryOptions}
              placeholder="Quốc gia"
            />
          </div>
          {/* Status */}
          <div>
            <Select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              options={statusOptions}
              placeholder="Trạng thái"
            />
          </div>
        </div>

        {/* Second row of filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mt-4">
          {/* Departure Airport */}
          <div>
            <Select
              value={selectedDepartureAirport}
              onChange={(e) => setSelectedDepartureAirport(e.target.value)}
              options={airportOptions}
              placeholder="Điểm đi"
            />
          </div>
          {/* Arrival Airport */}
          <div>
            <Select
              value={selectedArrivalAirport}
              onChange={(e) => setSelectedArrivalAirport(e.target.value)}
              options={airportOptions}
              placeholder="Điểm đến"
            />
          </div>
          {/* Airline */}
          <div>
            <Select
              value={selectedAirline}
              onChange={(e) => setSelectedAirline(e.target.value)}
              options={airlineOptions}
              placeholder="Hãng bay"
            />
          </div>
          {/* Flight Type */}
          <div>
            <Select
              value={selectedFlightType}
              onChange={(e) => setSelectedFlightType(e.target.value)}
              options={flightTypeOptions}
              placeholder="Loại vé"
            />
          </div>
          {/* Seat Class */}
          <div>
            <Select
              value={selectedSeatClass}
              onChange={(e) => setSelectedSeatClass(e.target.value)}
              options={seatClassOptions}
              placeholder="Hạng ghế"
            />
          </div>
        </div>
      </div>
      {/* Table */}
      <FlightTicketsTable
        data={tableData}
        totalCount={totalCount}
        currentPage={currentPage}
        totalPages={totalPages}
        isLoading={isLoading || isSearching}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onPageChange={handlePageChange}
      />{' '}
      {/* Modals */}
      <FlightTicketFormModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreate}
        airports={airports}
        airlines={airlines}
        countries={countries}
        title="Thêm vé máy bay mới"
        submitText="Tạo vé"
        isLoading={isLoading}
      />
      <FlightTicketFormModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedFlightTicket(null);
        }}
        onSubmit={handleUpdate}
        airports={airports}
        airlines={airlines}
        countries={countries}
        initialData={selectedFlightTicket}
        title="Chỉnh sửa vé máy bay"
        submitText="Cập nhật"
        isLoading={isLoading}
      />
      <FlightTicketDeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setSelectedFlightTicket(null);
        }}
        onConfirm={handleConfirmDelete}
        flightTicket={selectedFlightTicket}
        isLoading={isLoading}
      />
    </div>
  );
};

export default AdminFlightTicketsTemplate;
