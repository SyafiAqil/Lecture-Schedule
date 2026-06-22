import { JenisKelamin } from "@prisma/client"
import { IsEnum, IsNotEmpty, IsNumber, isNumber, isString, IsString } from "class-validator"

export class CreateDosenDto {
    @IsNotEmpty()
    @IsString()
    username: string

    @IsNotEmpty()
    @IsString()
    password: string

    @IsNotEmpty()
    @IsString()
    nama_dosen: string

    @IsNotEmpty()
    @IsNumber()
    nidn: number

    @IsNotEmpty()
    @IsString()
    alamat: string

    @IsNotEmpty()
    @IsEnum(JenisKelamin)
    jenis_kelamin: JenisKelamin
    

}
