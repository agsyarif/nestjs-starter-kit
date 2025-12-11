import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { RolesService } from '../roles/roles.service';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private rolesService: RolesService,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    // Check if email already exists
    const existingUser = await this.findByEmail(createUserDto.email);
    if (existingUser) {
      throw new ConflictException('Email sudah terdaftar');
    }

    const user = this.usersRepository.create(createUserDto);

    // Assign default 'user' role if no roles specified
    if (!createUserDto.roleIds || createUserDto.roleIds.length === 0) {
      const defaultRole = await this.rolesService.findByName('user');
      if (defaultRole) {
        user.roles = [defaultRole];
      }
    } else {
      // Assign specified roles
      const roles = await this.rolesService.findByIds(createUserDto.roleIds);
      user.roles = roles;
    }

    return this.usersRepository.save(user);
  }

  async findAll(page: number = 1, limit: number = 10) {
    const [data, total] = await this.usersRepository.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });

    // Remove passwords from response
    data.forEach((user) => delete user.password);

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string): Promise<User> {
    const user = await this.usersRepository.findOne({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException('User tidak ditemukan');
    }

    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOne({
      where: { email },
    });
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.findOne(id);

    Object.assign(user, updateUserDto);

    const updatedUser = await this.usersRepository.save(user);
    delete updatedUser.password;

    return updatedUser;
  }

  async remove(id: string): Promise<void> {
    const user = await this.findOne(id);
    await this.usersRepository.softDelete(user.id);
  }

  async assignRoles(userId: string, roleIds: string[]): Promise<User> {
    const user = await this.findOne(userId);
    const roles = await this.rolesService.findByIds(roleIds);

    if (roles.length !== roleIds.length) {
      throw new BadRequestException('Beberapa role tidak ditemukan');
    }

    user.roles = roles;
    const updatedUser = await this.usersRepository.save(user);
    delete updatedUser.password;

    return updatedUser;
  }

  async updateLastLogin(userId: string): Promise<void> {
    await this.usersRepository.update(userId, {
      lastLoginAt: new Date(),
    });
  }

  async activate(userId: string): Promise<User> {
    const user = await this.findOne(userId);
    user.isActive = true;
    return this.usersRepository.save(user);
  }

  async deactivate(userId: string): Promise<User> {
    const user = await this.findOne(userId);
    user.isActive = false;
    return this.usersRepository.save(user);
  }
}
