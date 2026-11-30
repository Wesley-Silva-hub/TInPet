-- CreateEnum
CREATE TYPE "ReportContentType" AS ENUM ('POST', 'COMMENT', 'STORY', 'EVENT', 'REVIEW', 'MESSAGE');

-- AlterEnum
ALTER TYPE "ReportReason" ADD VALUE 'CHILD_SAFETY';

-- AlterTable
ALTER TABLE "reports" ADD COLUMN     "content_excerpt" VARCHAR(500) NOT NULL DEFAULT '',
ADD COLUMN     "content_id" UUID,
ADD COLUMN     "content_image_key" TEXT,
ADD COLUMN     "content_type" "ReportContentType";

