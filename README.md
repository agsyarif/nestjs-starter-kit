# 🚀 NestJS Auth & RBAC Starter Kit

Production-ready NestJS backend starter-kit dengan **Authentication** (JWT + Passport) dan **Role-Based Access Control (RBAC)** yang lengkap dan scalable.

> **⚡ Having issues?** Check [START_HERE.md](START_HERE.md) for quick fixes!

## ✨ Features

### 🔐 Authentication & Security
- ✅ JWT-based authentication dengan access & refresh tokens
- ✅ Password hashing dengan bcrypt (12 salt rounds)
- ✅ Input validation & sanitization
- ✅ Rate limiting untuk mencegah brute force attacks
- ✅ Security headers dengan Helmet.js
- ✅ CORS configuration
- ✅ Global exception handling

### 👥 Role-Based Access Control (RBAC)
- ✅ Flexible role system (Admin, User, Moderator, dll)
- ✅ Fine-grained permissions (resource:action format)
- ✅ Many-to-Many relationships (User ↔ Role ↔ Permission)
- ✅ Custom decorators (@Roles, @RequirePermission, @CurrentUser)
- ✅ Guards untuk authentication & authorization
- ✅ Admin always has full access

### 🗄️ Database & ORM
- ✅ TypeORM dengan PostgreSQL
- ✅ Database migrations support
- ✅ Seeders untuk initial data (permissions, roles, users)
- ✅ Soft delete support
- ✅ Timestamps (createdAt, updatedAt)

### 📚 API Documentation
- ✅ Swagger/OpenAPI documentation
- ✅ Auto-generated from decorators
- ✅ Try-it-out functionality
- ✅ Bearer token authentication

### 🛠️ Developer Experience
- ✅ TypeScript dengan strict mode
- ✅ ESLint & Prettier configured
- ✅ Hot reload dalam development
- ✅ Environment-based configuration
- ✅ Structured folder organization
- ✅ Ready untuk testing (Jest)

---

## 📁 Project Structure

```
src/
├── config/                     # Configuration files
│   ├── app.config.ts
│   ├── database.config.ts
│   ├── jwt.config.ts
│   └── security.config.ts
│
├── modules/
│   ├── auth/                   # Authentication module
│   │   ├── decorators/
│   │   ├── dto/
│   │   ├── guards/
│   │   ├── strategies/
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   └── auth.module.ts
│   │
│   ├── users/                  # User management
│   ├── roles/                  # Role management
│   ├── permissions/            # Permission management
│   └── rbac/                   # RBAC guards & decorators
│
├── common/                     # Shared utilities
│   ├── decorators/
│   ├── filters/
│   ├── interceptors/
│   └── interfaces/
│
├── database/                   # Database related
│   ├── migrations/
│   └── seeders/
│
├── utils/                      # Utility functions
├── app.module.ts
└── main.ts
```

---

## 🚀 Quick Start

### Prerequisites

- Node.js >= 18.x
- PostgreSQL >= 14.x
- npm or yarn

### 1. Clone & Install

```bash
# Clone repository (atau copy starter-kit)
cd nestjs-auth-rbac-starter

# Install dependencies
npm install

# Build project (IMPORTANT!)
npm run build
```

### 2. Setup Environment

```bash
# Copy environment file
cp .env.example .env

# Edit .env dan sesuaikan dengan setup Anda
# Terutama: database credentials dan JWT secrets
```

### 3. Setup Database

**Option 1: One-Command Setup (Recommended)**
```bash
npm run db:setup
```

**Option 2: Step by Step**
```bash
# Step 1: Create database
createdb nestjs_starter
# Or via psql:
psql -U postgres -h localhost
CREATE DATABASE nestjs_starter;
\q

# Step 2: Run migrations (create tables)
npm run migration:run

# Step 3: Seed data
npm run seed
```

### 4. Run Application

```bash
# Development mode (with hot reload)
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

### 5. Access API

- **API Base URL**: http://localhost:3000/api/v1
- **Swagger Docs**: http://localhost:3000/api/docs
- **Health Check**: http://localhost:3000/api/v1/health

---

## 🔑 Default Credentials

Setelah running seeder, Anda bisa login dengan:

| Role      | Email                    | Password       |
|-----------|--------------------------|----------------|
| Admin     | admin@example.com        | Admin123!      |
| User      | user@example.com         | User123!       |
| Moderator | moderator@example.com    | Moderator123!  |

---

## 📖 API Endpoints

### Authentication

```http
POST   /api/v1/auth/register        # Register new user
POST   /api/v1/auth/login           # Login
POST   /api/v1/auth/refresh         # Refresh access token
GET    /api/v1/auth/me              # Get current user profile
POST   /api/v1/auth/logout          # Logout
```

### Users Management

```http
GET    /api/v1/users                # Get all users (Admin)
GET    /api/v1/users/:id            # Get user by ID
POST   /api/v1/users                # Create user (Admin)
PATCH  /api/v1/users/:id            # Update user
DELETE /api/v1/users/:id            # Delete user (Admin)
POST   /api/v1/users/:id/roles      # Assign roles to user (Admin)
POST   /api/v1/users/:id/activate   # Activate user (Admin)
POST   /api/v1/users/:id/deactivate # Deactivate user (Admin)
```

### Roles Management

```http
GET    /api/v1/roles                # Get all roles (Admin)
GET    /api/v1/roles/:id            # Get role by ID (Admin)
POST   /api/v1/roles                # Create role (Admin)
PATCH  /api/v1/roles/:id            # Update role (Admin)
DELETE /api/v1/roles/:id            # Delete role (Admin)
POST   /api/v1/roles/:id/permissions # Assign permissions (Admin)
```

### Permissions Management

```http
GET    /api/v1/permissions          # Get all permissions (Admin)
GET    /api/v1/permissions/:id      # Get permission by ID (Admin)
POST   /api/v1/permissions          # Create permission (Admin)
DELETE /api/v1/permissions/:id      # Delete permission (Admin)
GET    /api/v1/permissions/resource/:resource # Get by resource (Admin)
```

---

## 🔐 Authentication Flow

### 1. Register

```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "newuser@example.com",
    "password": "SecurePass123!",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

### 2. Login

```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "Admin123!"
  }'
```

Response:
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIs...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "uuid",
    "email": "admin@example.com",
    "firstName": "Admin",
    "lastName": "User",
    "roles": [...]
  }
}
```

### 3. Use Access Token

```bash
curl -X GET http://localhost:3000/api/v1/auth/me \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

---

## 🛡️ RBAC Usage

### Protecting Routes with Roles

```typescript
import { Roles } from './modules/rbac/decorators/roles.decorator';
import { RolesGuard } from './modules/rbac/guards/roles.guard';

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AdminController {
  
  @Get('dashboard')
  @Roles('admin', 'moderator')  // Only admin or moderator can access
  getDashboard() {
    return { message: 'Admin Dashboard' };
  }
}
```

### Protecting Routes with Permissions

```typescript
import { RequirePermission } from './modules/rbac/decorators/permissions.decorator';
import { PermissionsGuard } from './modules/rbac/guards/permissions.guard';

@Controller('posts')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class PostsController {
  
  @Delete(':id')
  @RequirePermission('posts:delete')  // Requires specific permission
  deletePost(@Param('id') id: string) {
    // Only users with 'posts:delete' permission can access
  }
}
```

### Public Routes

```typescript
import { Public } from './modules/auth/decorators/public.decorator';

@Controller()
export class AppController {
  
  @Public()  // No authentication required
  @Get('health')
  healthCheck() {
    return { status: 'ok' };
  }
}
```

### Get Current User

```typescript
import { CurrentUser } from './modules/auth/decorators/current-user.decorator';
import { User } from './modules/users/entities/user.entity';

@Controller('profile')
export class ProfileController {
  
  @Get()
  @UseGuards(JwtAuthGuard)
  getProfile(@CurrentUser() user: User) {
    return {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      roles: user.roles,
      permissions: user.getPermissions(),
    };
  }
}
```

---

## 🗃️ Database Schema

### Entities

#### User
- `id` (UUID, PK)
- `email` (unique)
- `password` (hashed)
- `firstName`, `lastName`
- `isActive`, `emailVerified`
- `lastLoginAt`
- `createdAt`, `updatedAt`, `deletedAt`

#### Role
- `id` (UUID, PK)
- `name` (unique)
- `description`
- `createdAt`, `updatedAt`

#### Permission
- `id` (UUID, PK)
- `name` (unique) - format: `resource:action`
- `resource` - e.g., `users`, `posts`
- `action` - e.g., `create`, `read`, `update`, `delete`
- `description`
- `createdAt`, `updatedAt`

### Relationships

```
User ⟷ Role ⟷ Permission
(Many-to-Many with join tables)
```

---

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

---

## 🐳 Docker Setup

### Using Docker Compose

```bash
# Start services (app + postgres)
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Manual Docker Build

```bash
# Build image
docker build -t nestjs-auth-rbac .

# Run container
docker run -p 3000:3000 nestjs-auth-rbac
```

---

## 📝 Environment Variables

```bash
# Application
NODE_ENV=development
PORT=3000
API_PREFIX=api/v1

# Database
DB_TYPE=postgres
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=nestjs_starter

# JWT
JWT_SECRET=your-super-secret-key
JWT_EXPIRATION_TIME=15m
JWT_REFRESH_SECRET=your-refresh-secret
JWT_REFRESH_EXPIRATION_TIME=7d

# Security
BCRYPT_ROUNDS=12

# CORS
ALLOWED_ORIGINS=http://localhost:3000

# Rate Limiting
THROTTLE_TTL=60
THROTTLE_LIMIT=10
```

---

## 🔧 Available Scripts

```bash
npm run start          # Start application
npm run start:dev      # Start with hot reload
npm run start:prod     # Start production build
npm run build          # Build for production
npm run lint           # Run ESLint
npm run format         # Format code with Prettier
npm run test           # Run tests
npm run seed           # Seed database
npm run migration:generate  # Generate migration
npm run migration:run      # Run migrations
```

---

## 📚 Documentation

- **API Documentation**: Kunjungi `/api/docs` setelah running aplikasi
- **Implementation Plan**: Lihat `IMPLEMENTATION_PLAN.md` untuk detail lengkap
- **Architecture**: Lihat folder structure di atas

---

## 🚀 Deployment

### Heroku

```bash
# Login
heroku login

# Create app
heroku create your-app-name

# Add PostgreSQL
heroku addons:create heroku-postgresql:hobby-dev

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your-secret

# Deploy
git push heroku main

# Run migrations & seeders
heroku run npm run migration:run
heroku run npm run seed
```

### VPS (DigitalOcean, AWS, etc)

1. Setup PostgreSQL
2. Clone repository
3. Install dependencies
4. Configure environment variables
5. Build application: `npm run build`
6. Run migrations: `npm run migration:run`
7. Seed data: `npm run seed`
8. Start with PM2: `pm2 start dist/main.js --name api`
9. Setup Nginx as reverse proxy
10. Configure SSL with Let's Encrypt

---

## 🤝 Contributing

Contributions welcome! Silakan buat Pull Request atau Issue.

---

## 📄 License

MIT License - feel free to use this starter-kit for your projects!

---

## 💡 Tips & Best Practices

### Security
- ✅ Never commit `.env` file
- ✅ Use strong JWT secrets (min 32 characters)
- ✅ Implement rate limiting in production
- ✅ Use HTTPS in production
- ✅ Regular security audits dengan `npm audit`

### Performance
- ✅ Use database indexing
- ✅ Implement caching (Redis) untuk permissions
- ✅ Use pagination untuk large datasets
- ✅ Enable compression middleware

### Code Quality
- ✅ Follow TypeScript strict mode
- ✅ Write tests untuk critical paths
- ✅ Use meaningful variable names
- ✅ Keep functions small and focused
- ✅ Document complex logic

---

## 📞 Support

Jika ada pertanyaan atau butuh bantuan:
- 📧 Email: your-email@example.com
- 🐛 Issues: GitHub Issues
- 💬 Discussions: GitHub Discussions

---

**Built with ❤️ using NestJS**

Happy Coding! 🚀
