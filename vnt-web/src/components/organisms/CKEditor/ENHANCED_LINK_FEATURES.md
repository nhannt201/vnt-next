# CKEditor Enhanced Link Features

## Thay đổi đã thực hiện

### 1. Thêm CSS Styles cho Links

#### Trong `ckeditor-custom.css`:
- Thêm styling cho links với màu xanh dương (#3b82f6)
- Hover effects với underline thicker
- Visited links với màu tím
- External links có icon mũi tên (↗)
- Special styling cho nofollow links
- Links trong contexts khác nhau (headings, blockquote, tables)

#### Trong `ckeditor-public.css`:
- Tương tự như custom.css nhưng cho public pages
- Đảm bảo consistency giữa admin và public views

### 2. Enhanced Link Plugin

#### `EnhancedLinkPlugin.js`:
- Plugin đơn giản để enable decorators config
- Tự động load sau Link plugin
- Hỗ trợ cho link decorators configuration

#### CKEditor Configuration Updates:
```javascript
link: {
  addTargetToExternalLinks: true,
  defaultProtocol: 'https://',
  decorators: {
    isExternal: {
      mode: 'manual',
      label: 'Mở ở tab mới',
      attributes: {
        target: '_blank',
        rel: 'noopener noreferrer'
      }
    },
    isNofollow: {
      mode: 'manual',
      label: 'No Follow',
      attributes: {
        rel: 'nofollow'
      }
    }
  }
}
```

### 3. HTML Support Enhancement
- Thêm hỗ trợ đầy đủ cho rel attributes trên thẻ `<a>`
- Cho phép các attributes: href, target, rel, title

## Cách sử dụng

### Trong CKEditor:
1. Chọn text và nhấn nút Link
2. Nhập URL
3. Sử dụng checkbox để chọn:
   - "Mở ở tab mới" - thêm target="_blank" và rel="noopener noreferrer"
   - "No Follow" - thêm rel="nofollow"

### Kết quả HTML:
```html
<!-- Link thường -->
<a href="https://example.com">Link text</a>

<!-- External link với target và noopener/noreferrer -->
<a href="https://example.com" target="_blank" rel="noopener noreferrer">External link</a>

<!-- No follow link -->
<a href="https://example.com" rel="nofollow">No follow link</a>

<!-- Kết hợp cả hai -->
<a href="https://example.com" target="_blank" rel="nofollow noopener noreferrer">Combined</a>
```

## CSS Classes và Styling

### Link States:
- `:link` - Màu xanh dương (#3b82f6)
- `:visited` - Màu tím (#7c3aed) 
- `:hover` - Màu xanh đậm hơn (#1d4ed8) với underline dày hơn
- `:active` - Màu xanh rất đậm (#1e40af)

### Special Links:
- `a[target="_blank"]::after` - Icon mũi tên cho external links
- `a[rel*="nofollow"]` - Opacity 0.9 để phân biệt

### Context Styling:
- Links trong headings kế thừa font-weight
- Links trong blockquote có màu xanh nhạt hơn
- Links trong tables có word-break: break-all

## Lưu ý kỹ thuật

1. **Plugin Load Order**: EnhancedLinkPlugin được load sau Link plugin thông qua `requires` property
2. **CSS Specificity**: Sử dụng `!important` trong admin styles để override CKEditor defaults
3. **Public vs Admin**: Public styles không dùng `!important` để tránh conflicts
4. **Z-index Management**: Link form có z-index thấp hơn modals để tránh overlap
5. **Responsive**: Styles được optimize cho mobile devices

## SEO Benefits

1. **rel="nofollow"**: Báo cho search engines không follow link
2. **rel="noreferrer"**: Không gửi referrer header khi navigate
3. **rel="noopener"**: Bảo mật khi mở tab mới
4. **External link indicators**: UX tốt hơn cho users
