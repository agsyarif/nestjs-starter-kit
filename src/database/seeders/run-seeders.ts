import 'reflect-metadata';
import { config } from 'dotenv';
import { DataSource } from 'typeorm';
import { dataSourceOptions } from '../../config/database.config';
import { PermissionSeeder } from './permission.seeder';
import { RoleSeeder } from './role.seeder';
import { UserSeeder } from './user.seeder';

// Load environment variables
config();

async function runSeeders() {
  console.log('🌱 Starting database seeding...\n');

  const dataSource = new DataSource(dataSourceOptions);

  try {
    await dataSource.initialize();
    console.log('✅ Database connection established\n');

    // Run seeders in order
    console.log('1️⃣  Seeding Permissions...');
    const permissionSeeder = new PermissionSeeder();
    await permissionSeeder.run(dataSource);
    console.log('');

    console.log('2️⃣  Seeding Roles...');
    const roleSeeder = new RoleSeeder();
    await roleSeeder.run(dataSource);
    console.log('');

    console.log('3️⃣  Seeding Users...');
    const userSeeder = new UserSeeder();
    await userSeeder.run(dataSource);
    console.log('');

    console.log('✨ All seeders completed successfully!');
  } catch (error) {
    console.error('❌ Error running seeders:', error);
    process.exit(1);
  } finally {
    await dataSource.destroy();
  }
}

runSeeders();
