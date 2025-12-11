import { DataSource } from 'typeorm';
import { User } from '../../modules/users/entities/user.entity';
import { Role } from '../../modules/roles/entities/role.entity';
import { BcryptUtil } from '../../utils/bcrypt.util';

export class UserSeeder {
  async run(dataSource: DataSource): Promise<void> {
    const userRepository = dataSource.getRepository(User);
    const roleRepository = dataSource.getRepository(Role);

    // Get roles
    const adminRole = await roleRepository.findOne({ where: { name: 'admin' } });
    const userRole = await roleRepository.findOne({ where: { name: 'user' } });
    const moderatorRole = await roleRepository.findOne({ where: { name: 'moderator' } });

    if (!adminRole || !userRole) {
      console.error('❌ Required roles not found. Please run role seeder first.');
      return;
    }

    // Define users
    const usersData = [
      {
        email: 'admin@example.com',
        password: 'Admin123!',
        firstName: 'Admin',
        lastName: 'User',
        roles: [adminRole],
        isActive: true,
        emailVerified: true,
      },
      {
        email: 'user@example.com',
        password: 'User123!',
        firstName: 'Regular',
        lastName: 'User',
        roles: [userRole],
        isActive: true,
        emailVerified: true,
      },
      {
        email: 'moderator@example.com',
        password: 'Moderator123!',
        firstName: 'Moderator',
        lastName: 'User',
        roles: [moderatorRole],
        isActive: true,
        emailVerified: true,
      },
    ];

    // Create users
    for (const userData of usersData) {
      const existingUser = await userRepository.findOne({
        where: { email: userData.email },
      });

      if (!existingUser) {
        const hashedPassword = await BcryptUtil.hash(userData.password);
        const user = userRepository.create({
          ...userData,
          password: hashedPassword,
        });
        await userRepository.save(user);
        console.log(`✅ User created: ${userData.email} (password: ${userData.password})`);
      } else {
        console.log(`⏭️  User already exists: ${userData.email}`);
      }
    }

    console.log('✨ User seeding completed!');
    console.log('\n📝 Default Login Credentials:');
    console.log('Admin: admin@example.com / Admin123!');
    console.log('User: user@example.com / User123!');
    console.log('Moderator: moderator@example.com / Moderator123!');
  }
}
