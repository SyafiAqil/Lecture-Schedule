import { IsNotEmpty, IsNumber,  IsString, Max, Min } from "class-validator"

export class CreateMatakuliahDto {

    @IsNotEmpty()
    @IsNumber()
    id_dosen: number

    @IsNotEmpty()
    @IsString()
    nama_matkul: string

    @IsNotEmpty()
    @Min(1)
    @Max(6)
    @IsNumber()
    sks: number

    @IsNotEmpty()
    @IsNumber()
    id_matakuliah: number
}
