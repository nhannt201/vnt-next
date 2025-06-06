# API Integration Guide

Complete guide for integrating with Strapi CMS and implementing server actions in the VNT Next project.

## 📋 Table of Contents

1. [Overview](#overview)
2. [Server Actions Pattern](#server-actions-pattern)
3. [API Client Setup](#api-client-setup)
4. [CRUD Operations](#crud-operations)
5. [Type Safety](#type-safety)
6. [Error Handling](#error-handling)
7. [Authentication](#authentication)
8. [Best Practices](#best-practices)

## 🎯 Overview

The VNT Next project uses a modern API integration pattern combining:

- **Next.js Server Actions** for secure server-side operations
- **Strapi CMS** as the headless backend
- **TypeScript** for complete type safety
- **Adapter Pattern** for data transformation

### Architecture Flow

```
UI Components → Server Actions → Strapi Client → Strapi API → Database
             ←                 ←               ←             ←
```

## ⚡ Server Actions Pattern

Server Actions provide a secure way to perform server-side operations with automatic client-server communication.

### Basic Server Action Structure

```typescript
// src/actions/countries.ts
"use server";

import { revalidatePath } from "next/cache";
import { strapiClient } from "@/lib/strapiClient";
import type {
  CreateCountryData,
  UpdateCountryData,
  CountryListResponse,
} from "@/types/country";

export async function getCountries() {
  try {
    const response = await strapiClient.get<CountryListResponse>("/countries", {
      params: {
        populate: "*",
        sort: "name:asc",
      },
    });

    return { success: true, data: response.data.data };
  } catch (error) {
    console.error("Error fetching countries:", error);
    return { success: false, error: "Failed to fetch countries" };
  }
}

export async function createCountry(data: CreateCountryData) {
  try {
    const response = await strapiClient.post("/countries", {
      data: data,
    });

    revalidatePath("/admin/countries");
    return { success: true, data: response.data.data };
  } catch (error) {
    console.error("Error creating country:", error);
    return { success: false, error: "Failed to create country" };
  }
}
```

### Server Action Benefits

- **Security**: Server-side execution prevents client-side API exposure
- **Performance**: Reduced client bundle size
- **SEO**: Server-side rendering with fresh data
- **Caching**: Automatic Next.js caching and revalidation

## 🔌 API Client Setup

### Strapi Client Configuration

```typescript
// src/lib/strapiClient.ts
import axios from "axios";

const strapiClient = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_STRAPI_URL}/api`,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor for authentication
strapiClient.interceptors.request.use(
  (config) => {
    const token = process.env.STRAPI_API_TOKEN;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
strapiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("Strapi API Error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export { strapiClient };
```

### Environment Configuration

```env
# .env.local
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
STRAPI_API_TOKEN=your-api-token-here
```

## 🔄 CRUD Operations

### Complete CRUD Implementation

```typescript
// src/actions/countries.ts
"use server";

import { revalidatePath } from "next/cache";
import { strapiClient } from "@/lib/strapiClient";
import type {
  CreateCountryData,
  UpdateCountryData,
  CountryListResponse,
  CountryResponse,
} from "@/types/country";

// CREATE
export async function createCountry(data: CreateCountryData) {
  try {
    const response = await strapiClient.post<CountryResponse>("/countries", {
      data: data,
    });

    revalidatePath("/admin/countries");
    return {
      success: true,
      data: response.data.data,
      message: "Country created successfully",
    };
  } catch (error: any) {
    const errorMessage =
      error.response?.data?.error?.message || "Failed to create country";
    return {
      success: false,
      error: errorMessage,
    };
  }
}

// READ (List)
export async function getCountries(params?: {
  page?: number;
  pageSize?: number;
  sort?: string;
  filters?: any;
}) {
  try {
    const queryParams = {
      populate: "*",
      pagination: {
        page: params?.page || 1,
        pageSize: params?.pageSize || 25,
      },
      sort: params?.sort || "name:asc",
      filters: params?.filters || {},
    };

    const response = await strapiClient.get<CountryListResponse>("/countries", {
      params: queryParams,
    });

    return {
      success: true,
      data: response.data.data,
      meta: response.data.meta,
    };
  } catch (error: any) {
    return {
      success: false,
      error: "Failed to fetch countries",
    };
  }
}

// READ (Single)
export async function getCountry(id: string) {
  try {
    const response = await strapiClient.get<CountryResponse>(
      `/countries/${id}`,
      {
        params: { populate: "*" },
      }
    );

    return {
      success: true,
      data: response.data.data,
    };
  } catch (error: any) {
    return {
      success: false,
      error: "Country not found",
    };
  }
}

// UPDATE
export async function updateCountry(id: string, data: UpdateCountryData) {
  try {
    const response = await strapiClient.put<CountryResponse>(
      `/countries/${id}`,
      {
        data: data,
      }
    );

    revalidatePath("/admin/countries");
    revalidatePath(`/admin/countries/${id}`);
    return {
      success: true,
      data: response.data.data,
      message: "Country updated successfully",
    };
  } catch (error: any) {
    const errorMessage =
      error.response?.data?.error?.message || "Failed to update country";
    return {
      success: false,
      error: errorMessage,
    };
  }
}

// DELETE
export async function deleteCountry(id: string) {
  try {
    await strapiClient.delete(`/countries/${id}`);

    revalidatePath("/admin/countries");
    return {
      success: true,
      message: "Country deleted successfully",
    };
  } catch (error: any) {
    const errorMessage =
      error.response?.data?.error?.message || "Failed to delete country";
    return {
      success: false,
      error: errorMessage,
    };
  }
}

// BULK OPERATIONS
export async function bulkDeleteCountries(ids: string[]) {
  try {
    await Promise.all(ids.map((id) => strapiClient.delete(`/countries/${id}`)));

    revalidatePath("/admin/countries");
    return {
      success: true,
      message: `${ids.length} countries deleted successfully`,
    };
  } catch (error: any) {
    return {
      success: false,
      error: "Failed to delete countries",
    };
  }
}
```

### Advanced Query Operations

```typescript
// Advanced filtering and searching
export async function searchCountries(query: {
  search?: string;
  continent?: string;
  isActive?: boolean;
  page?: number;
  pageSize?: number;
}) {
  try {
    const filters: any = {};

    // Text search across multiple fields
    if (query.search) {
      filters.$or = [
        { name: { $containsi: query.search } },
        { code: { $containsi: query.search } },
      ];
    }

    // Exact match filters
    if (query.continent) {
      filters.continent = { $eq: query.continent };
    }

    if (query.isActive !== undefined) {
      filters.is_active = { $eq: query.isActive };
    }

    const response = await strapiClient.get<CountryListResponse>("/countries", {
      params: {
        filters,
        populate: "*",
        pagination: {
          page: query.page || 1,
          pageSize: query.pageSize || 25,
        },
        sort: "name:asc",
      },
    });

    return {
      success: true,
      data: response.data.data,
      meta: response.data.meta,
    };
  } catch (error) {
    return {
      success: false,
      error: "Search failed",
    };
  }
}
```

## 🛡️ Type Safety

### Strapi Base Types

```typescript
// src/types/strapi.ts
export interface StrapiMeta {
  pagination: {
    page: number;
    pageSize: number;
    pageCount: number;
    total: number;
  };
}

export interface Document {
  id: string;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
}

export interface DocumentResponse<T> {
  data: T;
  meta: Record<string, any>;
}

export interface DocumentResponseCollection<T> {
  data: T[];
  meta: StrapiMeta;
}
```

### Collection-Specific Types

```typescript
// src/types/country.ts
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

// Input data types
export interface CreateCountryData {
  name: string;
  code: string;
  continent: ContinentValue;
  is_active?: boolean;
  description?: string;
}

export type UpdateCountryData = Partial<CreateCountryData>;
```

### Type Adapters

When frontend types differ from backend types:

```typescript
// src/utils/countryAdapters.ts
import type { CountryDocument } from "@/types/country";
import type {
  Country,
  CreateCountryDto,
  UpdateCountryDto,
} from "@/types/countryTemplate";

// Convert Strapi document to frontend type
export function adaptCountryDocumentToCountry(doc: CountryDocument): Country {
  return {
    id: doc.id,
    name: doc.name,
    code: doc.code,
    continent: doc.continent,
    description: doc.description,
    status: doc.is_active ? "active" : "inactive", // Transform boolean to string
  };
}

// Convert frontend create DTO to Strapi format
export function adaptCreateCountryDto(
  dto: CreateCountryDto
): CreateCountryData {
  return {
    name: dto.name,
    code: dto.code,
    continent: dto.continent,
    description: dto.description,
    is_active: dto.status === "active", // Transform string to boolean
  };
}

// Convert frontend update DTO to Strapi format
export function adaptUpdateCountryDto(
  dto: UpdateCountryDto
): UpdateCountryData {
  const data: UpdateCountryData = {};

  if (dto.name !== undefined) data.name = dto.name;
  if (dto.code !== undefined) data.code = dto.code;
  if (dto.continent !== undefined) data.continent = dto.continent;
  if (dto.description !== undefined) data.description = dto.description;
  if (dto.status !== undefined) data.is_active = dto.status === "active";

  return data;
}
```

## 🚨 Error Handling

### Structured Error Responses

```typescript
// src/types/api.ts
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  meta?: any;
}

export interface ApiError {
  message: string;
  details?: any;
  status?: number;
}
```

### Error Handling in Server Actions

```typescript
// Enhanced error handling
export async function createCountry(
  data: CreateCountryData
): Promise<ApiResponse<CountryDocument>> {
  try {
    // Validation
    if (!data.name?.trim()) {
      return {
        success: false,
        error: "Country name is required",
      };
    }

    if (!data.code?.trim() || data.code.length !== 2) {
      return {
        success: false,
        error: "Country code must be 2 characters",
      };
    }

    const response = await strapiClient.post<CountryResponse>("/countries", {
      data: data,
    });

    revalidatePath("/admin/countries");
    return {
      success: true,
      data: response.data.data,
      message: "Country created successfully",
    };
  } catch (error: any) {
    // Handle specific Strapi errors
    if (error.response?.status === 400) {
      const details = error.response.data?.error?.details;
      if (details?.errors) {
        const fieldErrors = details.errors
          .map((err: any) => err.message)
          .join(", ");
        return { success: false, error: fieldErrors };
      }
    }

    if (error.response?.status === 409) {
      return { success: false, error: "Country with this code already exists" };
    }

    // Generic error
    return {
      success: false,
      error: error.response?.data?.error?.message || "Failed to create country",
    };
  }
}
```

### Client-Side Error Handling

```typescript
// In React components
const handleCreateCountry = async (data: CreateCountryDto) => {
  setIsLoading(true);
  try {
    const result = await createCountry(adaptCreateCountryDto(data));

    if (result.success) {
      toast.success(result.message || "Country created successfully");
      router.refresh(); // Refresh server components
    } else {
      toast.error(result.error || "Failed to create country");
    }
  } catch (error) {
    console.error("Client error:", error);
    toast.error("An unexpected error occurred");
  } finally {
    setIsLoading(false);
  }
};
```

## 🔐 Authentication

### JWT Token Management

```typescript
// src/lib/auth.ts
export async function getAuthToken() {
  // In production, get from secure storage
  return process.env.STRAPI_API_TOKEN;
}

// Enhanced client with dynamic auth
const strapiClient = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_STRAPI_URL}/api`,
});

strapiClient.interceptors.request.use(async (config) => {
  const token = await getAuthToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

### User Authentication Actions

```typescript
// src/actions/auth.ts
"use server";

import { cookies } from "next/headers";
import { strapiClient } from "@/lib/strapiClient";

export async function login(email: string, password: string) {
  try {
    const response = await strapiClient.post("/auth/local", {
      identifier: email,
      password: password,
    });

    const { jwt, user } = response.data;

    // Set secure HTTP-only cookie
    cookies().set("auth-token", jwt, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return { success: true, user };
  } catch (error: any) {
    return {
      success: false,
      error: "Invalid credentials",
    };
  }
}

export async function logout() {
  cookies().delete("auth-token");
  return { success: true };
}
```

## 📋 Best Practices

### 1. Server Action Organization

```
src/actions/
├── auth.ts              # Authentication operations
├── countries.ts         # Country CRUD
├── cities.ts           # City CRUD
├── flights.ts          # Flight operations
└── index.ts            # Re-export all actions
```

### 2. Consistent Response Format

```typescript
// Always return consistent structure
export async function apiAction(): Promise<ApiResponse<DataType>> {
  try {
    // ... operation
    return { success: true, data: result };
  } catch (error) {
    return { success: false, error: "Error message" };
  }
}
```

### 3. Revalidation Strategy

```typescript
// Strategic cache revalidation
export async function updateCountry(id: string, data: UpdateCountryData) {
  // ... update logic

  // Revalidate specific paths
  revalidatePath("/admin/countries");
  revalidatePath(`/admin/countries/${id}`);
  revalidatePath("/api/countries"); // If using API routes

  return result;
}
```

### 4. Type Safety Best Practices

- Always define return types for server actions
- Use adapters when frontend/backend types differ
- Validate input data before API calls
- Handle all possible error scenarios

### 5. Performance Optimization

```typescript
// Implement caching for frequently accessed data
import { unstable_cache } from "next/cache";

export const getCachedCountries = unstable_cache(
  async () => {
    const result = await getCountries();
    return result.data || [];
  },
  ["countries"],
  { revalidate: 300 } // 5 minutes
);
```

### 6. Testing Server Actions

```typescript
// __tests__/actions/countries.test.ts
import { createCountry } from "@/actions/countries";

describe("Country Actions", () => {
  it("should create country with valid data", async () => {
    const result = await createCountry({
      name: "Test Country",
      code: "TC",
      continent: "asia",
      is_active: true,
    });

    expect(result.success).toBe(true);
    expect(result.data).toBeDefined();
  });

  it("should handle validation errors", async () => {
    const result = await createCountry({
      name: "",
      code: "TC",
      continent: "asia",
    });

    expect(result.success).toBe(false);
    expect(result.error).toContain("name is required");
  });
});
```

This guide provides a complete foundation for API integration in the VNT Next project, ensuring type safety, proper error handling, and maintainable code structure.
