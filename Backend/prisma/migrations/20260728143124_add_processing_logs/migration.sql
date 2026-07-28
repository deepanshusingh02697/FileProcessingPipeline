/*
  Warnings:

  - You are about to drop the column `fileId` on the `ProcessingLog` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "ProcessingLog" DROP CONSTRAINT "ProcessingLog_fileId_fkey";

-- AlterTable
ALTER TABLE "ProcessingLog" DROP COLUMN "fileId";
