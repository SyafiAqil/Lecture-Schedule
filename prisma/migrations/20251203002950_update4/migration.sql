/*
  Warnings:

  - You are about to drop the column `kode` on the `matakuliah` table. All the data in the column will be lost.
  - You are about to drop the column `nama` on the `matakuliah` table. All the data in the column will be lost.
  - Added the required column `id_dosen` to the `Matakuliah` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX `Matakuliah_kode_key` ON `matakuliah`;

-- AlterTable
ALTER TABLE `matakuliah` DROP COLUMN `kode`,
    DROP COLUMN `nama`,
    ADD COLUMN `id_dosen` INTEGER NOT NULL,
    ADD COLUMN `nama_matkul` VARCHAR(191) NOT NULL DEFAULT '';

-- AddForeignKey
ALTER TABLE `Matakuliah` ADD CONSTRAINT `Matakuliah_id_dosen_fkey` FOREIGN KEY (`id_dosen`) REFERENCES `Dosen`(`nidn`) ON DELETE RESTRICT ON UPDATE CASCADE;
