import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { PermissionsService } from './permissions.service';
import { CreatePermissionDto } from './dto/create-permission.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../rbac/guards/roles.guard';
import { Roles } from '../rbac/decorators/roles.decorator';

@ApiTags('Permissions')
@Controller('permissions')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class PermissionsController {
  constructor(private readonly permissionsService: PermissionsService) {}

  @Post()
  @Roles('admin')
  @ApiOperation({ summary: 'Create new permission (Admin only)' })
  @ApiResponse({ status: 201, description: 'Permission berhasil dibuat' })
  async create(@Body() createPermissionDto: CreatePermissionDto) {
    return this.permissionsService.create(createPermissionDto);
  }

  @Get()
  @Roles('admin')
  @ApiOperation({ summary: 'Get all permissions (Admin only)' })
  @ApiResponse({ status: 200, description: 'List semua permissions' })
  async findAll() {
    return this.permissionsService.findAll();
  }

  @Get(':id')
  @Roles('admin')
  @ApiOperation({ summary: 'Get permission by ID (Admin only)' })
  @ApiResponse({ status: 200, description: 'Permission berhasil ditemukan' })
  @ApiResponse({ status: 404, description: 'Permission tidak ditemukan' })
  async findOne(@Param('id') id: string) {
    return this.permissionsService.findOne(id);
  }

  @Get('resource/:resource')
  @Roles('admin')
  @ApiOperation({ summary: 'Get permissions by resource (Admin only)' })
  @ApiResponse({ status: 200, description: 'List permissions untuk resource' })
  async findByResource(@Param('resource') resource: string) {
    return this.permissionsService.findByResource(resource);
  }

  @Delete(':id')
  @Roles('admin')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete permission (Admin only)' })
  @ApiResponse({ status: 204, description: 'Permission berhasil dihapus' })
  async remove(@Param('id') id: string) {
    await this.permissionsService.remove(id);
  }
}
