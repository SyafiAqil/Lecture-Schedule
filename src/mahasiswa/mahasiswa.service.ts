import { Injectable } from '@nestjs/common';
import { CreateMahasiswaDto } from './dto/create-mahasiswa.dto';
import { UpdateMahasiswaDto } from './dto/update-mahasiswa.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { BcryptService } from 'src/bcrypt/bcrypt.service';
import { PilihKrsDto } from './dto/pilih-krs-mahasiswa.dto';

@Injectable()
export class MahasiswaService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly bcrypt: BcryptService
  ) { }

  async create(createMahasiswaDto: CreateMahasiswaDto) {
    try {
      const { nim, nama, jenis_kelamin, alamat, username, password } = createMahasiswaDto;

      const checkExistingUser = await this.prisma.user.findUnique({
        where: { username }
      });
      if (checkExistingUser) {
        return {
          success: false,
          message: 'Username already exists',
        }
      }

      const user = await this.prisma.user.create({
        data: {
          username,
          password: await this.bcrypt.hashPassword(password),
          role: 'MAHASISWA'
        }
      })

      const mahasiswa = await this.prisma.mahasiswa.create({
        data: {
          nim,
          nama,
          jenis_kelamin,
          alamat,
          userId: user.id,
        },
        include: { user: true }
      })

      return {
        success: true,
        message: 'Mahasiswa created successfully',
        data: mahasiswa
      }
    } catch (error) {
      return {
        success: false,
        message: `something went wrong: ${error.message}`,
        data: null
      }
    }
  }

  async findAll(queryMahasiswaDto: any = {}) {
    try {
      const { page, quantity, search } = queryMahasiswaDto;
      const take = quantity ? Number(quantity) : undefined;
      const skip = page && take ? (Number(page) - 1) * take : undefined;

      const counts = await this.prisma.mahasiswa.count({
        where: {
          OR: [
            { nama: { contains: search && '' } },
            { alamat: { contains: search && '' } }
          ]
        }
      });

      const mahasiswa = await this.prisma.mahasiswa.findMany({
        skip,
        take,
        where: {
          OR: [
            { nama: { contains: search || '' } },
            { alamat: { contains: search || '' } }
          ]
        },
        orderBy: { nama: 'asc' },
        include: { user: true }
      })

      return {
        success: true,
        message: 'Mahasiswa loaded successfully',
        data: mahasiswa,
        meta: {
          counts, page, quantity
        }
      }

    } catch (error) {
      return{
        success: false,
        message: `something went wrong: ${error.message}`,
        data: null
      }
    }
  }

  async findOne(nim: number) {
    try {
    const mahasiswa = await this.prisma.mahasiswa.findUnique({
      where: { nim },
      include: { user: true }
    })

    if (!mahasiswa) {
      return {
        success: false,
        message: 'Mahasiswa not found',
        data: null
      }
    }

    return {
      success: true,
      message: 'Mahasiswa found',
      data: mahasiswa
    }

    } catch (error) {
      return {
        success: false,
        message: `something went wrong: ${error.message}`,
        data: null
      }
    }
  }

  async update(nim: number, updateMahasiswaDto: UpdateMahasiswaDto) {
    try {
      const mahasiswa = await this.prisma.mahasiswa.findUnique({ 
        where: { nim }
       });

       if (!mahasiswa) {
        return {
          success: false,
          message: 'Mahasiswa not found',
          data: null 
        }
       }

       const updated = await this.prisma.mahasiswa.update({
        where: { nim},
        data: {
          nama: updateMahasiswaDto.nama ?? mahasiswa.nama,
          jenis_kelamin: updateMahasiswaDto.jenis_kelamin ?? mahasiswa.jenis_kelamin,
          alamat: updateMahasiswaDto.alamat ?? mahasiswa.alamat,
        },
        include: { user: true }
       })
       return {
        success: true,
        message: 'Mahasiswa updated successfully',
        data: updated
       }
    } catch (error) {
      return{
        success: false,
        message: `something went wrong: ${error.message}`,
        data: null
      }
    }
  }

  async remove(nim: number) {
    try {
      const mahasiswa = await this.prisma.mahasiswa.findUnique({ where: { nim } });

      if (!mahasiswa) {
        return {
          success: false,
          message: 'Mahasiswa not found',
          data: null
        }
      }

      await this.prisma.mahasiswa.delete({ where: { nim } });

      return {
        success: true,
        message: 'Mahasiswa deleted successfully',
        data: null
      }

    } catch (error) {
      return {
        success: false,
        message: `something went wrong: ${error.message}`,
        data: null
      }
    }
  }
  async pilihKrs(dto: PilihKrsDto) {
  try {
    const { nim, id_jadwal } = dto;

    const jadwal = await this.prisma.jadwal.findMany({
      where: { id_jadwal: { in: id_jadwal }},
      include: { matakuliah: true }
    });

    const totalSKS = jadwal.reduce((s, j) => s + j.matakuliah.sks, 0);

    if (totalSKS < 15) return { success:false, message:"Total SKS kurang dari 15", data:totalSKS };
    if (totalSKS > 23) return { success:false, message:"Total SKS lebih dari 23", data:totalSKS };

    // Cek bentrok jadwal
    for (let i = 0; i < jadwal.length; i++) {
      for (let j = i + 1; j < jadwal.length; j++) {
        if (
          jadwal[i].hari === jadwal[j].hari &&
          jadwal[i].jam_mulai < jadwal[j].jam_selesai &&
          jadwal[j].jam_mulai < jadwal[i].jam_selesai
        ) {
          return {
            success: false,
            message: `Jadwal bentrok ${jadwal[i].matakuliah.nama_matkul} dan ${jadwal[j].matakuliah.nama_matkul}`,
            data: null
          };
        }
      }
    }

    // Simpan KRS
    for (const id of id_jadwal) {
      await this.prisma.kRS.create({
        data: { nim, id_jadwal: id }
      });
    }

    return { success: true, message: "KRS berhasil disimpan", totalSKS };

  } catch (error) {
    return { success:false, message:error.message, data:null };
  }
}

async lihatJadwal(nim: number) {
  try {
    const data = await this.prisma.kRS.findMany({
      where: { nim },
      include: {
        jadwal: {
          include: { matakuliah: true, dosen: true }
        }
      }
    });

    if (!data.length) {
      return { success:false, message:"Belum ada KRS diambil", data: null };
    }

    return { success:true, message:"Jadwal ditemukan", data };

  } catch (error) {
    return { success:false, message:error.message, data:null };
  }
}

async analisisKRS(limit: number = 5) {
  try {
    // Hitung jumlah KRS yang diambil tiap jadwal
    const ranking = await this.prisma.kRS.groupBy({
      by: ['id_jadwal'],
      _count: { id: true },
      orderBy: { _count: { id: 'desc' }},
      take: limit
    });

    if (!ranking.length) {
      return {
        success: false,
        message: "Belum ada data KRS untuk dianalisis",
        data: null
      };
    }

    const result = await Promise.all(
      ranking.map(async (item) => {
        const jadwalDetail = await this.prisma.jadwal.findUnique({
          where: { id_jadwal: item.id_jadwal },
          include: {
            matakuliah: true,
            dosen: true
          }
        });

        return {
          id_jadwal: item.id_jadwal,
          totalDipilih: item._count.id,
          matakuliah: jadwalDetail?.matakuliah.nama_matkul,
          sks: jadwalDetail?.matakuliah.sks,
          dosen: jadwalDetail?.dosen.nama_dosen,
          nidn: jadwalDetail?.dosen.nidn
        };
      })
    );

    return {
      success: true,
      message: "Analisis KRS berhasil diproses",
      data: result
    };

  } catch (error) {
    return {
      success: false,
      message: `Something went wrong: ${error.message}`,
      data: null
    };
  }
}


}
