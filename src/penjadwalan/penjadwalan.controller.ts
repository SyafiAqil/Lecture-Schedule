import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Put } from '@nestjs/common';
import { PenjadwalanService } from './penjadwalan.service';
import { CreatePenjadwalanDto } from './dto/create-penjadwalan.dto';
import { UpdatePenjadwalanDto } from './dto/update-penjadwalan.dto';
import { use } from 'passport';
import { RoleGuard, Roles } from 'src/helper/roles-guard';
import { AuthGuard } from '@nestjs/passport';

@Controller('penjadwalan')
export class PenjadwalanController {
  constructor(private readonly penjadwalanService: PenjadwalanService) { }

  @Post()
  @UseGuards(AuthGuard('jwt'), RoleGuard)
  @Roles(`ADMIN`)
  create(@Body() createPenjadwalanDto: CreatePenjadwalanDto) {
    return this.penjadwalanService.create(createPenjadwalanDto);
  }

  @Get()
  @UseGuards(AuthGuard('jwt'), RoleGuard)
  @Roles(`ADMIN`)
  findAll() {
    return this.penjadwalanService.findAll();
  }

  @Get(':id_jadwal')
  @UseGuards(AuthGuard('jwt'), RoleGuard)
  @Roles(`ADMIN`)
  findOne(@Param('id_jadwal') id_jadwal: string) {
    return this.penjadwalanService.findOne(+id_jadwal);
  }

  @Put(':id_jadwal')
  @UseGuards(AuthGuard('jwt'), RoleGuard)
  @Roles(`ADMIN`)
  update(@Param('id_jadwal') id_jadwal: string, @Body() updatePenjadwalanDto: UpdatePenjadwalanDto) {
    return this.penjadwalanService.update(+id_jadwal , updatePenjadwalanDto);
  }

  @Delete(':id_jadwal')
  @UseGuards(AuthGuard('jwt'), RoleGuard)
  @Roles(`ADMIN`)
  remove(@Param('id_jadwal') id_jadwal: string) {
    return this.penjadwalanService.remove(+id_jadwal);
  }
}
