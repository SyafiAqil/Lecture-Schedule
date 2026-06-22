import { PartialType } from '@nestjs/mapped-types';
import { CreateMahasiswaDto } from './create-mahasiswa.dto';
import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { JenisKelamin } from '@prisma/client';

export class UpdateMahasiswaDto extends PartialType(CreateMahasiswaDto) {
        @IsOptional()
        @IsNumber()
        nim ?: number
    
        @IsOptional()
        @IsString()
        nama ?: string
    
        @IsOptional()
        @IsEnum(JenisKelamin)
        jenis_kelamin ?: JenisKelamin
        
        @IsOptional()
        @IsString()
        alamat ?: string

        
            @IsOptional()
            @IsString()
            username ?: string
        
            @IsOptional()
            @IsString()
            password ?: string
    }
