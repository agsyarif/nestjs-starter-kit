import { DataSource } from 'typeorm';
import { Permission } from '../../modules/permissions/entities/permission.entity';

export class PermissionSeeder {
  async run(dataSource: DataSource): Promise<void> {
    const permissionRepository = dataSource.getRepository(Permission);

    // Define permissions
    const permissionsData = [
      // User permissions
      { name: 'users:create', resource: 'users', action: 'create', description: 'Create new users' },
      { name: 'users:read', resource: 'users', action: 'read', description: 'Read user information' },
      { name: 'users:update', resource: 'users', action: 'update', description: 'Update user information' },
      { name: 'users:delete', resource: 'users', action: 'delete', description: 'Delete users' },
      
      // Role permissions
      { name: 'roles:create', resource: 'roles', action: 'create', description: 'Create new roles' },
      { name: 'roles:read', resource: 'roles', action: 'read', description: 'Read role information' },
      { name: 'roles:update', resource: 'roles', action: 'update', description: 'Update role information' },
      { name: 'roles:delete', resource: 'roles', action: 'delete', description: 'Delete roles' },
      
      // Permission permissions
      { name: 'permissions:create', resource: 'permissions', action: 'create', description: 'Create new permissions' },
      { name: 'permissions:read', resource: 'permissions', action: 'read', description: 'Read permission information' },
      { name: 'permissions:delete', resource: 'permissions', action: 'delete', description: 'Delete permissions' },
      
      // Additional example permissions
      { name: 'posts:create', resource: 'posts', action: 'create', description: 'Create new posts' },
      { name: 'posts:read', resource: 'posts', action: 'read', description: 'Read posts' },
      { name: 'posts:update', resource: 'posts', action: 'update', description: 'Update posts' },
      { name: 'posts:delete', resource: 'posts', action: 'delete', description: 'Delete posts' },
    ];

    // Create permissions
    for (const permData of permissionsData) {
      const existingPermission = await permissionRepository.findOne({
        where: { name: permData.name },
      });

      if (!existingPermission) {
        const permission = permissionRepository.create(permData);
        await permissionRepository.save(permission);
        console.log(`✅ Permission created: ${permData.name}`);
      } else {
        console.log(`⏭️  Permission already exists: ${permData.name}`);
      }
    }

    console.log('✨ Permission seeding completed!');
  }
}
