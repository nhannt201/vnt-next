# Hướng dẫn thêm Collection mới - Tỉnh/Thành phố (Provinces)

## 📋 Mục lục

1. [Tổng quan](#tổng-quan)
2. [Tạo Collection Type trong Strapi](#tạo-collection-type-trong-strapi)
3. [Cấu hình Fields](#cấu-hình-fields)
4. [Thiết lập Permissions](#thiết-lập-permissions)
5. [Kiểm tra API](#kiểm-tra-api)
6. [Cấu trúc Frontend đã sẵn sàng](#cấu-trúc-frontend-đã-sẵn-sàng)

## 🎯 Tổng quan

Collection **Provinces** (Tỉnh/Thành phố) được thiết kế để quản lý các tỉnh/thành phố thuộc các quốc gia. Mỗi tỉnh/thành phố sẽ có quan hệ Many-to-One với quốc gia và thuộc về một châu lục cụ thể.

### Quan hệ dữ liệu:

```
Country (1) ←→ (n) Province
Province → Continent (enumeration)
```

## 🏗️ Tạo Collection Type trong Strapi

### Bước 1: Truy cập Content-Types Builder

1. Khởi động Strapi server: `npm run develop` trong thư mục `vnt-strapi`
2. Mở Strapi Admin Panel: `http://localhost:1337/admin`
3. Vào **Content-Types Builder** ở sidebar trái
4. Click **"Create new collection type"**

### Bước 2: Cấu hình cơ bản

```
Display name: Province
API ID (Singular): province
API ID (Plural): provinces
```

## 🔧 Cấu hình Fields

### 1. Name Field (Tên tỉnh/thành phố)

```
Field name: name
Type: Text
Advanced settings:
  ✅ Required field
  ✅ Unique field
  📝 Default value: (empty)
  🔤 Regex pattern: (empty)
  📏 Min length: 1
  📏 Max length: 100
```

### 2. Country Relation Field

```
Field name: country
Type: Relation
Relation type: Many Provinces to One Country
Target collection: Country
Advanced settings:
  ✅ Required field
```

### 3. Active Status Field

```
Field name: is_active
Type: Boolean
Advanced settings:
  ✅ Required field
  📝 Default value: true
```

### 4. Description Field (Tùy chọn)

```
Field name: description
Type: Rich Text
Advanced settings:
  ❌ Required field
  📝 Default value: (empty)
```

## ⚙️ Thiết lập Permissions

### Bước 1: Cấu hình Public Role

1. Vào **Settings** → **Users & Permissions Plugin** → **Roles**
2. Chọn **Public** role
3. Cấu hình permissions cho Province collection:

```
Province Collection:
  ✅ find (Danh sách tỉnh/thành phố)
  ✅ findOne (Chi tiết tỉnh/thành phố)
  ❌ create (Chỉ admin)
  ❌ update (Chỉ admin)
  ❌ delete (Chỉ admin)
```

### Bước 2: Cấu hình Authenticated Role

```
Province Collection:
  ✅ find (Danh sách tỉnh/thành phố)
  ✅ findOne (Chi tiết tỉnh/thành phố)
  ✅ create (Có thể tạo)
  ✅ update (Có thể cập nhật)
  ✅ delete (Có thể xóa)
```

## 🔄 Thiết lập API Configuration

### Bước 1: Enable các tính năng API

Vào **Settings** → **Collection Types** → **Province**:

```
API Configuration:
  ✅ Enable filters
  ✅ Enable sorting
  ✅ Enable pagination
  ✅ Enable population
```

### Bước 2: Configure Population

Đảm bảo relation `country` có thể được populate:

```
Population settings:
  country: ✅ Enabled
```

## 🧪 Kiểm tra API

### Các endpoint được tạo tự động:

```bash
GET    /api/provinces           # Danh sách tỉnh/thành phố
GET    /api/provinces/:id       # Chi tiết tỉnh/thành phố
POST   /api/provinces           # Tạo tỉnh/thành phố mới
PUT    /api/provinces/:id       # Cập nhật tỉnh/thành phố
DELETE /api/provinces/:id       # Xóa tỉnh/thành phố
```

### Test API bằng Postman hoặc curl:

```bash
# Lấy danh sách tỉnh/thành phố với country population
curl "http://localhost:1337/api/provinces?populate=country"

# Tìm kiếm theo quốc gia
curl "http://localhost:1337/api/provinces?filters[country][id][\$eq]=COUNTRY_ID&populate=country"

# Tạo tỉnh/thành phố mới
curl -X POST "http://localhost:1337/api/provinces" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "data": {
      "name": "Hà Nội",
      "country": "COUNTRY_DOCUMENT_ID",
      "is_active": true,
      "description": "Thủ đô của Việt Nam"
    }
  }'
```

## ✅ Cấu trúc Frontend đã sẵn sàng

Frontend đã được chuẩn bị sẵn với cấu trúc hoàn chỉnh:

### 📁 Types đã tạo:

- `src/types/province.ts` - Strapi API types
- `src/types/provinceTemplate.ts` - Template component types

### 🔧 Utils đã tạo:

- `src/utils/provinceAdapters.ts` - Chuyển đổi dữ liệu giữa API và Template
- `src/utils/provinceHelpers.ts` - Helper functions

### ⚡ Actions đã tạo:

- `src/actions/provinces.ts` - Server actions cho CRUD operations

### 🎨 Components đã tạo:

- `src/components/templates/AdminProvincesTemplate/` - Template chính
- `src/components/templates/AdminProvincesTemplate/ProvinceFormModal.tsx` - Form thêm/sửa
- `src/components/templates/AdminProvincesTemplate/ProvinceDeleteModal.tsx` - Xác nhận xóa
- `src/components/templates/AdminProvincesTemplate/ProvincesTable.tsx` - Bảng hiển thị

### 📄 Pages đã tạo:

- `src/app/(admin)/admin/provinces/page.tsx` - Trang quản lý tỉnh/thành phố

### 🧭 Navigation đã cập nhật:

- Đã thêm "Tỉnh/Thành phố" vào menu admin

## 🚀 Các bước tiếp theo

1. **Tạo Collection trong Strapi** theo hướng dẫn trên
2. **Thêm dữ liệu mẫu** để test
3. **Truy cập trang admin**: `http://localhost:3000/admin/provinces`
4. **Test các chức năng**: Thêm, sửa, xóa, tìm kiếm, phân trang

## 📝 Lưu ý quan trọng

### Ràng buộc dữ liệu:

- Tên tỉnh/thành phố (`name`) phải unique trong cùng một quốc gia
- Quan hệ với Country là bắt buộc

### Performance:

- Luôn populate `country` khi query để hiển thị thông tin quốc gia
- Sử dụng pagination cho danh sách lớn
- Index trên field `country` để tối ưu query

### Security:

- Chỉ authenticated users mới có thể thêm/sửa/xóa
- Public users chỉ có thể xem danh sách và chi tiết

## 🔍 Troubleshooting

### Lỗi thường gặp:

1. **"Relation not found"**: Đảm bảo Country collection đã tồn tại trước
2. **"Unique constraint"**: Kiểm tra name đã tồn tại trong cùng country chưa
3. **"Population failed"**: Kiểm tra permissions cho Country collection
4. **"Validation error"**: Kiểm tra required fields và data types

### Debug tips:

- Kiểm tra Strapi logs trong terminal
- Sử dụng browser dev tools để xem network requests
- Test API endpoint trực tiếp trước khi test frontend
