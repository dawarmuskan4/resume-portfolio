/*
  Warnings:

  - You are about to drop the `Skill` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_ProjectToTools` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_SkillToUser` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "_ProjectToTools" DROP CONSTRAINT "_ProjectToTools_A_fkey";

-- DropForeignKey
ALTER TABLE "_ProjectToTools" DROP CONSTRAINT "_ProjectToTools_B_fkey";

-- DropForeignKey
ALTER TABLE "_SkillToUser" DROP CONSTRAINT "_SkillToUser_A_fkey";

-- DropForeignKey
ALTER TABLE "_SkillToUser" DROP CONSTRAINT "_SkillToUser_B_fkey";

-- AlterTable
ALTER TABLE "Project" ADD COLUMN     "link" TEXT;

-- AlterTable
ALTER TABLE "Tools" ADD COLUMN     "cardVariant" TEXT,
ALTER COLUMN "title" DROP NOT NULL,
ALTER COLUMN "description" DROP NOT NULL;

-- DropTable
DROP TABLE "Skill";

-- DropTable
DROP TABLE "_ProjectToTools";

-- DropTable
DROP TABLE "_SkillToUser";

-- CreateTable
CREATE TABLE "TechList" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "image" TEXT NOT NULL,
    "type" TEXT NOT NULL,

    CONSTRAINT "TechList_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_ExperienceToTechList" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_ExperienceToTechList_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_ExperienceToProject" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_ExperienceToProject_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_TechListToUser" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_TechListToUser_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_TechListToTools" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_TechListToTools_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_AboutToTechList" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_AboutToTechList_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_ProjectToTechList" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_ProjectToTechList_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_ExperienceToTechList_B_index" ON "_ExperienceToTechList"("B");

-- CreateIndex
CREATE INDEX "_ExperienceToProject_B_index" ON "_ExperienceToProject"("B");

-- CreateIndex
CREATE INDEX "_TechListToUser_B_index" ON "_TechListToUser"("B");

-- CreateIndex
CREATE INDEX "_TechListToTools_B_index" ON "_TechListToTools"("B");

-- CreateIndex
CREATE INDEX "_AboutToTechList_B_index" ON "_AboutToTechList"("B");

-- CreateIndex
CREATE INDEX "_ProjectToTechList_B_index" ON "_ProjectToTechList"("B");

-- AddForeignKey
ALTER TABLE "_ExperienceToTechList" ADD CONSTRAINT "_ExperienceToTechList_A_fkey" FOREIGN KEY ("A") REFERENCES "Experience"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ExperienceToTechList" ADD CONSTRAINT "_ExperienceToTechList_B_fkey" FOREIGN KEY ("B") REFERENCES "TechList"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ExperienceToProject" ADD CONSTRAINT "_ExperienceToProject_A_fkey" FOREIGN KEY ("A") REFERENCES "Experience"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ExperienceToProject" ADD CONSTRAINT "_ExperienceToProject_B_fkey" FOREIGN KEY ("B") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_TechListToUser" ADD CONSTRAINT "_TechListToUser_A_fkey" FOREIGN KEY ("A") REFERENCES "TechList"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_TechListToUser" ADD CONSTRAINT "_TechListToUser_B_fkey" FOREIGN KEY ("B") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_TechListToTools" ADD CONSTRAINT "_TechListToTools_A_fkey" FOREIGN KEY ("A") REFERENCES "TechList"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_TechListToTools" ADD CONSTRAINT "_TechListToTools_B_fkey" FOREIGN KEY ("B") REFERENCES "Tools"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_AboutToTechList" ADD CONSTRAINT "_AboutToTechList_A_fkey" FOREIGN KEY ("A") REFERENCES "About"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_AboutToTechList" ADD CONSTRAINT "_AboutToTechList_B_fkey" FOREIGN KEY ("B") REFERENCES "TechList"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ProjectToTechList" ADD CONSTRAINT "_ProjectToTechList_A_fkey" FOREIGN KEY ("A") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ProjectToTechList" ADD CONSTRAINT "_ProjectToTechList_B_fkey" FOREIGN KEY ("B") REFERENCES "TechList"("id") ON DELETE CASCADE ON UPDATE CASCADE;
