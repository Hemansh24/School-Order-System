ALTER TYPE "CommissionPartyType" ADD VALUE 'organisation_incumbent';
ALTER TYPE "CommissionPartyType" ADD VALUE 'christian_incumbent';
ALTER TABLE "order_sheet_1"
  ADD COLUMN "commission_organisation_incumbent_id" INTEGER,
  ADD COLUMN "commission_christian_incumbent_id" INTEGER,
  ADD COLUMN "commission_organisation_code" TEXT;
