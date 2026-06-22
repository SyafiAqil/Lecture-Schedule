/*
  Warnings:

  - The primary key for the `dosen` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `dosen` table. All the data in the column will be lost.
  - You are about to alter the column `nidn` on the `dosen` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Int`.
  - Added the required column `alamat` to the `Dosen` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `jadwal` DROP FOREIGN KEY `Jadwal_dosenId_fkey`;

-- DropIndex
DROP INDEX `Dosen_nidn_key` ON `dosen`;

-- DropIndex
DROP INDEX `Jadwal_dosenId_fkey` ON `jadwal`;

-- AlterTable
ALTER TABLE `dosen` DROP PRIMARY KEY,
    DROP COLUMN `id`,
    ADD COLUMN `Gender` ENUM('laki', 'perempuan') NOT NULL DEFAULT 'laki',
    ADD COLUMN `alamat` VARCHAR(191) NOT NULL,
    ADD COLUMN `username` VARCHAR(191) NOT NULL DEFAULT '',
    MODIFY `nidn` INTEGER NOT NULL AUTO_INCREMENT,
    ADD PRIMARY KEY (`nidn`);

-- AddForeignKey
ALTER TABLE `Jadwal` ADD CONSTRAINT `Jadwal_dosenId_fkey` FOREIGN KEY (`dosenId`) REFERENCES `Dosen`(`nidn`) ON DELETE RESTRICT ON UPDATE CASCADE;
