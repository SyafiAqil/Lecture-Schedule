import { PartialType } from '@nestjs/mapped-types';
import { CreateDosenDto } from './create-dosen.dto';
import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { JenisKelamin } from '@prisma/client';

export class UpdateDosenDto extends PartialType(CreateDosenDto) {
        @IsOptional()
        @IsString()
        username?: string
    
        @IsOptional()
        @IsString()
        password?: string
    
        @IsOptional()
        @IsString()
        nama_dosen?: string
    
        @IsOptional()
        @IsEnum(JenisKelamin)
        jenis_kelamin?: JenisKelamin
    
        @IsOptional()
        @IsString()
        alamat?: string
}
