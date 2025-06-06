# Project Structure Guide

Comprehensive overview of the VNT Next project architecture and organization.

## 📁 Root Structure

```
vnt-next/
├── docs/                    # 📚 Project documentation
├── vnt-strapi/             # 🚀 Strapi CMS backend
└── vnt-web/                # 🌐 Next.js frontend application
```

## 🚀 Strapi Backend (`vnt-strapi/`)

### Core Structure

```
vnt-strapi/
├── config/                 # ⚙️ Strapi configuration
│   ├── admin.ts            # Admin panel settings
│   ├── api.ts              # API configuration
│   ├── database.ts         # Database connection
│   ├── middlewares.ts      # Middleware stack
│   ├── plugins.ts          # Plugin configuration
│   └── server.ts           # Server settings
├── database/               # 🗄️ Database files
│   ├── init/               # Initial data seeds
│   └── migrations/         # Database migrations
├── public/                 # 📁 Public assets
│   ├── robots.txt          # SEO robots file
│   └── uploads/            # User uploaded files
├── scripts/                # 🔧 Utility scripts
│   ├── mysql-dev.js        # MySQL development setup
│   ├── mysql-dev.ps1       # PowerShell version
│   └── mysql-dev.sh        # Bash version
├── src/                    # 📦 Source code
│   ├── index.ts            # Application entry point
│   ├── admin/              # Admin panel customization
│   ├── api/                # API routes and controllers
│   └── extensions/         # Strapi extensions
├── types/                  # 🏷️ TypeScript definitions
│   └── generated/          # Auto-generated types
├── docker-compose.yml      # 🐳 Production Docker setup
├── docker-compose.dev.yml  # 🐳 Development Docker setup
└── Dockerfile              # 🐳 Container definition
```

### API Structure

```
src/api/
├── [collection-name]/      # Collection type folders
│   ├── content-types/      # Content type definitions
│   │   └── [collection-name]/
│   │       └── schema.json # Schema definition
│   ├── controllers/        # Business logic
│   │   └── [collection-name].ts
│   ├── routes/            # Route definitions
│   │   └── [collection-name].ts
│   └── services/          # Service layer
│       └── [collection-name].ts
```

### Example: Countries API

```
src/api/country/
├── content-types/country/
│   └── schema.json         # Country schema definition
├── controllers/
│   └── country.ts          # Country business logic
├── routes/
│   └── country.ts          # Country API routes
└── services/
    └── country.ts          # Country data services
```

## 🌐 Next.js Frontend (`vnt-web/`)

### Core Structure

```
vnt-web/
├── public/                 # 📁 Static assets
│   ├── images/             # Image assets
│   ├── icons/              # Icon files
│   └── favicon files       # Browser icons
├── src/                    # 📦 Source code
│   ├── middleware.ts       # Next.js middleware
│   ├── actions/            # Server actions
│   ├── app/                # App Router structure
│   ├── components/         # React components
│   ├── constants/          # Application constants
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility libraries
│   ├── types/              # TypeScript definitions
│   └── utils/              # Utility functions
├── eslint.config.mjs       # ESLint configuration
├── next.config.ts          # Next.js configuration
├── postcss.config.mjs      # PostCSS configuration
└── tsconfig.json           # TypeScript configuration
```

### App Router Structure

```
src/app/
├── globals.css             # Global styles
├── robots.txt/             # SEO robots route
├── (admin)/                # Admin route group
│   └── admin/              # Admin pages
│       ├── countries/      # Countries management
│       ├── cities/         # Cities management
│       └── [other-admin]/  # Other admin sections
├── (client)/               # Client route group
│   ├── booking/            # Booking pages
│   ├── flights/            # Flight search
│   └── [other-client]/     # Other client pages
└── api/                    # API routes
    └── [endpoint]/         # API endpoints
```

### Component Architecture

```
src/components/
├── atoms/                  # 🧪 Basic building blocks
│   ├── Button/
│   ├── Input/
│   ├── Modal/
│   └── [other-atoms]/
├── molecules/              # 🧬 Component combinations
│   ├── SearchForm/
│   ├── FlightCard/
│   └── [other-molecules]/
├── organisms/              # 🦠 Complex components
│   ├── Header/
│   ├── Footer/
│   ├── FlightList/
│   └── [other-organisms]/
├── templates/              # 📄 Page layouts
│   ├── AdminBaseTemplate/
│   ├── AdminCountriesTemplate/
│   ├── ClientBaseTemplate/
│   └── [other-templates]/
├── base/                   # 🏗️ Base components
└── form/                   # 📝 Form components
```

### Component Design Principles

#### Atoms (Basic Elements)

- Single responsibility
- No dependencies on other components
- Highly reusable
- Examples: Button, Input, Icon, Label

```typescript
// Example: Button atom
interface ButtonProps {
  variant: "primary" | "secondary" | "outline";
  size: "sm" | "md" | "lg";
  children: React.ReactNode;
  onClick?: () => void;
}
```

#### Molecules (Component Groups)

- Combine multiple atoms
- Single specific function
- Examples: SearchForm, UserCard, NavItem

```typescript
// Example: SearchForm molecule
interface SearchFormProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  isLoading?: boolean;
}
```

#### Organisms (Complex Sections)

- Combine molecules and atoms
- Represent major page sections
- Examples: Header, ProductList, Sidebar

```typescript
// Example: Header organism
interface HeaderProps {
  user?: User;
  navigation: NavItem[];
  onLogout?: () => void;
}
```

#### Templates (Page Layouts)

- Define page structure
- Combine organisms
- Handle data fetching and state management

```typescript
// Example: AdminCountriesTemplate
interface AdminCountriesTemplateProps {
  initialCountries: Country[];
  onCreateCountry: (data: CreateCountryDto) => Promise<Country>;
  onUpdateCountry: (id: string, data: UpdateCountryDto) => Promise<Country>;
  onDeleteCountry: (id: string) => Promise<void>;
}
```

### Server Actions Structure

```
src/actions/
├── auth.ts                 # Authentication actions
├── countries.ts            # Country CRUD operations
├── cities.ts               # City management
├── flights.ts              # Flight operations
└── [other-actions].ts      # Other server actions
```

### Type Definitions

```
src/types/
├── auth.ts                 # Authentication types
├── country.ts              # Country Strapi types
├── countryTemplate.ts      # Country template types
├── strapi.ts               # Base Strapi types
└── [other-types].ts        # Other type definitions
```

### Utility Functions

```
src/utils/
├── cn.ts                   # Class name utility
├── countryAdapters.ts      # Data transformation
├── flightParams.ts         # Flight parameter handling
├── metadata.ts             # SEO metadata helpers
└── [other-utils].ts        # Other utilities
```

## 🔧 Configuration Files

### TypeScript Configuration

#### Root `tsconfig.json`

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

#### Path Aliases

- `@/` → `src/`
- `@/components/*` → `src/components/*`
- `@/types/*` → `src/types/*`
- `@/utils/*` → `src/utils/*`

### ESLint Configuration

```javascript
// eslint.config.mjs
export default [
  {
    rules: {
      "prefer-const": "error",
      "@typescript-eslint/no-unused-vars": "error",
      "react/jsx-uses-react": "off",
      "react/react-in-jsx-scope": "off",
    },
  },
];
```

### Next.js Configuration

```typescript
// next.config.ts
const nextConfig = {
  experimental: {
    serverActions: true,
  },
  images: {
    domains: ["localhost", "your-strapi-domain.com"],
  },
  env: {
    CUSTOM_KEY: process.env.CUSTOM_KEY,
  },
};
```

## 📋 Naming Conventions

### Files and Folders

- **Folders**: kebab-case (`admin-countries`)
- **Components**: PascalCase (`AdminCountriesTemplate`)
- **Files**: PascalCase for components, camelCase for utilities
- **API routes**: kebab-case (`api/user-profile`)

### Code Conventions

- **Variables**: camelCase (`userName`)
- **Constants**: UPPER_SNAKE_CASE (`API_BASE_URL`)
- **Types/Interfaces**: PascalCase (`UserProfile`)
- **Enums**: PascalCase (`UserStatus`)

### Component Structure

```typescript
// ComponentName.tsx
interface ComponentNameProps {
  // Props definition
}

const ComponentName: React.FC<ComponentNameProps> = ({
  prop1,
  prop2
}) => {
  // Component logic
  return (
    // JSX
  );
};

export default ComponentName;
```

## 🗂️ Data Flow Architecture

### Client-Server Communication

```
Frontend (Next.js) → Server Actions → Strapi API → Database
                 ←                 ←             ←
```

### State Management

1. **Server State**: Server Actions + React Query (optional)
2. **Client State**: React useState/useReducer
3. **Form State**: React Hook Form
4. **Global State**: React Context (when needed)

### Type Safety Flow

```
Database Schema → Strapi Types → Template Types → Component Props
                              ↓
                        API Actions ← Server Actions
```

## 🚀 Development Workflow

### Adding New Features

1. **Backend**: Create Strapi collection type
2. **Types**: Define TypeScript interfaces
3. **Actions**: Create server actions
4. **Components**: Build UI components
5. **Pages**: Integrate into app router
6. **Testing**: Add tests and documentation

### File Organization

```
Feature: User Management
├── Backend (vnt-strapi/)
│   └── src/api/user/
├── Types (vnt-web/)
│   ├── src/types/user.ts
│   └── src/types/userTemplate.ts
├── Actions (vnt-web/)
│   └── src/actions/users.ts
├── Components (vnt-web/)
│   └── src/components/templates/AdminUsersTemplate/
└── Pages (vnt-web/)
    └── src/app/(admin)/admin/users/
```

## 📚 Best Practices

### Component Organization

- Keep components small and focused
- Use composition over inheritance
- Implement proper prop drilling prevention
- Follow atomic design methodology

### Type Safety

- Always define proper TypeScript types
- Use strict type checking
- Avoid `any` types
- Create adapters for type mismatches

### Performance

- Use Next.js Image component for images
- Implement proper code splitting
- Use React.memo for expensive components
- Optimize bundle size with tree shaking

### Maintainability

- Follow consistent naming conventions
- Write self-documenting code
- Add proper error boundaries
- Implement comprehensive logging

This structure ensures scalability, maintainability, and developer productivity across the VNT Next project.
