CREATE TABLE "christian_incumbents" (
    "christian_incumbent_id" SERIAL NOT NULL,
    "organisation_code" TEXT NOT NULL,
    "incumbent_code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "religious_hierarchy_1" TEXT,
    "religious_hierarchy_2" TEXT,
    "contact_1" TEXT,
    "contact_2" TEXT,
    "email" TEXT,
    "source_spreadsheet_id" TEXT NOT NULL,
    "source_sheet_id" INTEGER NOT NULL,
    "source_sheet_row" INTEGER NOT NULL,
    "source_values" JSONB NOT NULL,
    "imported_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "christian_incumbents_pkey" PRIMARY KEY ("christian_incumbent_id")
);
CREATE UNIQUE INDEX "christian_incumbents_source_key" ON "christian_incumbents"("source_spreadsheet_id", "source_sheet_id", "source_sheet_row");
CREATE INDEX "christian_incumbents_organisation_code_idx" ON "christian_incumbents"("organisation_code");
CREATE INDEX "christian_incumbents_incumbent_code_idx" ON "christian_incumbents"("incumbent_code");
