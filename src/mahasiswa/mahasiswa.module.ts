import { Global, Module } from '@nestjs/common';
import { MahasiswaService } from './mahasiswa.service';
import { MahasiswaController } from './mahasiswa.controller';
import { BcryptService } from 'src/bcrypt/bcrypt.service';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  controllers: [MahasiswaController],
  providers: [MahasiswaService,BcryptService,PrismaService],
})
export class MahasiswaModule {}
