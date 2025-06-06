# Development Setup Guide

Complete guide for setting up the VNT Next development environment.

## 🛠️ Prerequisites

### Required Software

- **Node.js**: Version 18.x or higher
- **npm**: Version 8.x or higher
- **Docker**: Latest stable version
- **Docker Compose**: Latest version
- **Git**: Latest version

### Recommended Tools

- **VS Code**: With recommended extensions
- **Postman/Insomnia**: For API testing
- **MySQL Workbench**: For database management

## 🚀 Project Setup

### 1. Clone Repository

```bash
git clone <repository-url>
cd vnt-next
```

### 2. Setup Strapi Backend

```bash
# Navigate to Strapi directory
cd vnt-strapi

# Install dependencies
npm install

# Start MySQL with Docker
docker-compose up -d mysql

# Start Strapi in development mode
npm run develop
```

Strapi will be available at: `http://localhost:1337`

### 3. Setup Next.js Frontend

```bash
# Navigate to web directory
cd ../vnt-web

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will be available at: `http://localhost:3000`

## 🔧 Environment Configuration

### Strapi Environment Variables

Create `.env` in `vnt-strapi/`:

```env
# Database
DATABASE_CLIENT=mysql
DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_NAME=vnt_strapi
DATABASE_USERNAME=strapi_user
DATABASE_PASSWORD=strapi_password
DATABASE_SSL=false

# Strapi
HOST=0.0.0.0
PORT=1337
APP_KEYS="your-app-key-here"
API_TOKEN_SALT="your-api-token-salt"
ADMIN_JWT_SECRET="your-admin-jwt-secret"
TRANSFER_TOKEN_SALT="your-transfer-token-salt"
JWT_SECRET="your-jwt-secret"

# AWS S3 (Production)
AWS_ACCESS_KEY_ID=your-access-key
AWS_ACCESS_SECRET=your-secret-key
AWS_REGION=your-region
AWS_BUCKET=your-bucket
```

### Next.js Environment Variables

Create `.env.local` in `vnt-web/`:

```env
# Strapi API
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
STRAPI_API_TOKEN=your-strapi-api-token

# Application
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret

# External APIs
GOOGLE_MAPS_API_KEY=your-google-maps-key
PAYMENT_GATEWAY_KEY=your-payment-key
```

## 🐳 Docker Development

### Full Stack with Docker

```bash
# Start all services
docker-compose -f docker-compose.dev.yml up

# Stop all services
docker-compose -f docker-compose.dev.yml down

# Rebuild containers
docker-compose -f docker-compose.dev.yml up --build
```

### Individual Services

```bash
# MySQL only
docker-compose up mysql

# Strapi only
docker-compose up strapi

# All services
docker-compose up
```

## 📦 Package Management

### Installing Dependencies

```bash
# Add new dependency
npm install package-name

# Add dev dependency
npm install -D package-name

# Update all packages
npm update

# Audit and fix vulnerabilities
npm audit fix
```

### Useful Scripts

#### Strapi Scripts

```bash
npm run develop      # Development mode with auto-reload
npm run start        # Production mode
npm run build        # Build for production
npm run strapi       # Run Strapi CLI commands
```

#### Next.js Scripts

```bash
npm run dev          # Development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # TypeScript type checking
```

## 🔍 VS Code Configuration

### Recommended Extensions

```json
{
  "recommendations": [
    "bradlc.vscode-tailwindcss",
    "esbenp.prettier-vscode",
    "ms-vscode.vscode-typescript-next",
    "formulahendry.auto-rename-tag",
    "christian-kohler.path-intellisense",
    "ms-vscode.vscode-json",
    "yzhang.markdown-all-in-one"
  ]
}
```

### Workspace Settings

```json
{
  "typescript.preferences.includePackageJsonAutoImports": "on",
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "tailwindCSS.includeLanguages": {
    "typescript": "javascript",
    "typescriptreact": "javascript"
  }
}
```

## 🧪 Testing Setup

### Frontend Testing

```bash
# Install testing dependencies
npm install -D @testing-library/react @testing-library/jest-dom jest jest-environment-jsdom

# Run tests
npm run test

# Run tests with coverage
npm run test:coverage
```

### API Testing

```bash
# Test Strapi endpoints
curl http://localhost:1337/api/countries

# Test with authentication
curl -H "Authorization: Bearer your-token" http://localhost:1337/api/countries
```

## 🚨 Troubleshooting

### Common Issues

#### Port Already in Use

```bash
# Kill process on port 3000
npx kill-port 3000

# Kill process on port 1337
npx kill-port 1337
```

#### Database Connection Issues

```bash
# Reset MySQL container
docker-compose down
docker volume rm vnt-strapi_mysql_data
docker-compose up mysql
```

#### Node Modules Issues

```bash
# Clear npm cache
npm cache clean --force

# Remove and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### TypeScript Errors

```bash
# Restart TypeScript server in VS Code
Ctrl+Shift+P → "TypeScript: Restart TS Server"

# Check types
npm run type-check
```

### Performance Issues

#### Slow Build Times

```bash
# Clear Next.js cache
rm -rf .next

# Use SWC compiler (already configured)
# Check next.config.ts for swcMinify: true
```

#### Memory Issues

```bash
# Increase Node.js memory limit
export NODE_OPTIONS="--max-old-space-size=4096"

# Or in package.json scripts
"dev": "NODE_OPTIONS='--max-old-space-size=4096' next dev"
```

## 🔧 Development Workflow

### Daily Development

1. **Start services**: `docker-compose up mysql` + `npm run develop` (Strapi) + `npm run dev` (Next.js)
2. **Check types**: Run `npm run type-check` regularly
3. **Lint code**: Run `npm run lint` before commits
4. **Test features**: Use browser dev tools and API testing tools

### Making Changes

1. **Backend changes**: Restart Strapi development server
2. **Frontend changes**: Hot reload automatically handles most changes
3. **Database changes**: May require container restart
4. **Environment changes**: Restart all services

### Before Committing

```bash
# Type check
npm run type-check

# Lint and fix
npm run lint -- --fix

# Format code
npm run format

# Test build
npm run build
```

## 📚 Additional Resources

- [Strapi Documentation](https://docs.strapi.io/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

## 🆘 Getting Help

1. Check this documentation first
2. Search existing issues in the repository
3. Check Strapi and Next.js documentation
4. Contact the development team
