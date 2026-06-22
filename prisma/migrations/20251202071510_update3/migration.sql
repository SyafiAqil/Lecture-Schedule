/*
  Warnings:

  - A unique constraint covering the columns `[username]` on the table `Dosen` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `username` to the `Dosen` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `dosen` ADD COLUMN `username` VARCHAR(191) NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX `Dosen_username_key` ON `Dosen`(`username`);
