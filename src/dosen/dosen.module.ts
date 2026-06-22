import { Module } from '@nestjs/common';
import { DosenService } from './dosen.service';
import { DosenController } from './dosen.controller';
import { PrismaService } from 'src/prisma/prisma.service';
import { BcryptService } from 'src/bcrypt/bcrypt.service';

@Module({
  controllers: [DosenController],
  providers: [DosenService, PrismaService, BcryptService],
})
export class DosenModule {}
