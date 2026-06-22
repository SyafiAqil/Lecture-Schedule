import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Put } from '@nestjs/common';
import { MatakuliahService } from './matakuliah.service';
import { CreateMatakuliahDto } from './dto/create-matakuliah.dto';
import { UpdateMatakuliahDto } from './dto/update-matakuliah.dto';
import { AuthGuard } from '@nestjs/passport/dist/auth.guard';
import { RoleGuard, Roles } from 'src/helper/roles-guard';

@Controller('matakuliah')
export class MatakuliahController {
  constructor(private readonly matakuliahService: MatakuliahService) { }

  @Post()
  @UseGuards(AuthGuard('jwt'), RoleGuard)
  @Roles(`DOSEN`, `ADMIN`)
  create(@Body() createMatakuliahDto: CreateMatakuliahDto) {
    return this.matakuliahService.create(createMatakuliahDto);
  }

  @Get()
  @UseGuards(AuthGuard('jwt'), RoleGuard)
  @Roles(`DOSEN`, `ADMIN`)
  findAll(@Body() querymatakuliahDto: any) {
    return this.matakuliahService.findAll(querymatakuliahDto);
  }

  @Get(':id_matakuliah')
  @UseGuards(AuthGuard('jwt'), RoleGuard)
  @Roles(`DOSEN`, `ADMIN`)
  findOne(@Param('id_matakuliah') id_matakuliah: string) {
    return this.matakuliahService.findOne(+id_matakuliah);
  }

  @Put(':id_matakuliah')
  @UseGuards(AuthGuard('jwt'), RoleGuard)
  @Roles(`DOSEN`, `ADMIN`)
  update(@Param('id_matakuliah') id_matakuliah: string, @Body() updateMatakuliahDto: UpdateMatakuliahDto) {
    return this.matakuliahService.update(+id_matakuliah, updateMatakuliahDto);
  }

  @Delete(':id_matakuliah')
  @UseGuards(AuthGuard('jwt'), RoleGuard)
  @Roles(`DOSEN`, `ADMIN`)
  remove(@Param('id_matakuliah') id_matakuliah: string) {
    return this.matakuliahService.remove(+id_matakuliah);
  }
}
