/*
  Warnings:

  - You are about to drop the column `username` on the `matakuliah` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX `Matakuliah_username_key` ON `matakuliah`;

-- AlterTable
ALTER TABLE `matakuliah` DROP COLUMN `username`;

-- AlterTable
ALTER TABLE `user` MODIFY `role` ENUM('ADMIN', 'MAHASISWA', 'DOSEN', 'MATKUL') NOT NULL DEFAULT 'MAHASISWA';
