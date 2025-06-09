# Strapi CMS Guide - Collection Types Setup

This guide provides comprehensive instructions for creating and managing collection types in Strapi CMS for the VNT Next project.

## 📋 Table of Contents

1. [Overview](#overview)
2. [Creating Collection Types](#creating-collection-types)
3. [Country Collection Example](#country-collection-example)
4. [Field Types Reference](#field-types-reference)
5. [API Configuration](#api-configuration)
6. [TypeScript Integration](#typescript-integration)
7. [Best Practices](#best-practices)

## 🎯 Overview

Strapi is our headless CMS that provides content management capabilities. Collection types are the data structures that define how content is stored and organized.

### Key Concepts:

- **Collection Types**: Reusable content structures (e.g., Countries, Cities, Airlines)
- **Single Types**: Unique content pieces (e.g., Homepage settings, Contact info)
- **Components**: Reusable field groups
- **Dynamic Zones**: Flexible content areas

## 🏗️ Creating Collection Types

### Step 1: Access Content-Types Builder

1. Start Strapi server: `npm run develop` in `vnt-strapi` folder
2. Open Strapi Admin Panel: `http://localhost:1337/admin`
3. Navigate to **Content-Types Builder** in the left sidebar
4. Click **"Create new collection type"**

### Step 2: Basic Configuration

1. **Display name**: Human-readable name (e.g., "Country")
2. **API ID (Singular)**: API endpoint name (e.g., "country")
3. **API ID (Plural)**: Collection endpoint (e.g., "countries")

## 🌍 Country Collection Example

Based on our `vnt-web/src/types/country.ts`, here's how to create the Country collection:

### Collection Setup

```
Display name: Country
API ID (Singular): country
API ID (Plural): countries
```

### Field Configuration

#### 1. Name Field

```
Field name: name
Type: Text
Advanced settings:
  ✅ Required field
  ✅ Unique field
  📝 Default value: (empty)
  📏 Min length: 2
  📏 Max length: 100
```

#### 2. Code Field (ISO Country Code)

```
Field name: code
Type: Text
Advanced settings:
  ✅ Required field
  ✅ Unique field
  📝 Default value: (empty)
  📏 Min length: 2
  📏 Max length: 2
  🔤 Regex pattern: ^[A-Z]{2}$
```

#### 3. Continent Field

```
Field name: continent
Type: Enumeration
Values:
  - asia (Châu Á)
  - europe (Châu Âu)
  - north_america (Bắc Mỹ)
  - south_america (Nam Mỹ)
  - africa (Châu Phi)
  - oceania (Châu Đại Dương)
  - antarctica (Châu Nam Cực)
Advanced settings:
  ✅ Required field
  📝 Default value: asia
```

#### 4. Active Status Field

```
Field name: is_active
Type: Boolean
Advanced settings:
  ✅ Required field
  📝 Default value: true
```

#### 5. Description Field (Optional)

```
Field name: description
Type: Rich Text
Advanced settings:
  ❌ Required field
  📝 Default value: (empty)
```

#### 6. Images Field (Media Relation)

```
Field name: images
Type: Media
Configuration:
  📁 Type of media: Images and files
  ✅ Allow multiple attachments
  📊 Maximum files: 3
Advanced settings:
  ❌ Required field
  📝 Default value: (empty)
```

**Note**: This field creates a relationship with the Media Library, allowing countries to have multiple images (up to 3). The frontend uses the MediaSelectionModal component to manage image selection.

### API Endpoints Generated

After creating the collection, Strapi automatically generates these endpoints:

```
GET    /api/countries           # List all countries
GET    /api/countries/:id       # Get specific country
POST   /api/countries           # Create new country
PUT    /api/countries/:id       # Update country
DELETE /api/countries/:id       # Delete country
```

## 📚 Field Types Reference

### Text Fields

- **Text**: Short text (≤ 255 characters)
- **Long Text**: Extended text content
- **Rich Text**: WYSIWYG editor with formatting

### Number Fields

- **Number**: Integer or decimal values
- **Big Integer**: Large numbers (64-bit)

### Date & Time

- **Date**: Date picker
- **DateTime**: Date and time picker
- **Time**: Time picker only

### Boolean & Selection

- **Boolean**: True/false checkbox
- **Enumeration**: Predefined list of values
- **JSON**: Free-form JSON data

### Media & Relations

- **Media**: File uploads (images, documents, videos)
  - Single media: One file per field
  - Multiple media: Array of files (set maximum limit)
  - File types: Images, Videos, Documents, or All
- **Relation**: Links to other collection types
- **Component**: Reusable field groups
- **Dynamic Zone**: Flexible content blocks

#### Media Field Configuration Options

```
Type of media:
  📸 Images only (.jpg, .png, .gif, .webp)
  🎥 Videos only (.mp4, .avi, .mov)
  📄 Files only (.pdf, .doc, .txt)
  📁 Images and files (most common)

Multiple attachments:
  ✅ Allow multiple files
  ❌ Single file only

Maximum files: (when multiple is enabled)
  Enter number: 1-10 recommended
```

**Frontend Integration**:

- Use `MediaSelectionModal` component for file selection
- Files are stored in Strapi's Media Library
- API returns full media objects with URLs and metadata

## ⚙️ API Configuration

### Permissions Setup

1. Go to **Settings** → **Users & Permissions Plugin** → **Roles**
2. Select **Public** role
3. Configure permissions for each collection:

```
Countries Collection:
  ✅ find (List countries)
  ✅ findOne (Get single country)
  ❌ create (Admin only)
  ❌ update (Admin only)
  ❌ delete (Admin only)
```

### Population & Filtering

Enable these settings in **Settings** → **Collection Types** → **Countries**:

```
API Configuration:
  ✅ Enable filters
  ✅ Enable sorting
  ✅ Enable pagination
  ✅ Enable population
```

## 🔧 TypeScript Integration

### 1. Generate Types

After creating collections, generate TypeScript types:

```bash
# In vnt-strapi folder
npm run strapi ts:generate-types
```

### 2. Frontend Types Structure

Create corresponding types in `vnt-web/src/types/[collection].ts`:

```typescript
// vnt-web/src/types/country.ts
import type { ContinentValue } from "@/constants/continents";
import type {
  Document,
  DocumentResponse,
  DocumentResponseCollection,
} from "./strapi";

// Strapi Document interface
export interface CountryDocument extends Document {
  name: string;
  code: string;
  continent: ContinentValue;
  is_active: boolean;
  description?: string;
}

// API Response types
export type CountryListResponse = DocumentResponseCollection<CountryDocument>;
export type CountryResponse = DocumentResponse<CountryDocument>;

// Form data interfaces
export interface CreateCountryData {
  name: string;
  code: string;
  continent: ContinentValue;
  is_active?: boolean;
  description?: string;
}

export type UpdateCountryData = Partial<CreateCountryData>;

// Query interfaces
export interface CountryFilters {
  continent?: ContinentValue;
  is_active?: boolean;
  search?: string;
}

export interface CountryQueryParams {
  page?: number;
  pageSize?: number;
  sort?: string;
  filters?: CountryFilters;
}
```

### 3. Template Types (Optional)

For component-specific interfaces, create template types:

```typescript
// vnt-web/src/types/countryTemplate.ts
import type { ContinentValue } from "@/constants/continents";

// Template-specific interfaces (different naming conventions)
export interface Country {
  id: string;
  name: string;
  code: string;
  continent: ContinentValue;
  description?: string;
  status: "active" | "inactive"; // Maps to is_active
}

export interface CreateCountryDto {
  name: string;
  code: string;
  continent: ContinentValue;
  description?: string;
  status: "active" | "inactive";
}

export interface UpdateCountryDto {
  id?: string;
  name?: string;
  code?: string;
  continent?: ContinentValue;
  description?: string;
  status?: "active" | "inactive";
}
```

## 🛠️ Best Practices

### Naming Conventions

1. **Collection Names**: Use singular form (Country, not Countries)
2. **API IDs**: Use lowercase with underscores (country_type)
3. **Field Names**: Use snake_case (is_active, created_at)
4. **TypeScript Types**: Use PascalCase (CountryDocument)

### Field Configuration

1. **Always set required fields** for essential data
2. **Use unique constraints** for identifiers (code, slug)
3. **Set appropriate validations** (regex, min/max length)
4. **Provide default values** where applicable
5. **Use enumerations** for predefined lists

### Security

1. **Limit public permissions** to read-only operations
2. **Use authenticated routes** for admin operations
3. **Validate input data** on both frontend and backend
4. **Sanitize rich text content** to prevent XSS

### Performance

1. **Enable pagination** for large datasets
2. **Use sparse fields** when fetching data
3. **Implement proper indexing** for frequently queried fields
4. **Cache frequently accessed data**

### Documentation

1. **Document field purposes** in descriptions
2. **Maintain type definitions** in sync with Strapi schema
3. **Create adapters** when frontend types differ from backend
4. **Version control** schema changes

## 🔄 Common Operations

### Creating a New Collection Type

```bash
# 1. Design the data structure
# 2. Create collection in Strapi admin
# 3. Configure fields and validations
# 4. Set up permissions
# 5. Generate TypeScript types
# 6. Create frontend types
# 7. Implement API actions
# 8. Create UI components
```

### Adding Relations

```
Field name: category
Type: Relation
Relation type: Many-to-One
Target collection: Category
```

### Adding Components

```
Field name: address
Type: Component
Component: Shared.Address (reusable)
Repeatable: No
```

### Media Fields

```
Field name: featured_image
Type: Media
Multiple: No
Allowed types: Images only
```

### Media Relation Fields (Countries & Provinces)

Both Countries and Provinces collections include media relation fields for image management:

#### Countries Collection - Images Field

```json
{
  "images": {
    "type": "media",
    "multiple": true,
    "allowedTypes": ["images", "files"]
  }
}
```

#### Provinces Collection - Images Field

```json
{
  "images": {
    "type": "media",
    "multiple": true,
    "allowedTypes": ["images", "files"]
  }
}
```

**Key Features:**

- **Multiple**: `true` - Allows up to 3 images per record (enforced in frontend)
- **Allowed Types**: Both images and files are supported
- **Frontend Integration**: Uses MediaSelectionModal component for image selection
- **Display**: Images are shown as thumbnails in admin tables
- **API Population**: Images are populated with fields: `['name', 'alternativeText', 'url', 'width', 'height']`

**Frontend Type Integration:**

```typescript
// In country.ts and province.ts types
export interface CountryDocument extends Document {
  // ...other fields...
  images?: MediaFile[];
}

// In DTO interfaces
export interface CreateCountryDto {
  // ...other fields...
  images?: number[]; // Array of media file IDs
}
```

**Usage Example:**

- Admin can select up to 3 images when creating/editing countries or provinces
- Images are displayed as small thumbnails in the admin tables
- Images are properly populated from Strapi API with all necessary metadata

## 🚀 Next Steps

1. Create your collection types following this guide
2. Generate and sync TypeScript types
3. Implement API actions in `vnt-web/src/actions/`
4. Create UI components in `vnt-web/src/components/`
5. Test CRUD operations thoroughly

## 📞 Support

If you encounter issues:

1. Check Strapi logs in the terminal
2. Verify permissions configuration
3. Ensure TypeScript types are up to date
4. Consult the [Strapi documentation](https://docs.strapi.io/)
