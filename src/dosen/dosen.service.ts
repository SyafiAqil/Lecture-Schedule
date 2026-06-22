import { Injectable } from '@nestjs/common';
import { CreateDosenDto } from './dto/create-dosen.dto';
import { UpdateDosenDto } from './dto/update-dosen.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { BcryptService } from 'src/bcrypt/bcrypt.service';
import { queryDosenDto } from './dto/query-dosen.sto';

@Injectable()
export class DosenService {
  constructor(
    private readonly bcrypt: BcryptService,
    private readonly prisma: PrismaService
  ) { }

  async create(dto: CreateDosenDto) {
    try {
      const { nama_dosen, alamat, jenis_kelamin, username, password, nidn } = dto;

      const checkExistingUser = await this.prisma.user.findUnique({ where: { username } });
      if (checkExistingUser) {
        return { success: false, message: 'Username already exists' };
      }


      const user = await this.prisma.user.create({
        data: {
          username,
          password: await this.bcrypt.hashPassword(password),
          role: 'DOSEN' 
        }
      });
      

      const dosen = await this.prisma.dosen.create({
        data: {
          nama_dosen,
          alamat,
          jenis_kelamin,
          nidn,
          userId: user.id,
          username: username
        },
        include: { user: true }
      });

      return {
        success: true,
        message: 'Dosen created successfully',
        data: dosen
      };
    } catch (error) {
      return {
        success: false,
        message: `Something went wrong: ${error.message}`,
        data: null
      };
    }
  }

  async findAll(queryDosenDto: any = {} ) {
    try {
      const { page, quantity, search } = queryDosenDto;
      const take = quantity ? Number(quantity) : undefined;
      const skip = page && take ? (Number(page) - 1) * take : undefined;

      const counts = await this.prisma.dosen.count({
        where: {
          OR: [
            { nama_dosen: { contains: search && '' } },
            { alamat: { contains: search && '' } }
          ]
        }
      });

      const dosens = await this.prisma.dosen.findMany({
        skip,
        take,
        where: {
          OR: [
            { nama_dosen: { contains: search || '' } },
            { alamat: { contains: search || '' } }
          ]
        },
        orderBy: { nama_dosen: 'asc' },
        include: { user: true }
      });

      return {
        success: true,
        message: 'Dosen loaded successfully',
        data: dosens,
        meta: { counts, page, quantity }
      };
    } catch (error) {
      return {
        success: false,
        message: `Something went wrong: ${error.message}`,
        data: null
      };
    }
  }

  async findOne(nidn: number) {
    try {
      const dosen = await this.prisma.dosen.findUnique({
        where: { nidn },
        include: { user: true }
      });

      if (!dosen) {
        return { success: false, message: 'Dosen not found', data: null };
      }

      return {
        success: true,
        message: 'Dosen found',
        data: dosen
      };
    } catch (error) {
      return {
        success: false,
        message: `Something went wrong: ${error.message}`,
        data: null
      };
    }
  }

  async update(nidn: number, dto: UpdateDosenDto) {
    try {
      const dosen = await this.prisma.dosen.findUnique({ where: { nidn } });
      if (!dosen) {
        return { success: false, message: 'Dosen not found', data: null };
      }

      const updated = await this.prisma.dosen.update({
        where: { nidn },
        data: {
          nama_dosen: dto.nama_dosen ?? dosen.nama_dosen,
          alamat: dto.alamat ?? dosen.alamat,
          jenis_kelamin: dto.jenis_kelamin ?? dosen.jenis_kelamin
        },
        include: { user: true }
      });

      return {
        success: true,
        message: 'Dosen updated successfully',
        data: updated
      };
    } catch (error) {
      return {
        success: false,
        message: `Something went wrong: ${error.message}`,
        data: null
      };
    }
  }

  async remove(nidn: number) {
    try {
      const dosen = await this.prisma.dosen.findUnique({ where: { nidn } });
      if (!dosen) {
        return { success: false, message: 'Dosen not found', data: null };
      }

      await this.prisma.dosen.delete({ where: { nidn } });

      return { success: true, message: 'Dosen deleted successfully' };
    } catch (error) {
      return {
        success: false,
        message: `Something went wrong: ${error.message}`,
          data: null
        };
    }
  }
}