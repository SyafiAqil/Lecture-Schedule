import { JenisKelamin } from "@prisma/client"
import { IsEnum, IsNotEmpty, IsNumber, IsString } from "class-validator"

export class CreateMahasiswaDto {

    @IsNotEmpty()
    @IsNumber()
    nim : number

    @IsNotEmpty()
    @IsString()
    nama : string

    @IsNotEmpty()
    @IsEnum(JenisKelamin)
    jenis_kelamin : JenisKelamin

    @IsNotEmpty()
    @IsString()
    alamat : string

    @IsNotEmpty()
    @IsString()
    username : string

    @IsNotEmpty()
    @IsString()
    password : string
}
