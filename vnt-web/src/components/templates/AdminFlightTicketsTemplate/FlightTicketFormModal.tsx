'use client';

import { useState, useEffect } from 'react';
import Modal from '@/components/atoms/Modal';
import Button from '@/components/atoms/Button';
import Input from '@/components/atoms/Input';
import Select from '@/components/atoms/Select';
import TextArea from '@/components/atoms/TextArea';
import MediaSelectionModal, {
  MediaSelectionResult,
} from '@/components/organisms/MediaSelectionModal';
import {
  CreateFlightTicketDto,
  UpdateFlightTicketDto,
  FlightTicket,
} from '@/types/flightTicketTemplate';
import {
  FLIGHT_TYPE_OPTIONS,
  SEAT_CLASS_OPTIONS,
} from '@/constants/flightFilters';
import type { FlightType, SeatClass } from '@/types/flightTicket';
import { Plane, Upload, X } from 'lucide-react';
import Image from 'next/image';

interface FlightTicketFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (
    data: CreateFlightTicketDto | UpdateFlightTicketDto
  ) => Promise<void>;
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
  initialData?: FlightTicket | null;
  title: string;
  submitText: string;
  isLoading?: boolean;
}

const FlightTicketFormModal: React.FC<FlightTicketFormModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  airports,
  airlines,
  initialData,
  title,
  submitText,
  isLoading,
}) => {
  const [isMediaModalOpen, setIsMediaModalOpen] = useState(false);
  const [selectedThumbnail, setSelectedThumbnail] =
    useState<MediaSelectionResult | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Form state
  const [formData, setFormData] = useState<{
    departureAirport: string;
    arrivalAirport: string;
    airline: string;
    price: number;
    currency: string;
    flightType: FlightType;
    seatClass: SeatClass;
    departureDate: string;
    returnDate: string;
    description: string;
    isActive: boolean;
  }>({
    departureAirport: '',
    arrivalAirport: '',
    airline: '',
    price: 0,
    currency: 'VND',
    flightType: 'round-trip',
    seatClass: 'economy',
    departureDate: '',
    returnDate: '',
    description: '',
    isActive: true,
  });

  useEffect(() => {
    if (isOpen && initialData) {
      // Populate form with initial data
      setFormData({
        departureAirport: initialData.departureAirport.id,
        arrivalAirport: initialData.arrivalAirport.id,
        airline: initialData.airline.id,
        price: initialData.price,
        currency: initialData.currency,
        flightType: initialData.flightType,
        seatClass: initialData.seatClass,
        departureDate: initialData.departureDate || '',
        returnDate: initialData.returnDate || '',
        description: initialData.description || '',
        isActive: initialData.isActive,
      });

      // Set media
      if (initialData.thumbnail) {
        setSelectedThumbnail({
          file: initialData.thumbnail,
          imageUrl: initialData.thumbnail.url,
        });
      }
    } else if (isOpen && !initialData) {
      // Reset form for new entry
      setFormData({
        departureAirport: '',
        arrivalAirport: '',
        airline: '',
        price: 0,
        currency: 'VND',
        flightType: 'round-trip',
        seatClass: 'economy',
        departureDate: '',
        returnDate: '',
        description: '',
        isActive: true,
      });
      setSelectedThumbnail(null);
    }
    setErrors({});
  }, [isOpen, initialData]);

  const handleInputChange = (
    field: string,
    value: string | number | boolean
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };
  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.departureAirport) {
      newErrors.departureAirport = 'Điểm đi là bắt buộc';
    }

    if (!formData.arrivalAirport) {
      newErrors.arrivalAirport = 'Điểm đến là bắt buộc';
    }

    if (formData.departureAirport === formData.arrivalAirport) {
      newErrors.arrivalAirport = 'Điểm đến phải khác điểm đi';
    }

    if (!formData.airline) {
      newErrors.airline = 'Hãng bay là bắt buộc';
    }

    if (formData.price <= 0) {
      newErrors.price = 'Giá phải lớn hơn 0';
    }

    if (!formData.departureDate) {
      newErrors.departureDate = 'Ngày khởi hành là bắt buộc';
    }

    // If flight type is round-trip, return date is required
    if (formData.flightType === 'round-trip' && !formData.returnDate) {
      newErrors.returnDate = 'Ngày về là bắt buộc cho vé khứ hồi';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleMediaSelect = (result: MediaSelectionResult) => {
    if (result.file) {
      setSelectedThumbnail(result);
      setIsMediaModalOpen(false);
    }
  };
  const handleRemoveThumbnail = () => {
    setSelectedThumbnail(null);
  };  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      const submitData: CreateFlightTicketDto | UpdateFlightTicketDto = {
        departureAirport: formData.departureAirport,
        arrivalAirport: formData.arrivalAirport,
        airline: formData.airline,
        price: formData.price,
        currency: formData.currency,
        flightType: formData.flightType,
        seatClass: formData.seatClass,
        departureDate: formData.departureDate,
        returnDate: formData.returnDate?.trim() || undefined,
        description: formData.description?.trim() || undefined,
        thumbnail: selectedThumbnail?.file.id || undefined,
        isActive: formData.isActive,
      };

      console.log('Submitting flight ticket data:', submitData);
      await onSubmit(submitData);
      onClose();
    } catch (error) {
      // Error handling is done in parent component
      console.error('Error submitting form:', error);
    }
  };
  // Create airport options with city/province focus: "City/Province (Code) - Airport Name"
  const airportOptions = airports.map((airport) => {
    // Prioritize province name, fallback to airport name if no province
    const locationName = airport.provinceName || airport.name;
    return {
      value: airport.id,
      label: `${locationName} (${airport.code}) - ${airport.name}`,
    };
  });

  // Filter arrival airports to exclude selected departure airport
  const filteredArrivalAirports = airportOptions.filter(
    (airport) => airport.value !== formData.departureAirport
  );

  // Filter departure airports to exclude selected arrival airport
  const filteredDepartureAirports = airportOptions.filter(
    (airport) => airport.value !== formData.arrivalAirport
  );

  // Create airline options
  const airlineOptions = airlines.map((airline) => ({
    value: airline.id,
    label: `${airline.name} (${airline.short_name})`,
  }));

  // Flight type options
  const flightTypeOptions = FLIGHT_TYPE_OPTIONS.map((option) => ({
    value: option.code,
    label: option.label,
  }));

  // Seat class options (include 'all')
  const seatClassOptions = SEAT_CLASS_OPTIONS.map((option) => ({
    value: option.code,
    label: option.label,
  }));

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} size="lg" title={title}>
        <div className="space-y-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {' '}
              {/* Departure Airport */}
              <div>
                <Select
                  label="Điểm đi *"
                  placeholder="Chọn thành phố/sân bay đi"
                  options={filteredDepartureAirports}
                  value={formData.departureAirport}
                  onChange={(e) =>
                    handleInputChange('departureAirport', e.target.value)
                  }
                  error={errors.departureAirport}
                />
              </div>
              {/* Arrival Airport */}
              <div>
                <Select
                  label="Điểm đến *"
                  placeholder="Chọn thành phố/sân bay đến"
                  options={filteredArrivalAirports}
                  value={formData.arrivalAirport}
                  onChange={(e) =>
                    handleInputChange('arrivalAirport', e.target.value)
                  }
                  error={errors.arrivalAirport}
                />
              </div>
              {/* Airline */}
              <div>
                <Select
                  label="Hãng bay *"
                  placeholder="Chọn hãng bay"
                  options={airlineOptions}
                  value={formData.airline}
                  onChange={(e) => handleInputChange('airline', e.target.value)}
                  error={errors.airline}
                />
              </div>
              {/* Price */}
              <div>
                <Input
                  label="Giá vé *"
                  type="number"
                  placeholder="0"
                  value={formData.price}
                  onChange={(e) =>
                    handleInputChange('price', parseFloat(e.target.value) || 0)
                  }
                  error={errors.price}
                />
              </div>
              {/* Flight Type */}
              <div>
                <Select
                  label="Loại vé *"
                  placeholder="Chọn loại vé"
                  options={flightTypeOptions}
                  value={formData.flightType}
                  onChange={(e) =>
                    handleInputChange(
                      'flightType',
                      e.target.value as FlightType
                    )
                  }
                  error={errors.flightType}
                />
              </div>
              {/* Seat Class */}
              <div>
                <Select
                  label="Hạng ghế *"
                  placeholder="Chọn hạng ghế"
                  options={seatClassOptions}
                  value={formData.seatClass}
                  onChange={(e) =>
                    handleInputChange('seatClass', e.target.value as SeatClass)
                  }
                  error={errors.seatClass}
                />
              </div>
            </div>{' '}
            {/* Date Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Departure Date */}
              <div>
                <Input
                  label="Ngày khởi hành *"
                  type="date"
                  value={formData.departureDate}
                  onChange={(e) =>
                    handleInputChange('departureDate', e.target.value)
                  }
                  error={errors.departureDate}
                />
              </div>

              {/* Return Date - only show for round-trip */}
              {formData.flightType === 'round-trip' && (
                <div>
                  <Input
                    label="Ngày về *"
                    type="date"
                    value={formData.returnDate}
                    onChange={(e) =>
                      handleInputChange('returnDate', e.target.value)
                    }
                    error={errors.returnDate}
                  />
                </div>
              )}
            </div>
            {/* Description */}
            <div>
              <TextArea
                label="Mô tả"
                placeholder="Mô tả chi tiết về vé máy bay..."
                rows={3}
                value={formData.description}
                onChange={(e) =>
                  handleInputChange('description', e.target.value)
                }
                error={errors.description}
              />
            </div>
            {/* Thumbnail */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Hình ảnh đại diện
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                {' '}
                {selectedThumbnail ? (
                  <div className="relative">
                    <div className="relative h-32 w-full rounded-lg overflow-hidden">
                      <Image
                        src={selectedThumbnail.file.url}
                        alt={
                          selectedThumbnail.file.alternativeText ||
                          selectedThumbnail.file.name
                        }
                        fill
                        className="object-cover"
                      />
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleRemoveThumbnail}
                      className="absolute top-2 right-2 bg-white"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <div className="text-center">
                    <Plane className="mx-auto h-12 w-12 text-gray-400" />
                    <div className="mt-4">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setIsMediaModalOpen(true)}
                      >
                        <Upload className="h-4 w-4 mr-2" />
                        Chọn hình ảnh
                      </Button>
                    </div>
                    <p className="mt-2 text-sm text-gray-500">
                      PNG, JPG, GIF tối đa 10MB
                    </p>
                  </div>
                )}
              </div>
            </div>
            {/* Status */}
            <div className="flex items-center">
              <input
                type="checkbox"
                id="isActive"
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                checked={formData.isActive}
                onChange={(e) =>
                  handleInputChange('isActive', e.target.checked)
                }
              />
              <label
                htmlFor="isActive"
                className="ml-2 block text-sm text-gray-900"
              >
                Kích hoạt vé máy bay
              </label>
            </div>
            {/* Actions */}
            <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                disabled={isLoading}
              >
                Hủy
              </Button>
              <Button type="submit" variant="primary" disabled={isLoading}>
                {isLoading ? 'Đang xử lý...' : submitText}
              </Button>
            </div>
          </form>
        </div>
      </Modal>

      {/* Media Selection Modal */}
      <MediaSelectionModal
        isOpen={isMediaModalOpen}
        onClose={() => setIsMediaModalOpen(false)}
        onSelect={handleMediaSelect}
        mediaType="image"
        title="Chọn hình ảnh đại diện"
        allowUpload={true}
      />
    </>
  );
};

export default FlightTicketFormModal;
