-- CreateTable
CREATE TABLE "ContentFingerprint" (
    "id" TEXT NOT NULL,
    "crawlResultId" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "domain" TEXT NOT NULL,
    "contentHash" TEXT NOT NULL,
    "simhash" TEXT NOT NULL,
    "ngramHashes" TEXT[],
    "sentenceHashes" TEXT[],
    "paragraphCount" INTEGER NOT NULL,
    "sentenceCount" INTEGER NOT NULL,
    "wordCount" INTEGER NOT NULL,
    "uniqueNgramRatio" DOUBLE PRECISION,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ContentFingerprint_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ContentFingerprint_crawlResultId_key" ON "ContentFingerprint"("crawlResultId");

-- CreateIndex
CREATE INDEX "ContentFingerprint_contentHash_idx" ON "ContentFingerprint"("contentHash");

-- CreateIndex
CREATE INDEX "ContentFingerprint_simhash_idx" ON "ContentFingerprint"("simhash");

-- CreateIndex
CREATE INDEX "ContentFingerprint_domain_idx" ON "ContentFingerprint"("domain");

-- AddForeignKey
ALTER TABLE "ContentFingerprint" ADD CONSTRAINT "ContentFingerprint_crawlResultId_fkey" FOREIGN KEY ("crawlResultId") REFERENCES "CrawlResult"("id") ON DELETE CASCADE ON UPDATE CASCADE;
