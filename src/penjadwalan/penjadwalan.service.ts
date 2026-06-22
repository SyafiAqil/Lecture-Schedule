import { Injectable } from '@nestjs/common';
import { CreatePenjadwalanDto } from './dto/create-penjadwalan.dto';
import { UpdatePenjadwalanDto } from './dto/update-penjadwalan.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { querymatakuliahDto } from 'src/matakuliah/dto/query-matakuliah.dto';

@Injectable()
export class PenjadwalanService {
  constructor(private readonly prisma: PrismaService) {}

 async create(dto: CreatePenjadwalanDto) {
  try {
    const { hari, jam_mulai, jam_selesai, nidn, id_matakuliah } = dto;

    // Cek apakah ada jadwal bentrok pada hari yang sama
    const existingJadwal = await this.prisma.jadwal.findMany({
      where: {
        hari,
        nidn, // cek bentrok per dosen (opsional)
      },
    });

    for (const jadwal of existingJadwal) {
      if (
        jam_mulai < jadwal.jam_selesai &&
        jadwal.jam_mulai < jam_selesai 
      ) {
        return {
          success: false,
          message: `Jadwal bentrok dengan jadwal lain: ${jadwal.hari} ${jadwal.jam_mulai} - ${jadwal.jam_selesai}`,
          data: null
        };
      }
    }

    // Jika tidak bentrok, buat jadwal baru
    const created = await this.prisma.jadwal.create({
      data: {
        id_jadwal: dto.id_jadwal,
        hari,
        jam_mulai,
        jam_selesai,
        nidn : dto.nidn,
        id_matakuliah: dto.id_matakuliah,
      },
      include: {
        dosen: true,
        matakuliah: true
      }
    });

    return {
      success: true,
      message: 'Jadwal created successfully',
      data: created
    };

  } catch (error) {
    return {
      success: false,
      message: `Something went wrong: ${error.message}`,
      data: null
    };
  }
}

async findAll() {
    try {
      const jadwals = await this.prisma.jadwal.findMany({
        include: {
          dosen: true,
          matakuliah: true,
        },
      });

      return {
        success: true,
        message: 'Jadwals loaded successfully',
        data: jadwals,
      };
    } catch (error) {
      return {
        success: false,
        message: `Something went wrong: ${error.message}`,
        data: null,
      };
    }
  }

  async findOne(id_jadwal: number) {
    try {
      const jadwal = await this.prisma.jadwal.findUnique({
        where: { id_jadwal },
        include: {
          dosen: true,
          matakuliah: true,
        },
      });

      if (!jadwal) {
        return {
          success: false,
          message: 'Jadwal not found',
          data: null,
        };
      }

      return {
        success: true,
        message: 'Jadwal found',
        data: jadwal,
      };
    } catch (error) {
      return {
        success: false,
        message: `Something went wrong: ${error.message}`,
        data: null,
      };
    }
  }


  async update(id: number, dto: UpdatePenjadwalanDto) {
    try {
      const jadwal = await this.prisma.jadwal.findUnique({ where: { id_jadwal: id } });

      if (!jadwal) {
        return {
          success: false,
          message: 'Jadwal not found',
          data: null,
        };
      }

      const updated = await this.prisma.jadwal.update({
        where: { id_jadwal: id },
        data: {
          hari: dto.hari ?? jadwal.hari,
          jam_mulai: dto.jam_mulai ?? jadwal.jam_mulai,
          jam_selesai: dto.jam_selesai ?? jadwal.jam_selesai,
          nidn: dto.nidn ?? jadwal.nidn,
          id_matakuliah: dto.id_matakuliah ?? jadwal.id_matakuliah,
        },
        include: {
          dosen: true,
          matakuliah: true,
        },
      });

      return {
        success: true,
        message: 'Jadwal updated successfully',
        data: updated,
      };
    } catch (error) {
      return {
        success: false,
        message: `Something went wrong: ${error.message}`,
        data: null,
      };
    }
  }

   async remove(id: number) {
    try {
      const jadwal = await this.prisma.jadwal.findUnique({ where: { id_jadwal: id } });

      if (!jadwal) {
        return {
          success: false,
          message: 'Jadwal not found',
          data: null,
        };
      }

      await this.prisma.jadwal.delete({ where: { id_jadwal: id } });

      return {
        success: true,
        message: 'Jadwal deleted successfully',
        data: null,
      };
    } catch (error) {
      return {
        success: false,
        message: `Something went wrong: ${error.message}`,
        data: null,
      };
    }
  }
}

