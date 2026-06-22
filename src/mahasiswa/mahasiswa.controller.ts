import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Put, } from '@nestjs/common';
import { MahasiswaService } from './mahasiswa.service';
import { CreateMahasiswaDto } from './dto/create-mahasiswa.dto';
import { UpdateMahasiswaDto } from './dto/update-mahasiswa.dto';
import { AuthGuard } from '@nestjs/passport/dist/auth.guard';
import { RoleGuard, Roles } from 'src/helper/roles-guard';
import { PilihKrsDto } from './dto/pilih-krs-mahasiswa.dto';

@Controller('mahasiswa')
export class MahasiswaController {
  constructor(private readonly mahasiswaService: MahasiswaService) { }

  @Post()
  create(@Body() createMahasiswaDto: CreateMahasiswaDto) {
    return this.mahasiswaService.create(createMahasiswaDto);
  }

  @Get()
  @UseGuards(AuthGuard('jwt'), RoleGuard)
  @Roles('MAHASISWA', 'ADMIN')
  findAll(@Body() queryMahasiswaDto: any) {
    return this.mahasiswaService.findAll(queryMahasiswaDto);
  }

  @Get(':nim ')
  @UseGuards(AuthGuard('jwt'), RoleGuard)
  @Roles('MAHASISWA', 'ADMIN')
  findOne(@Param('nim') nim: string) {
    return this.mahasiswaService.findOne(+nim);
  }

  @Put(':nim')
  @UseGuards(AuthGuard('jwt'), RoleGuard)
  @Roles('MAHASISWA', 'ADMIN')
  update(@Param('nim') nim: string, @Body() updateMahasiswaDto: UpdateMahasiswaDto) {
    return this.mahasiswaService.update(Number(nim), updateMahasiswaDto);
  }

  @Delete(':nim')
  @UseGuards(AuthGuard('jwt'), RoleGuard)
  @Roles('MAHASISWA', 'ADMIN')
  remove(@Param('nim') nim: string) {
    return this.mahasiswaService.remove(Number(nim));
  }

  @Post('pilih-krs')
pilihKrs(@Body() dto: PilihKrsDto) {
  return this.mahasiswaService.pilihKrs(dto);
}

@Post('lihat-jadwal')
lihatJadwal(@Body('nim') nim: number) {
  return this.mahasiswaService.lihatJadwal(nim);
}
@Post('/analisis')
async analisis(@Body('limit') limit: number) {
  return this.mahasiswaService.analisisKRS(limit);
}
}
