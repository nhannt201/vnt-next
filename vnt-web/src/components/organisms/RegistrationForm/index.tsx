'use client';
import { useState } from 'react';
import Input from '@/components/atoms/Input';
import TextArea from '@/components/atoms/TextArea';
import Button from '@/components/atoms/Button';

interface RegistrationFormData {
  fullName: string;
  phone: string;
  email: string;
  content: string;
}

function RegistrationForm() {
  const [formData, setFormData] = useState<RegistrationFormData>({
    fullName: '',
    phone: '',
    email: '',
    content: '',
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission logic here
  };

  return (
    <div
      className="w-full max-w-[840px] md:w-[840px] h-auto md:h-[554px] bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/images/common/bg-form.png')",
      }}
    >
      <div className="w-full h-full px-4 py-6 md:px-[50px] md:py-[45px]">
        <form onSubmit={handleSubmit} className="h-full flex flex-col">
          {/* Title */}
          <h2
            className="text-white text-left mb-6"
            style={{
              fontWeight: 600,
              fontSize: '23px',
            }}
          >
            Đăng ký đặt vé máy bay ngay
          </h2>
          {/* Full Name Input */}
          <div className="mb-4">
            <label
              className="block text-white mb-2"
              style={{
                fontWeight: 600,
                fontSize: '16px',
              }}
            >
              Họ và tên
            </label>
            <Input
              type="text"
              name="fullName"
              placeholder="Nhập họ và tên"
              value={formData.fullName}
              onChange={handleInputChange}
              variant="outlined"
              className="bg-white"
            />
          </div>{' '}
          {/* Phone and Email Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label
                className="block text-white mb-2"
                style={{
                  fontWeight: 600,
                  fontSize: '16px',
                }}
              >
                Số điện thoại
              </label>
              <Input
                type="tel"
                name="phone"
                placeholder="Nhập họ và tên"
                value={formData.phone}
                onChange={handleInputChange}
                variant="outlined"
                className="bg-white"
              />
            </div>
            <div>
              <label
                className="block text-white mb-2"
                style={{
                  fontWeight: 600,
                  fontSize: '16px',
                }}
              >
                Email
              </label>
              <Input
                type="email"
                name="email"
                placeholder="Nhập họ và tên"
                value={formData.email}
                onChange={handleInputChange}
                variant="outlined"
                className="bg-white"
              />
            </div>
          </div>
          {/* Content TextArea */}
          <div className="mb-6 flex-1">
            <label
              className="block text-white mb-2"
              style={{
                fontWeight: 600,
                fontSize: '16px',
              }}
            >
              Nội dung
            </label>
            <TextArea
              name="content"
              placeholder="Nhập họ và tên"
              value={formData.content}
              onChange={handleInputChange}
              variant="outlined"
              rows={6}
              resize="none"
              className="bg-white h-[120px]"
            />
          </div>
          {/* Submit Button */}
          <div className="flex justify-end">
            <Button
              type="submit"
              className="text-white"
              style={{
                width: '136px',
                height: '40px',
                borderRadius: '5px',
                backgroundColor: '#FE9900',
                fontWeight: 600,
              }}
            >
              Gửi
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default RegistrationForm;
