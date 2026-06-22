import { PartialType } from '@nestjs/mapped-types';
import { CreatePenjadwalanDto } from './create-penjadwalan.dto';
import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdatePenjadwalanDto extends PartialType(CreatePenjadwalanDto) {

    @IsOptional()
    @IsString()
    hari?: string

    @IsOptional()
    @IsString()
    jam_mulai?: string

    @IsOptional()
    @IsString()
    jam_selesai?: string

    @IsOptional()
    @IsNumber()
    id_matakuliah?: number

    @IsOptional()
    @IsNumber()
    nidn?: number

    @IsOptional()
    @IsNumber()
    id_jadwal?: number
}
