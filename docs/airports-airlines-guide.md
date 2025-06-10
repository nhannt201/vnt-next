# Hướng dẫn Collections Airports và Airlines

## 📋 Tổng quan

Đã tạo thành công 2 collections mới cho hệ thống:

### 1. **Airports** (Sân bay)

- Quản lý thông tin các sân bay
- Liên kết với Countries và Provinces
- Mã sân bay (IATA code) duy nhất
- Hỗ trợ nhiều hình ảnh

### 2. **Airlines** (Hãng bay)

- Quản lý thông tin các hãng bay
- Phân loại theo châu lục
- Logo riêng và hình ảnh khác
- Tên viết tắt cho hãng bay

## 🗄️ Cấu trúc Database (Strapi)

### Airports Schema

```json
{
  "name": "string (required, 1-200 chars)",
  "code": "string (required, unique, 3-4 chars)",
  "country": "relation to api::country.country",
  "province": "relation to api::province.province",
  "is_active": "boolean (default: true)",
  "description": "text (optional)",
  "images": "media (multiple, images/files)"
}
```

### Airlines Schema

```json
{
  "name": "string (required, 1-200 chars)",
  "short_name": "string (required, 2-10 chars)",
  "continent": "enum (africa|antarctica|asia|europe|north-america|oceania|south-america)",
  "country": "relation to api::country.country",
  "is_active": "boolean (default: true)",
  "description": "text (optional)",
  "logo": "media (single, images only)",
  "images": "media (multiple, images/files)"
}
```

## 📁 Cấu trúc Files đã tạo

### Airports

```
vnt-strapi/src/api/airport/
├── content-types/airport/schema.json
├── controllers/airport.ts
├── routes/airport.ts
└── services/airport.ts

vnt-web/src/
├── types/
│   ├── airport.ts (Strapi types)
│   └── airportTemplate.ts (Template types)
├── utils/
│   ├── airportAdapters.ts
│   └── airportHelpers.ts
├── actions/
│   └── airports.ts
├── components/templates/AdminAirportsTemplate/
│   ├── index.tsx
│   ├── AirportFormModal.tsx
│   ├── AirportDeleteModal.tsx
│   └── AirportsTable.tsx
└── app/(admin)/admin/airports/
    └── page.tsx
```

### Airlines

```
vnt-strapi/src/api/airline/
├── content-types/airline/schema.json
├── controllers/airline.ts
├── routes/airline.ts
└── services/airline.ts

vnt-web/src/
├── types/
│   ├── airline.ts (Strapi types)
│   └── airlineTemplate.ts (Template types)
├── utils/
│   ├── airlineAdapters.ts
│   └── airlineHelpers.ts
├── actions/
│   └── airlines.ts
├── components/templates/AdminAirlinesTemplate/
│   ├── index.tsx
│   ├── AirlineFormModal.tsx
│   ├── AirlineDeleteModal.tsx
│   └── AirlinesTable.tsx
└── app/(admin)/admin/airlines/
    └── page.tsx
```

## ✨ Tính năng chính

### Airports (Sân bay)

- ✅ **CRUD Operations**: Tạo, đọc, cập nhật, xóa sân bay
- ✅ **Validation**: Mã sân bay IATA (3-4 ký tự, unique)
- ✅ **Filtering**: Theo quốc gia, tỉnh/thành phố, châu lục, trạng thái
- ✅ **Search**: Tìm kiếm theo tên hoặc mã sân bay
- ✅ **Images**: Hỗ trợ tối đa 5 hình ảnh
- ✅ **Relations**: Liên kết Country và Province
- ✅ **Pagination**: Phân trang 20 items/page

### Airlines (Hãng bay)

- ✅ **CRUD Operations**: Tạo, đọc, cập nhật, xóa hãng bay
- ✅ **Validation**: Tên hãng bay unique, tên viết tắt
- ✅ **Filtering**: Theo châu lục, quốc gia, trạng thái
- ✅ **Search**: Tìm kiếm theo tên hoặc tên viết tắt
- ✅ **Logo**: Hình ảnh logo riêng biệt
- ✅ **Images**: Hình ảnh khác (tách biệt với logo)
- ✅ **Continent**: Phân loại theo 7 châu lục
- ✅ **Pagination**: Phân trang 20 items/page

## 🚀 Cách sử dụng

### 1. Khởi động Strapi

```bash
cd vnt-strapi
npm run develop
```

### 2. Khởi động Web App

```bash
cd vnt-web
npm run dev
```

### 3. Truy cập Admin Panel

- Airports: http://localhost:3000/admin/airports
- Airlines: http://localhost:3000/admin/airlines

## 🎯 Lưu ý quan trọng

### Airports

- **Mã sân bay**: Phải là 3-4 ký tự chữ in hoa (VD: SGN, HAN, DAD)
- **Unique constraint**: Mã sân bay không được trùng lặp
- **Dependencies**: Cần tạo Country và Province trước khi tạo Airport
- **Images**: Tối đa 5 hình ảnh, khuyến nghị kích thước 800x600px

### Airlines

- **Tên hãng**: Phải unique trong hệ thống
- **Tên viết tắt**: 2-10 ký tự (VD: VN, VJ, QH)
- **Logo vs Images**: Logo riêng biệt với các hình ảnh khác
- **Continent**: Required field, chọn từ 7 châu lục có sẵn

## 🔧 Customization

### Thêm fields mới

1. Cập nhật schema.json trong Strapi
2. Cập nhật types trong vnt-web/src/types/
3. Cập nhật adapters và helpers
4. Cập nhật form components

### Thay đổi validation

- Sửa trong actions files: `src/actions/airports.ts` và `src/actions/airlines.ts`
- Cập nhật form validation trong FormModal components

### Styling

- Components sử dụng Tailwind CSS
- Có thể customize trong các file component tương ứng

## 📝 API Endpoints

### Airports

- `GET /api/airports` - Lấy danh sách sân bay
- `GET /api/airports/:id` - Lấy chi tiết sân bay
- `POST /api/airports` - Tạo sân bay mới
- `PUT /api/airports/:id` - Cập nhật sân bay
- `DELETE /api/airports/:id` - Xóa sân bay

### Airlines

- `GET /api/airlines` - Lấy danh sách hãng bay
- `GET /api/airlines/:id` - Lấy chi tiết hãng bay
- `POST /api/airlines` - Tạo hãng bay mới
- `PUT /api/airlines/:id` - Cập nhật hãng bay
- `DELETE /api/airlines/:id` - Xóa hãng bay

---

✅ **Hoàn thành**: Đã tạo thành công cả 2 collections Airports và Airlines với đầy đủ tính năng CRUD, filtering, search và pagination.
