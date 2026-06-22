import { Module } from '@nestjs/common';
import { MatakuliahService } from './matakuliah.service';
import { MatakuliahController } from './matakuliah.controller';
import { PrismaService } from 'src/prisma/prisma.service';
import { BcryptModule } from 'src/bcrypt/bcrypt.module';
import { BcryptService } from 'src/bcrypt/bcrypt.service';

@Module({
  controllers: [MatakuliahController],
  providers: [MatakuliahService,PrismaService,BcryptService],
})
export class MatakuliahModule {}
