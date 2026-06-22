import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Put } from '@nestjs/common';
import { DosenService } from './dosen.service';
import { CreateDosenDto } from './dto/create-dosen.dto';
import { UpdateDosenDto } from './dto/update-dosen.dto';
import { AuthGuard } from '@nestjs/passport/dist/auth.guard';
import { queryDosenDto } from './dto/query-dosen.sto';
import { RoleGuard, Roles } from 'src/helper/roles-guard';

@Controller('dosen')
export class DosenController {
  constructor(private readonly dosenService: DosenService) { }

  @Post()
  create(@Body() createDosenDto: CreateDosenDto) {
    return this.dosenService.create(createDosenDto);
  }

  @Get()
  @UseGuards(AuthGuard('jwt'), RoleGuard)
  @Roles(`DOSEN`, `ADMIN`)
  findAll(@Body() queryDosenDto: any) {
    return this.dosenService.findAll(queryDosenDto);
  }

  @Get(':nidn')
  @UseGuards(AuthGuard('jwt'), RoleGuard)
  @Roles(`DOSEN`, `ADMIN`)
  findOne(@Param('nidn') nidn: string) {
    return this.dosenService.findOne(Number(nidn));
  }

  @Put(':nidn')
  @UseGuards(AuthGuard('jwt'), RoleGuard)
  @Roles(`DOSEN`, `ADMIN`)
  update(@Param('nidn') nidn: string, @Body() updateDosenDto: UpdateDosenDto) {
    return this.dosenService.update(Number(nidn), updateDosenDto);
  }

  @Delete(':nidn')
  @UseGuards(AuthGuard('jwt'), RoleGuard)
  @Roles(`DOSEN`, `ADMIN`)
  remove(@Param('nidn') nidn: string) {
    return this.dosenService.remove(Number(nidn));
  }
}
