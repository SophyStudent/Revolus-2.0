-- AlterTable
ALTER TABLE "CrawlResult" ALTER COLUMN "auditId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Issue" ALTER COLUMN "auditId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Metric" ALTER COLUMN "auditId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Recommendation" ALTER COLUMN "auditId" DROP NOT NULL;
