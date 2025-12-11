#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}🗄️  Database Setup Script${NC}\n"

# Load environment variables
if [ -f .env ]; then
    export $(cat .env | grep -v '^#' | xargs)
fi

# Set defaults if not in .env
DB_HOST=${DB_HOST:-localhost}
DB_PORT=${DB_PORT:-5432}
DB_USERNAME=${DB_USERNAME:-postgres}
DB_DATABASE=${DB_DATABASE:-nestjs_starter}

echo -e "${BLUE}📋 Database Configuration:${NC}"
echo "  Host: $DB_HOST"
echo "  Port: $DB_PORT"
echo "  User: $DB_USERNAME"
echo "  Database: $DB_DATABASE"
echo ""

# Check if PostgreSQL is running
echo -e "${BLUE}1️⃣  Checking PostgreSQL...${NC}"
if ! pg_isready -h $DB_HOST -p $DB_PORT -U $DB_USERNAME > /dev/null 2>&1; then
    echo -e "${RED}❌ PostgreSQL is not running or not accessible${NC}"
    echo -e "${RED}   Please start PostgreSQL and try again${NC}"
    exit 1
fi
echo -e "${GREEN}✅ PostgreSQL is running${NC}\n"

# Check if database exists
echo -e "${BLUE}2️⃣  Checking if database exists...${NC}"
DB_EXISTS=$(PGPASSWORD=$DB_PASSWORD psql -h $DB_HOST -p $DB_PORT -U $DB_USERNAME -lqt | cut -d \| -f 1 | grep -w $DB_DATABASE | wc -l)

if [ $DB_EXISTS -eq 0 ]; then
    echo -e "${BLUE}   Database '$DB_DATABASE' does not exist. Creating...${NC}"
    PGPASSWORD=$DB_PASSWORD createdb -h $DB_HOST -p $DB_PORT -U $DB_USERNAME $DB_DATABASE
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ Database created successfully${NC}\n"
    else
        echo -e "${RED}❌ Failed to create database${NC}"
        exit 1
    fi
else
    echo -e "${GREEN}✅ Database already exists${NC}\n"
fi

# Run migrations
echo -e "${BLUE}3️⃣  Running database migrations...${NC}"
npm run migration:run
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Migrations completed successfully${NC}\n"
else
    echo -e "${RED}❌ Migrations failed${NC}"
    exit 1
fi

# Run seeders
echo -e "${BLUE}4️⃣  Seeding database with initial data...${NC}"
npm run seed
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Database seeded successfully${NC}\n"
else
    echo -e "${RED}❌ Seeding failed${NC}"
    exit 1
fi

echo -e "${GREEN}🎉 Database setup completed!${NC}\n"
echo -e "${BLUE}📝 Default Login Credentials:${NC}"
echo "  Admin:     admin@example.com / Admin123!"
echo "  User:      user@example.com / User123!"
echo "  Moderator: moderator@example.com / Moderator123!"
echo ""
echo -e "${GREEN}🚀 You can now start the application with: npm run start:dev${NC}"
