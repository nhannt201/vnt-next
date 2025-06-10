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
import { CONTINENTS, ContinentValue } from '@/constants/continents';
import { getCountriesByContinent } from '@/utils/countryHelpers';
import type { FlightType, SeatClass } from '@/types/flightTicket';
import type { ContinentEnum } from '@/types/airline';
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
    continent?: string;
    country?: {
      id: string;
      name: string;
      code: string;
      continent: string;
    };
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
  countries,
  initialData,
  title,
  submitText,
  isLoading,
}) => {
  const [isMediaModalOpen, setIsMediaModalOpen] = useState(false);
  const [selectedThumbnail, setSelectedThumbnail] =
    useState<MediaSelectionResult | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Airport filtering state
  const [departureContinent, setDepartureContinent] = useState<
    ContinentEnum | ''
  >('asia');
  const [departureCountry, setDepartureCountry] = useState<string>('');
  const [arrivalContinent, setArrivalContinent] = useState<ContinentEnum | ''>(
    'asia'
  );
  const [arrivalCountry, setArrivalCountry] = useState<string>('');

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
    if (isOpen) {
      // Clear errors first
      setErrors({});

      if (initialData) {
        // EDIT MODE: Load existing data
        console.log('Loading initial data for edit:', initialData);

        // Set form data
        setFormData({
          departureAirport: initialData.departureAirport?.id || '',
          arrivalAirport: initialData.arrivalAirport?.id || '',
          airline: initialData.airline?.id || '',
          price: initialData.price || 0,
          currency: initialData.currency || 'VND',
          flightType: initialData.flightType || 'round-trip',
          seatClass: initialData.seatClass || 'economy',
          departureDate: initialData.departureDate || '',
          returnDate: initialData.returnDate || '',
          description: initialData.description || '',
          isActive: initialData.isActive ?? true,
        }); // Set thumbnail
        if (initialData.thumbnail) {
          console.log(
            'Setting thumbnail from initial data:',
            initialData.thumbnail
          );
          setSelectedThumbnail({
            file: initialData.thumbnail,
            imageUrl: initialData.thumbnail.url,
          });
        } else {
          setSelectedThumbnail(null);
        } // Find and set departure continent/country
        if (initialData.departureAirport?.id && airports && countries) {
          const depAirport = airports.find(
            (a) => a.id === initialData.departureAirport.id
          );
          console.log('Departure airport found:', depAirport);

          if (depAirport?.countryName) {
            const depCountry = countries.find(
              (c) => c.name === depAirport.countryName
            );
            console.log('Departure country found:', depCountry);

            if (depCountry) {
              setDepartureContinent(depCountry.continent as ContinentEnum);
              setDepartureCountry(depCountry.id);
              console.log(
                'Set departure continent/country:',
                depCountry.continent,
                depCountry.id
              );
            }
          }
        }

        // Find and set arrival continent/country
        if (initialData.arrivalAirport?.id && airports && countries) {
          const arrAirport = airports.find(
            (a) => a.id === initialData.arrivalAirport.id
          );
          console.log('Arrival airport found:', arrAirport);

          if (arrAirport?.countryName) {
            const arrCountry = countries.find(
              (c) => c.name === arrAirport.countryName
            );
            console.log('Arrival country found:', arrCountry);

            if (arrCountry) {
              setArrivalContinent(arrCountry.continent as ContinentEnum);
              setArrivalCountry(arrCountry.id);
              console.log(
                'Set arrival continent/country:',
                arrCountry.continent,
                arrCountry.id
              );
            }
          }
        }
      } else {
        // CREATE MODE: Reset to defaults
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
        setDepartureContinent('asia');
        setDepartureCountry('');
        setArrivalContinent('asia');
        setArrivalCountry('');
      }
    }
  }, [isOpen, initialData, airports, countries]);
  const handleInputChange = (
    field: string,
    value: string | number | boolean
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    // Clear airline when departure airport changes to force re-selection
    if (field === 'departureAirport') {
      setFormData((prev) => ({ ...prev, airline: '' }));
    }

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  // Handle continent change - reset country and airport
  const handleDepartureContinentChange = (continent: string) => {
    setDepartureContinent(continent as ContinentEnum);
    setDepartureCountry('');
    handleInputChange('departureAirport', '');
    handleInputChange('airline', ''); // Also clear airline since it depends on country
  };

  const handleArrivalContinentChange = (continent: string) => {
    setArrivalContinent(continent as ContinentEnum);
    setArrivalCountry('');
    handleInputChange('arrivalAirport', '');
  };

  // Handle country change - reset airport
  const handleDepartureCountryChange = (countryId: string) => {
    setDepartureCountry(countryId);
    handleInputChange('departureAirport', '');
    handleInputChange('airline', ''); // Clear airline when country changes
  };

  const handleArrivalCountryChange = (countryId: string) => {
    setArrivalCountry(countryId);
    handleInputChange('arrivalAirport', '');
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
  };

  const handleSubmit = async (e: React.FormEvent) => {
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

  // Filter departure airports by continent/country and exclude selected arrival airport
  const departureCountries = departureContinent
    ? countries.filter((country) => {
        const continentCountries = getCountriesByContinent(
          countries,
          departureContinent as ContinentValue
        );
        return continentCountries.includes(country.name);
      })
    : countries;

  const filteredDepartureAirportsByLocation = departureCountry
    ? airports.filter(
        (airport) =>
          airport.countryName &&
          departureCountries.some(
            (country) => country.name === airport.countryName
          )
      )
    : departureContinent
      ? airports.filter(
          (airport) =>
            airport.countryName &&
            departureCountries.some(
              (country) => country.name === airport.countryName
            )
        )
      : airports;

  const filteredDepartureAirports = filteredDepartureAirportsByLocation
    .filter((airport) => airport.id !== formData.arrivalAirport)
    .map((airport) => {
      const locationName = airport.provinceName || airport.name;
      return {
        value: airport.id,
        label: `${locationName} (${airport.code}) - ${airport.name}`,
      };
    });

  // Filter arrival airports by continent/country and exclude selected departure airport
  const arrivalCountries = arrivalContinent
    ? countries.filter((country) => {
        const continentCountries = getCountriesByContinent(
          countries,
          arrivalContinent as ContinentValue
        );
        return continentCountries.includes(country.name);
      })
    : countries;

  const filteredArrivalAirportsByLocation = arrivalCountry
    ? airports.filter(
        (airport) =>
          airport.countryName &&
          arrivalCountries.some(
            (country) => country.name === airport.countryName
          )
      )
    : arrivalContinent
      ? airports.filter(
          (airport) =>
            airport.countryName &&
            arrivalCountries.some(
              (country) => country.name === airport.countryName
            )
        )
      : airports;

  const filteredArrivalAirports = filteredArrivalAirportsByLocation
    .filter((airport) => airport.id !== formData.departureAirport)
    .map((airport) => {
      const locationName = airport.provinceName || airport.name;
      return {
        value: airport.id,
        label: `${locationName} (${airport.code}) - ${airport.name}`,
      };
    });

  // Create continent options
  const continentOptions = [
    { value: '', label: 'Chọn châu lục...' },
    ...CONTINENTS.map((continent) => ({
      value: continent.value,
      label: continent.label,
    })),
  ]; // Filter airlines based on selected departure country (not waiting for airport selection)
  const selectedDepartureCountry = departureCountry
    ? countries.find((c) => c.id === departureCountry)
    : null;

  // NEW APPROACH: Use airlines from country's populated data instead of separate airlines list
  const filteredAirlines =
    selectedDepartureCountry && selectedDepartureCountry.airlines
      ? selectedDepartureCountry.airlines.map((airline) => ({
          id: airline.id,
          name: airline.name,
          short_name: airline.short_name,
        }))
      : airlines; // Fallback to all airlines if no country selected

  // Create filtered airline options
  const filteredAirlineOptions = filteredAirlines.map((airline) => ({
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
            {/* Airport Selection with Filtering */}
            <div className="space-y-6">
              {/* Departure Airport Section */}
              <div className="space-y-4 p-4 bg-blue-50 rounded-lg">
                <h4 className="text-sm font-medium text-gray-700">Điểm đi</h4>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {/* Departure Continent */}
                  <div>
                    <Select
                      label="Châu lục"
                      placeholder="Chọn châu lục"
                      options={continentOptions}
                      value={departureContinent}
                      onChange={(e) =>
                        handleDepartureContinentChange(e.target.value)
                      }
                    />
                  </div>
                  {/* Departure Country */}
                  <div>
                    <Select
                      label="Quốc gia"
                      placeholder="Chọn quốc gia"
                      options={[
                        { value: '', label: 'Chọn quốc gia...' },
                        ...departureCountries.map((country) => ({
                          value: country.id,
                          label: `${country.name} (${country.code})`,
                        })),
                      ]}
                      value={departureCountry}
                      onChange={(e) =>
                        handleDepartureCountryChange(e.target.value)
                      }
                      disabled={!departureContinent}
                    />
                  </div>
                  {/* Departure Airport */}
                  <div className="md:col-span-2">
                    <Select
                      label="Sân bay/Thành phố đi *"
                      placeholder="Chọn thành phố/sân bay đi"
                      options={filteredDepartureAirports}
                      value={formData.departureAirport}
                      onChange={(e) =>
                        handleInputChange('departureAirport', e.target.value)
                      }
                      error={errors.departureAirport}
                      disabled={!departureCountry}
                    />
                  </div>
                </div>
              </div>

              {/* Arrival Airport Section */}
              <div className="space-y-4 p-4 bg-green-50 rounded-lg">
                <h4 className="text-sm font-medium text-gray-700">Điểm đến</h4>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {/* Arrival Continent */}
                  <div>
                    <Select
                      label="Châu lục"
                      placeholder="Chọn châu lục"
                      options={continentOptions}
                      value={arrivalContinent}
                      onChange={(e) =>
                        handleArrivalContinentChange(e.target.value)
                      }
                    />
                  </div>
                  {/* Arrival Country */}
                  <div>
                    <Select
                      label="Quốc gia"
                      placeholder="Chọn quốc gia"
                      options={[
                        { value: '', label: 'Chọn quốc gia...' },
                        ...arrivalCountries.map((country) => ({
                          value: country.id,
                          label: `${country.name} (${country.code})`,
                        })),
                      ]}
                      value={arrivalCountry}
                      onChange={(e) =>
                        handleArrivalCountryChange(e.target.value)
                      }
                      disabled={!arrivalContinent}
                    />
                  </div>
                  {/* Arrival Airport */}
                  <div className="md:col-span-2">
                    <Select
                      label="Sân bay/Thành phố đến *"
                      placeholder="Chọn thành phố/sân bay đến"
                      options={filteredArrivalAirports}
                      value={formData.arrivalAirport}
                      onChange={(e) =>
                        handleInputChange('arrivalAirport', e.target.value)
                      }
                      error={errors.arrivalAirport}
                      disabled={!arrivalCountry}
                    />
                  </div>
                </div>
              </div>
            </div>{' '}
            {/* Airline Selection - Auto-filtered by departure country */}
            <div className="space-y-4 p-4 bg-orange-50 rounded-lg">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-medium text-gray-700">Hãng bay</h4>
                {selectedDepartureCountry && (
                  <span className="text-xs text-gray-500 bg-white px-2 py-1 rounded">
                    Lọc theo {selectedDepartureCountry.name} (
                    {selectedDepartureCountry.code})
                  </span>
                )}
              </div>
              <div>
                <Select
                  label="Hãng bay *"
                  placeholder={
                    departureCountry
                      ? 'Chọn hãng bay'
                      : 'Vui lòng chọn quốc gia đi trước'
                  }
                  options={filteredAirlineOptions}
                  value={formData.airline}
                  onChange={(e) => handleInputChange('airline', e.target.value)}
                  error={errors.airline}
                  disabled={!departureCountry}
                />
                {departureCountry && filteredAirlines.length === 0 && (
                  <p className="text-xs text-amber-600 mt-1">
                    Không có hãng bay nào từ {selectedDepartureCountry?.name} (
                    {selectedDepartureCountry?.code}). Có thể chọn quốc gia
                    khác.
                  </p>
                )}
              </div>
            </div>
            {/* Price and other fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
            </div>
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
                {selectedThumbnail && selectedThumbnail.file?.url ? (
                  <div className="relative">
                    <div className="relative h-32 w-full rounded-lg overflow-hidden">
                      <Image
                        src={selectedThumbnail.file.url}
                        alt={
                          selectedThumbnail.file.alternativeText ||
                          selectedThumbnail.file.name ||
                          'Flight ticket thumbnail'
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
