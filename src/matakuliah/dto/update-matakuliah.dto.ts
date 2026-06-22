import { PartialType } from '@nestjs/mapped-types';
import { CreateMatakuliahDto } from './create-matakuliah.dto';
import { IsNotEmpty, IsOptional, IsString, Max, Min,IsNumber } from 'class-validator';

export class UpdateMatakuliahDto extends PartialType(CreateMatakuliahDto) {

    @IsOptional()
    @IsNumber()
    id_dosen?: number

    @IsOptional()
    @IsString()
    nama_matakul?: string

    @IsOptional()
    @IsNumber()
    @Min(1)
    @Max(6)
    sks?: number

    @IsOptional()
    @IsNumber()
    id_matakuliah?: number
}
