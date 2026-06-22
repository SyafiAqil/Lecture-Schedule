import { IsNotEmpty, isNotEmpty, IsNumber, IsString } from "class-validator"

export class CreatePenjadwalanDto {

    @IsNotEmpty()
    @IsString()
    hari: string

    @IsNotEmpty()
    @IsString()
    jam_mulai: string

    @IsNotEmpty()
    @IsString()
    jam_selesai: string

    @IsNotEmpty()
    @IsNumber()
    id_matakuliah: number

    @IsNotEmpty()
    @IsNumber()
    nidn: number

    @IsNotEmpty()
    @IsNumber()
    id_jadwal: number
}
