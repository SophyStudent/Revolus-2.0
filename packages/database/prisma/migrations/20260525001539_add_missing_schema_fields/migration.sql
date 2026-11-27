-- AlterTable
ALTER TABLE "Issue" ADD COLUMN     "metricValue" JSONB,
ADD COLUMN     "scanId" TEXT,
ADD COLUMN     "type" TEXT;

-- AlterTable
ALTER TABLE "Metric" ADD COLUMN     "scanId" TEXT;

-- AlterTable
ALTER TABLE "Recommendation" ADD COLUMN     "difficulty" TEXT,
ADD COLUMN     "scanId" TEXT;

-- AlterTable
ALTER TABLE "ScanResult" ADD COLUMN     "metricId" TEXT;

-- AddForeignKey
ALTER TABLE "ScanResult" ADD CONSTRAINT "ScanResult_metricId_fkey" FOREIGN KEY ("metricId") REFERENCES "Metric"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Metric" ADD CONSTRAINT "Metric_scanId_fkey" FOREIGN KEY ("scanId") REFERENCES "Scan"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Issue" ADD CONSTRAINT "Issue_scanId_fkey" FOREIGN KEY ("scanId") REFERENCES "Scan"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Recommendation" ADD CONSTRAINT "Recommendation_scanId_fkey" FOREIGN KEY ("scanId") REFERENCES "Scan"("id") ON DELETE CASCADE ON UPDATE CASCADE;
