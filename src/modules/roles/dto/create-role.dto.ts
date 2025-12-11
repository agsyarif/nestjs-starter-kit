import { IsNotEmpty, IsString, IsOptional, MaxLength, IsArray } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateRoleDto {
  @ApiProperty({ example: 'moderator' })
  @IsString()
  @IsNotEmpty({ message: 'Nama role tidak boleh kosong' })
  @MaxLength(50)
  name: string;

  @ApiPropertyOptional({ example: 'Content moderator role' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({ example: ['permission-id-1', 'permission-id-2'] })
  @IsArray()
  @IsOptional()
  permissionIds?: string[];
}
