/*
  Warnings:

  - You are about to drop the column `Gender` on the `dosen` table. All the data in the column will be lost.
  - You are about to drop the column `nama` on the `dosen` table. All the data in the column will be lost.
  - You are about to drop the column `username` on the `dosen` table. All the data in the column will be lost.
  - The primary key for the `jadwal` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `dosenId` on the `jadwal` table. All the data in the column will be lost.
  - You are about to drop the column `id` on the `jadwal` table. All the data in the column will be lost.
  - You are about to drop the column `matakuliahId` on the `jadwal` table. All the data in the column will be lost.
  - You are about to drop the column `ruangan` on the `jadwal` table. All the data in the column will be lost.
  - The primary key for the `mahasiswa` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `mahasiswa` table. All the data in the column will be lost.
  - You are about to drop the column `jurusan` on the `mahasiswa` table. All the data in the column will be lost.
  - You are about to alter the column `nim` on the `mahasiswa` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Int`.
  - The primary key for the `matakuliah` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `matakuliah` table. All the data in the column will be lost.
  - You are about to drop the `pilihanmatakuliah` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[userId]` on the table `Dosen` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `jenis_kelamin` to the `Dosen` table without a default value. This is not possible if the table is not empty.
  - Added the required column `id_jadwal` to the `Jadwal` table without a default value. This is not possible if the table is not empty.
  - Added the required column `id_matakuliah` to the `Jadwal` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nidn` to the `Jadwal` table without a default value. This is not possible if the table is not empty.
  - Added the required column `alamat` to the `Mahasiswa` table without a default value. This is not possible if the table is not empty.
  - Added the required column `jenis_kelamin` to the `Mahasiswa` table without a default value. This is not possible if the table is not empty.
  - Added the required column `id_matakuliah` to the `Matakuliah` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `jadwal` DROP FOREIGN KEY `Jadwal_dosenId_fkey`;

-- DropForeignKey
ALTER TABLE `jadwal` DROP FOREIGN KEY `Jadwal_matakuliahId_fkey`;

-- DropForeignKey
ALTER TABLE `pilihanmatakuliah` DROP FOREIGN KEY `PilihanMatakuliah_jadwalId_fkey`;

-- DropForeignKey
ALTER TABLE `pilihanmatakuliah` DROP FOREIGN KEY `PilihanMatakuliah_mahasiswaId_fkey`;

-- DropForeignKey
ALTER TABLE `pilihanmatakuliah` DROP FOREIGN KEY `PilihanMatakuliah_matakuliahId_fkey`;

-- DropIndex
DROP INDEX `Jadwal_dosenId_fkey` ON `jadwal`;

-- DropIndex
DROP INDEX `Jadwal_matakuliahId_fkey` ON `jadwal`;

-- DropIndex
DROP INDEX `Mahasiswa_nim_key` ON `mahasiswa`;

-- AlterTable
ALTER TABLE `dosen` DROP COLUMN `Gender`,
    DROP COLUMN `nama`,
    DROP COLUMN `username`,
    ADD COLUMN `jenis_kelamin` ENUM('L', 'P') NOT NULL,
    ADD COLUMN `nama_dosen` VARCHAR(191) NOT NULL DEFAULT '',
    ADD COLUMN `userId` INTEGER NULL,
    MODIFY `nidn` INTEGER NOT NULL,
    MODIFY `alamat` VARCHAR(191) NOT NULL DEFAULT '';

-- AlterTable
ALTER TABLE `jadwal` DROP PRIMARY KEY,
    DROP COLUMN `dosenId`,
    DROP COLUMN `id`,
    DROP COLUMN `matakuliahId`,
    DROP COLUMN `ruangan`,
    ADD COLUMN `id_jadwal` INTEGER NOT NULL,
    ADD COLUMN `id_matakuliah` INTEGER NOT NULL,
    ADD COLUMN `nidn` INTEGER NOT NULL,
    ADD PRIMARY KEY (`id_jadwal`);

-- AlterTable
ALTER TABLE `mahasiswa` DROP PRIMARY KEY,
    DROP COLUMN `id`,
    DROP COLUMN `jurusan`,
    ADD COLUMN `alamat` VARCHAR(191) NOT NULL,
    ADD COLUMN `jenis_kelamin` ENUM('L', 'P') NOT NULL,
    MODIFY `nim` INTEGER NOT NULL,
    ADD PRIMARY KEY (`nim`);

-- AlterTable
ALTER TABLE `matakuliah` DROP PRIMARY KEY,
    DROP COLUMN `id`,
    ADD COLUMN `id_matakuliah` INTEGER NOT NULL,
    MODIFY `nama` VARCHAR(191) NOT NULL DEFAULT '',
    ADD PRIMARY KEY (`id_matakuliah`);

-- AlterTable
ALTER TABLE `user` MODIFY `username` VARCHAR(191) NULL,
    MODIFY `password` VARCHAR(191) NOT NULL DEFAULT '',
    MODIFY `role` ENUM('ADMIN', 'MAHASISWA', 'DOSEN') NOT NULL DEFAULT 'MAHASISWA';

-- DropTable
DROP TABLE `pilihanmatakuliah`;

-- CreateTable
CREATE TABLE `KRS` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nim` INTEGER NOT NULL,
    `id_jadwal` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE UNIQUE INDEX `Dosen_userId_key` ON `Dosen`(`userId`);

-- AddForeignKey
ALTER TABLE `Dosen` ADD CONSTRAINT `Dosen_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Jadwal` ADD CONSTRAINT `Jadwal_nidn_fkey` FOREIGN KEY (`nidn`) REFERENCES `Dosen`(`nidn`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Jadwal` ADD CONSTRAINT `Jadwal_id_matakuliah_fkey` FOREIGN KEY (`id_matakuliah`) REFERENCES `Matakuliah`(`id_matakuliah`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `KRS` ADD CONSTRAINT `KRS_nim_fkey` FOREIGN KEY (`nim`) REFERENCES `Mahasiswa`(`nim`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `KRS` ADD CONSTRAINT `KRS_id_jadwal_fkey` FOREIGN KEY (`id_jadwal`) REFERENCES `Jadwal`(`id_jadwal`) ON DELETE RESTRICT ON UPDATE CASCADE;
