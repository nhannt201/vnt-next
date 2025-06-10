import { useState, useEffect } from 'react';
import Image from 'next/image';
import Modal from '@/components/atoms/Modal';
import Input from '@/components/atoms/Input';
import TextArea from '@/components/atoms/TextArea';
import Select, { SelectOption } from '@/components/atoms/Select';
import Button from '@/components/atoms/Button';
import MediaSelectionModal, {
  MediaSelectionResult,
} from '@/components/organisms/MediaSelectionModal';
import { Image as ImageIcon, X } from 'lucide-react';
import {
  Country,
  CreateCountryDto,
  UpdateCountryDto,
} from '@/types/countryTemplate';
import { MediaFile } from '@/types/media';
import { CONTINENTS, ContinentValue } from '@/constants/continents';

interface CountryFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateCountryDto | UpdateCountryDto) => Promise<void>;
  country?: Country | null;
  isLoading: boolean;
}

const CountryFormModal: React.FC<CountryFormModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  country,
  isLoading,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    continent: '' as ContinentValue | '',
    description: '',
    status: 'active' as 'active' | 'inactive',
  });

  const [selectedImages, setSelectedImages] = useState<MediaFile[]>([]);
  const [isMediaModalOpen, setIsMediaModalOpen] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  useEffect(() => {
    if (country) {
      setFormData({
        name: country.name,
        code: country.code,
        continent: country.continent,
        description: country.description || '',
        status: country.status,
      });
      setSelectedImages(country.images || []);
    } else {
      setFormData({
        name: '',
        code: '',
        continent: '' as ContinentValue | '',
        description: '',
        status: 'active',
      });
      setSelectedImages([]);
    }
    setErrors({});
  }, [country, isOpen]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Tên quốc gia là bắt buộc';
    }

    if (!formData.code.trim()) {
      newErrors.code = 'Mã quốc gia là bắt buộc';
    } else if (formData.code.length !== 2) {
      newErrors.code = 'Mã quốc gia phải có đúng 2 ký tự';
    }
    if (!formData.continent) {
      newErrors.continent = 'Châu lục là bắt buộc';
    }

    if (selectedImages.length > 3) {
      newErrors.images = 'Tối đa 3 hình ảnh được phép';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }
    try {
      // Validate that continent is not empty before submitting
      if (!formData.continent) {
        setErrors({ continent: 'Châu lục là bắt buộc' });
        return;
      }
      await onSubmit({
        name: formData.name.trim(),
        code: formData.code.trim().toUpperCase(),
        continent: formData.continent as ContinentValue,
        description: formData.description.trim() || undefined,
        status: formData.status,
        images: selectedImages.map((img) => img.id),
      });
      onClose();
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };

  const handleMediaSelect = (result: MediaSelectionResult) => {
    if (selectedImages.length < 3) {
      setSelectedImages((prev) => [...prev, result.file]);
    }
    setIsMediaModalOpen(false);
  };

  const removeImage = (imageId: number) => {
    setSelectedImages((prev) => prev.filter((img) => img.id !== imageId));
  };

  const statusOptions = [
    { value: 'active', label: 'Hoạt động' },
    { value: 'inactive', label: 'Không hoạt động' },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={country ? 'Sửa quốc gia' : 'Thêm quốc gia mới'}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Tên quốc gia"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="Nhập tên quốc gia"
          error={errors.name}
          required
        />
        <Input
          label="Mã quốc gia (ISO 3166-1 alpha-2)"
          value={formData.code}
          onChange={(e) =>
            setFormData({ ...formData, code: e.target.value.toUpperCase() })
          }
          placeholder="VN"
          maxLength={2}
          error={errors.code}
          required
        />{' '}
        <Select
          label="Châu lục"
          value={formData.continent}
          onChange={(e) =>
            setFormData({ ...formData, continent: e.target.value as never })
          }
          options={CONTINENTS as unknown as SelectOption[]}
          placeholder="Chọn châu lục"
          error={errors.continent}
          required
        />
        <TextArea
          label="Mô tả"
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
          placeholder="Nhập mô tả về quốc gia (tùy chọn)"
          rows={3}
        />
        <Select
          label="Trạng thái"
          value={formData.status}
          onChange={(e) =>
            setFormData({
              ...formData,
              status: e.target.value as 'active' | 'inactive',
            })
          }
          options={statusOptions}
          required
        />
        {/* Images Section */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Hình ảnh (tối đa 3)
          </label>
          <div className="flex flex-wrap gap-2">
            {' '}
            {selectedImages.map((image) => (
              <div key={image.id} className="relative">
                <Image
                  src={image.url}
                  alt={image.alternativeText || image.name}
                  width={80}
                  height={80}
                  className="w-20 h-20 object-cover rounded border"
                />
                <button
                  type="button"
                  onClick={() => removeImage(image.id)}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-red-600"
                >
                  <X size={12} />
                </button>
              </div>
            ))}
            {selectedImages.length < 3 && (
              <button
                type="button"
                onClick={() => setIsMediaModalOpen(true)}
                className="w-20 h-20 border-2 border-dashed border-gray-300 rounded flex items-center justify-center hover:border-gray-400 transition-colors"
              >
                <ImageIcon size={20} className="text-gray-400" />
              </button>
            )}
          </div>
          {errors.images && (
            <p className="text-sm text-red-600">{errors.images}</p>
          )}
        </div>
        <div className="flex justify-end space-x-3 pt-4">
          <Button type="button" onClick={onClose} variant="outline">
            Hủy
          </Button>
          <Button
            type="submit"
            disabled={isLoading}
            variant="primary"
            loading={isLoading}
          >
            {country ? 'Cập nhật' : 'Thêm mới'}
          </Button>{' '}
        </div>
      </form>{' '}
      <MediaSelectionModal
        isOpen={isMediaModalOpen}
        onClose={() => setIsMediaModalOpen(false)}
        onSelect={handleMediaSelect}
        mediaType="image"
        title="Chọn hình ảnh cho quốc gia"
        multiple={false}
        mode="selection"
        allowSizeSelection={false}
      />
    </Modal>
  );
};

export default CountryFormModal;
