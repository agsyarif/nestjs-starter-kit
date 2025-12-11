import { IsNotEmpty, IsString, IsOptional, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePermissionDto {
  @ApiProperty({ example: 'users:create' })
  @IsString()
  @IsNotEmpty({ message: 'Nama permission tidak boleh kosong' })
  @MaxLength(100)
  name: string;

  @ApiProperty({ example: 'users' })
  @IsString()
  @IsNotEmpty({ message: 'Resource tidak boleh kosong' })
  @MaxLength(50)
  resource: string;

  @ApiProperty({ example: 'create' })
  @IsString()
  @IsNotEmpty({ message: 'Action tidak boleh kosong' })
  @MaxLength(50)
  action: string;

  @ApiPropertyOptional({ example: 'Permission to create new users' })
  @IsString()
  @IsOptional()
  description?: string;
}
