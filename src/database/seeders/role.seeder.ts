import { DataSource } from 'typeorm';
import { Role } from '../../modules/roles/entities/role.entity';
import { Permission } from '../../modules/permissions/entities/permission.entity';

export class RoleSeeder {
  async run(dataSource: DataSource): Promise<void> {
    const roleRepository = dataSource.getRepository(Role);
    const permissionRepository = dataSource.getRepository(Permission);

    // Get all permissions
    const allPermissions = await permissionRepository.find();
    const userPermissions = allPermissions.filter((p) => 
      ['users:read', 'posts:create', 'posts:read', 'posts:update'].includes(p.name)
    );
    const moderatorPermissions = allPermissions.filter((p) => 
      p.resource === 'posts' || p.name === 'users:read'
    );

    // Define roles
    const rolesData = [
      {
        name: 'admin',
        description: 'Administrator with full access',
        permissions: allPermissions,
      },
      {
        name: 'user',
        description: 'Regular user with basic permissions',
        permissions: userPermissions,
      },
      {
        name: 'moderator',
        description: 'Moderator with content management permissions',
        permissions: moderatorPermissions,
      },
    ];

    // Create roles
    for (const roleData of rolesData) {
      let role = await roleRepository.findOne({
        where: { name: roleData.name },
      });

      if (!role) {
        role = roleRepository.create({
          name: roleData.name,
          description: roleData.description,
        });
        console.log(`✅ Role created: ${roleData.name}`);
      } else {
        console.log(`⏭️  Role already exists: ${roleData.name}`);
      }

      role.permissions = roleData.permissions;
      await roleRepository.save(role);
      console.log(`  📋 Assigned ${roleData.permissions.length} permissions to ${roleData.name}`);
    }

    console.log('✨ Role seeding completed!');
  }
}
