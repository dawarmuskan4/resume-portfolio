/*
  Warnings:

  - You are about to drop the `_ExperienceToProject` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "_ExperienceToProject" DROP CONSTRAINT "_ExperienceToProject_A_fkey";

-- DropForeignKey
ALTER TABLE "_ExperienceToProject" DROP CONSTRAINT "_ExperienceToProject_B_fkey";

-- AlterTable
ALTER TABLE "Project" ADD COLUMN     "type" TEXT;

-- DropTable
DROP TABLE "_ExperienceToProject";
