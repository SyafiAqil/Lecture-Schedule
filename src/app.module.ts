import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { BcryptModule } from './bcrypt/bcrypt.module';
import { AuthModule } from './auth/auth.module';
import { DosenModule } from './dosen/dosen.module';
import { MahasiswaModule } from './mahasiswa/mahasiswa.module';
import { MatakuliahModule } from './matakuliah/matakuliah.module';
import { PenjadwalanModule } from './penjadwalan/penjadwalan.module';

@Module({
  imports: [PrismaModule, BcryptModule, AuthModule, DosenModule, MahasiswaModule, MatakuliahModule, PenjadwalanModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
