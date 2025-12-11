# START HERE - Quick Fix Guide

Jika Anda mengalami error saat `npm run start:dev`, ikuti langkah-langkah ini:

## Checklist Sebelum Start

### 1. **Build Project** (WAJIB!)

```bash
npm run build
```

**Kenapa penting?**
- TypeScript perlu dikompilasi dulu
- NestJS perlu generate metadata
- Entities perlu di-compile

### 2. **Verify Database Setup**

```bash
# Check database exists dan tables sudah dibuat
psql -U postgres -d nestjs_starter -c "\dt"

# Should show 5 tables:
# - permissions
# - roles
# - users
# - role_permissions
# - user_roles
```

Jika belum ada tables:
```bash
npm run db:setup
```

### 3. **Check Environment Variables**

```bash
# Verify .env exists
cat .env

# Make sure these are set:
# - DB_HOST, DB_PORT, DB_USERNAME, DB_PASSWORD, DB_DATABASE
# - JWT_SECRET, JWT_REFRESH_SECRET
```

---

## Correct Start Sequence

```bash
# Step 1: Install dependencies (if not done)
npm install

# Step 2: Build project (IMPORTANT!)
npm run build

# Step 3: Setup database (if not done)
npm run db:setup

# Step 4: Start development server
npm run start:dev
```

---

## Common Errors & Fixes

### Error: "Unable to connect to database"

**Fix:**
```bash
# 1. Check PostgreSQL is running
pg_isready

# 2. If not running, start it
brew services start postgresql@15  # macOS
sudo systemctl start postgresql    # Linux

# 3. Verify credentials in .env
```

### Error: "relation does not exist"

**Fix:**
```bash
# Tables not created, run migrations
npm run migration:run
npm run seed
```

### Error: "Invalid or unexpected token"

**Fix:**
```bash
# Build project first
npm run build

# Then start
npm run start:dev
```

### Error: "Cannot find module"

**Fix:**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## Success! What to Do Next

Once server starts successfully:

### 1. **Access Swagger UI**
```
http://localhost:3000/api/docs
```

### 2. **Test Login**
```bash
# Use default admin credentials
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "Admin123!"
  }'
```

### 3. **Get User Profile**
```bash
# Copy accessToken from login response
curl -X GET http://localhost:3000/api/v1/auth/me \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

---

## Next Steps

1. Read [README.md](README.md) for full documentation
2. Check [API_EXAMPLES.md](API_EXAMPLES.md) for API usage
3. Review [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md) for architecture
4. See [TROUBLESHOOTING.md](TROUBLESHOOTING.md) if you encounter issues

---

## Still Not Working?

Run this diagnostic script:

```bash
# Check everything
echo "=== Node & npm versions ==="
node --version
npm --version

echo -e "\n=== PostgreSQL status ==="
pg_isready

echo -e "\n=== Database tables ==="
psql -U postgres -d nestjs_starter -c "\dt"

echo -e "\n=== Environment variables ==="
cat .env | grep -v PASSWORD

echo -e "\n=== Build status ==="
npm run build

echo -e "\n=== Try starting ==="
npm run start:dev
```

---

## 🔧 Nuclear Option (Last Resort)

If nothing works, complete reset:

```bash
# 1. Stop all Node processes
pkill -f nest
pkill -f node

# 2. Clean everything
rm -rf node_modules package-lock.json dist

# 3. Reset database
dropdb nestjs_starter
createdb nestjs_starter

# 4. Fresh install
npm install

# 5. Build
npm run build

# 6. Setup database
npm run db:setup

# 7. Start
npm run start:dev
```

---

**Good luck! 🍀**

Need more help? Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
