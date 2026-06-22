import { Injectable } from '@nestjs/common';
import { CreateMatakuliahDto } from './dto/create-matakuliah.dto';
import { UpdateMatakuliahDto } from './dto/update-matakuliah.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { BcryptService } from 'src/bcrypt/bcrypt.service';
import { IS_ETHEREUM_ADDRESS } from 'class-validator';

@Injectable()
export class MatakuliahService {
  constructor(
    private readonly bcrypt: BcryptService,
        private readonly prisma: PrismaService
  ){}
  async  create(createMatakuliahDto: CreateMatakuliahDto) {
   try {
     const { nama_matkul,id_dosen, sks,id_matakuliah } = createMatakuliahDto
    const checkExistingUser = await this.prisma.user.findUnique({ where: { id: id_matakuliah } });
    if (checkExistingUser) {
      return { success: false, message: 'id already exists' };
    }
   
    const admin = await this.prisma.user.create({
      data: {
        id: id_matakuliah,
        role: 'MATKUL'
      }
    })

    const matakuliah = await this.prisma.matakuliah.create({
      data:{
        id_matakuliah: admin.id,
        nama_matkul,
        sks,
        id_dosen,

      },
      include: { dosen: true }
    })

    return {
      success: true,
      message: 'Matakuliah created successfully',
      data: matakuliah
    }

   } catch (error) {
    return{
      success: false,
      message: `Something went wrong: ${error.message}`,
      data: null
    }
   }
  }

  async findAll(querymatakuliahDto: any = {}) {
    try {
      const { page, quantity, search } = querymatakuliahDto;
      const take = quantity ? Number(quantity) : undefined;
      const skip = page && take ? (Number(page) - 1) * take : undefined;

      const counts = await this.prisma.matakuliah.count({
        where: {
          OR: [
            { nama_matkul: { contains: search && '' }},
            { sks: search ? Number(search) : undefined }
          ]
        }
      })

      const matakuliah = await this.prisma.matakuliah.findMany({
        skip,
        take,
        where: {
          OR: [
            { nama_matkul: { contains: search || '' }},
            { sks: search ? Number(search) : undefined }
          ]
        }
      })

      return {
        success: true,
        message: 'Matakuliah fetched successfully',
        data: matakuliah,
        meta: {counts, page, quantity }
      }

    } catch (error) {
      return {
        success: false,
        message: `Something went wrong: ${error.message}`,
        data: null
      }
    }
  }

  async findOne(id_matakuliah: number) {
   try {
    const matakuliah = await this.prisma.matakuliah.findUnique({
      where: { id_matakuliah },
    })

    if (!matakuliah) {
      return {
        success: false,
        message: 'Matakuliah not found',
        data: null
      }
    }

   } catch (error) {
    return {
      success: false,
      message: `Something went wrong: ${error.message}`,
      data: null
    }
   }
  }

  async update(id_matakuliah: number, updateMatakuliahDto: UpdateMatakuliahDto) {
    try {
      const matakuliah = await this.prisma.matakuliah.findUnique({
        where: { id_matakuliah },
      })

      if (!matakuliah) {
        return {
          success: false,
          message: 'Matakuliah not found',
          data: null
        }
      }

      const updatedMatakuliah = await this.prisma.matakuliah.update({
        where: { id_matakuliah },
        data: updateMatakuliahDto,
        include: { dosen: true }
      });

      return {
        success: true,
        message: 'Matakuliah updated successfully',
        data: updatedMatakuliah
      };

    } catch (error) {
      return {
        success: false,
        message: `Something went wrong: ${error.message}`,
        data: null
      }
    }
  }

  async   remove(id_matakuliah: number) {
    try {
      const matakuliah = await this.prisma.matakuliah.findUnique({
        where: { id_matakuliah },
      })

      if (!matakuliah) {
        return {
          success: false,
          message: 'Matakuliah not found',
          data: null
        }
      }

      await this.prisma.matakuliah.delete({ where: { id_matakuliah } });
      return {
        success: true,
        message: 'Matakuliah deleted successfully',
        data: null
      };

    } catch (error) {
      return {
        success: false,
        message: `Something went wrong: ${error.message}`,
        data: null
      }
    }
  }
}
