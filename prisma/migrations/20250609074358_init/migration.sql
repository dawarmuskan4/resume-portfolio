-- AlterTable
ALTER TABLE "Experience" ADD COLUMN     "isCurrent" BOOLEAN DEFAULT false;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "isCurrent" BOOLEAN DEFAULT true;
