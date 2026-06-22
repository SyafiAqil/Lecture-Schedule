import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { BcryptService } from 'src/bcrypt/bcrypt.service';
import { JwtService } from '@nestjs/jwt';
import { AuthDto } from './dto/auth-dto';
import { JenisKelamin, Role } from '@prisma/client';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly bcrypt: BcryptService,
    private readonly jwt: JwtService
  ) {
  }


  async login(AuthDto: AuthDto) {
    try {
      const { username, password } = AuthDto;
      const findExistingUser = await this.prisma.user.findUnique({
        where: { username }
      })
      if (!findExistingUser) {
        return {
          success: false,
          message: "username not found"
        }
      }
      const isMatchPassword = await this.bcrypt.comparePassword(password, findExistingUser.password)
      if (!isMatchPassword) {
        return {
          success: false,
          message: "wrong password"
        }
      }

      const token = this.jwt.sign({
        id: findExistingUser.id,
        username: findExistingUser.username,
        role: findExistingUser.role
      }
      )
      return {
        success: true,
        message: "login successful",
        data: {username, token, role: findExistingUser.role }
      }
    } catch (error) {
      return {
        success: false,
        message: `something wrong: ${error}`,
        data: null
      }

    }
  }

async registerAdmin(username: string, password: string) {
  
    try {
      // Cek apakah username sudah ada
      const existing = await this.prisma.user.findUnique({
        where: { username }
      });

      if (existing) {
        throw new Error('Username sudah digunakan');
      }

      // Hash password
    

      // Buat user admin
      const user = await this.prisma.user.create({
        data: {
          username,
          password: await this.bcrypt.hashPassword(password),
          role: 'ADMIN',
        },
      });

      console.log(` Admin registered: ${username}`);
      
      return {
        status: 'success',
        message: 'Admin berhasil dibuat',
        data: {
          id: user.id,
          username: user.username,
          role: user.role,
        },
      };

    } catch (error) {
      return {
        status: 'error',
        message: `Gagal membuat admin: ${error.message}`,
        data: null,
      };
    }
  }
}
      
