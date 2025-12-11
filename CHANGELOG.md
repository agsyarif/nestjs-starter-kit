# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.1] - 2025-12-10

### Fixed
- ✅ Fixed "relation does not exist" error when running seeders
- ✅ Added 6 database migrations for table creation
- ✅ Fixed TypeScript compilation error in transform.interceptor
- ✅ Fixed helmet import in main.ts
- ✅ Added automated database setup script

### Added
- ✅ `npm run db:setup` - One-command database setup
- ✅ `npm run db:reset` - Reset database
- ✅ `npm run migration:show` - Show migration status
- ✅ START_HERE.md - Quick troubleshooting guide
- ✅ TROUBLESHOOTING.md - Comprehensive error reference
- ✅ FIXED_ISSUES.md - Log of resolved issues
- ✅ scripts/setup-db.sh - Automated setup script

### Changed
- ✅ Updated README.md with build step in quick start
- ✅ Updated QUICK_START.md with db:setup instructions
- ✅ Improved error messages in seeders

### Documentation
- ✅ Added database setup verification steps
- ✅ Added common error solutions
- ✅ Added correct start sequence documentation

## [1.0.0] - 2025-12-10

### Added
- 🎉 Initial release of NestJS Auth & RBAC Starter Kit
- ✅ JWT-based authentication with Passport
- ✅ Role-Based Access Control (RBAC) system
- ✅ User management with CRUD operations
- ✅ Role management system
- ✅ Permission management system
- ✅ Database integration with TypeORM and PostgreSQL
- ✅ Password hashing with bcrypt
- ✅ Input validation with class-validator
- ✅ API documentation with Swagger
- ✅ Rate limiting for security
- ✅ Security headers with Helmet.js
- ✅ CORS configuration
- ✅ Global exception handling
- ✅ Database seeders for initial data
- ✅ Docker support with docker-compose
- ✅ Comprehensive documentation
- ✅ Unit and E2E tests setup
- ✅ Environment configuration with validation
- ✅ Soft delete support for users
- ✅ Last login tracking
- ✅ Email verification status
- ✅ User activation/deactivation
- ✅ Refresh token mechanism
- ✅ Custom decorators (@Roles, @RequirePermission, @CurrentUser, @Public)
- ✅ Guards for authentication and authorization
- ✅ Transform interceptor for response serialization

### Security
- Password minimum requirements (8 chars, mixed case, numbers/symbols)
- JWT tokens with configurable expiration
- Bcrypt hashing with 12 salt rounds
- Rate limiting on sensitive endpoints
- Security headers via Helmet.js
- Input sanitization
- SQL injection prevention via parameterized queries

### Documentation
- Comprehensive README with quick start guide
- Detailed implementation plan
- API examples with request/response samples
- Deployment guide for multiple platforms
- Docker setup instructions
- Testing guide

### Project Structure
- Clean architecture with modular design
- Separation of concerns
- Reusable components
- Type-safe with TypeScript
- Configured linting and formatting

### Database
- User entity with roles relationship
- Role entity with permissions relationship
- Permission entity with resource:action format
- Many-to-many relationships via join tables
- Timestamps on all entities
- Soft delete support

### API Endpoints
#### Authentication
- POST /api/v1/auth/register - Register new user
- POST /api/v1/auth/login - User login
- POST /api/v1/auth/refresh - Refresh access token
- GET /api/v1/auth/me - Get current user profile
- POST /api/v1/auth/logout - User logout

#### Users
- GET /api/v1/users - List all users (Admin)
- GET /api/v1/users/:id - Get user by ID
- POST /api/v1/users - Create user (Admin)
- PATCH /api/v1/users/:id - Update user
- DELETE /api/v1/users/:id - Delete user (Admin)
- POST /api/v1/users/:id/roles - Assign roles (Admin)
- POST /api/v1/users/:id/activate - Activate user (Admin)
- POST /api/v1/users/:id/deactivate - Deactivate user (Admin)

#### Roles
- GET /api/v1/roles - List all roles (Admin)
- GET /api/v1/roles/:id - Get role by ID (Admin)
- POST /api/v1/roles - Create role (Admin)
- PATCH /api/v1/roles/:id - Update role (Admin)
- DELETE /api/v1/roles/:id - Delete role (Admin)
- POST /api/v1/roles/:id/permissions - Assign permissions (Admin)

#### Permissions
- GET /api/v1/permissions - List all permissions (Admin)
- GET /api/v1/permissions/:id - Get permission by ID (Admin)
- POST /api/v1/permissions - Create permission (Admin)
- DELETE /api/v1/permissions/:id - Delete permission (Admin)
- GET /api/v1/permissions/resource/:resource - Get by resource (Admin)

---

## [Unreleased]

### Planned Features
- [ ] Email verification system
- [ ] Password reset flow
- [ ] Two-factor authentication (2FA)
- [ ] Account locking after failed attempts
- [ ] Session management
- [ ] API key management
- [ ] OAuth2 social login
- [ ] Real-time notifications with WebSockets
- [ ] Advanced permission system (field-level, row-level)
- [ ] User groups/teams
- [ ] User invitation system
- [ ] Audit logs
- [ ] Profile picture upload
- [ ] Webhook system
- [ ] GraphQL API support
- [ ] Redis caching
- [ ] Background jobs with Bull
- [ ] Email service integration
- [ ] SMS notifications
- [ ] Multi-tenancy support

### Improvements
- [ ] Enhanced test coverage
- [ ] Performance optimizations
- [ ] Database query optimization
- [ ] Caching strategy
- [ ] Better error messages
- [ ] Internationalization (i18n)
- [ ] API versioning
- [ ] Request/response logging
- [ ] Metrics collection
- [ ] Health check improvements

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for details on how to contribute.

## License

MIT License - see [LICENSE](LICENSE) file for details.
