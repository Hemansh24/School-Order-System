CREATE TYPE "ExecutiveSource" AS ENUM ('executive', 'bookseller', 'christian');
ALTER TABLE "school_executive_defaults"
  ADD COLUMN "executive_source" "ExecutiveSource" NOT NULL DEFAULT 'executive',
  ADD COLUMN "bookseller_executive_id" INTEGER,
  ADD COLUMN "christian_incumbent_id" INTEGER;
ALTER TABLE "order_school_executives"
  ADD COLUMN "executive_source" "ExecutiveSource" NOT NULL DEFAULT 'executive',
  ADD COLUMN "bookseller_executive_id" INTEGER,
  ADD COLUMN "christian_incumbent_id" INTEGER;
