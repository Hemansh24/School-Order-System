# School Book Order Operations Dashboard

Next.js App Router application for school-book order processing with the required Order Sheet 1 -> descriptive school/group or ambiguous entry -> Order Sheet 3 workflow.

## Stack

- Next.js App Router, React, TypeScript
- Tailwind CSS custom UI
- PostgreSQL with Prisma migrations
- Zod validation on the server and React Hook Form validation on the client
- Server Actions for order mutations

## Workflow Rules Implemented

- Each order uses one stable `order_no`; editing it before finalization never changes that number.
- Descriptive orders create only Order Sheet 2A rows.
- Ambiguous orders create only Order Sheet 2B2 item quantities.
- Ambiguous quantities are not forced into school-wise allocations.
- Finalization creates Order Sheet 3 rows from either 2A or 2B2.
- Order Sheet 3 has its own `order_sheet_3_id`, plus `source_type` and `source_id`.
- Finalized orders are protected from direct edits.
- Bookseller discounts are saved on each order. New orders suggest the bookseller's actual discount (or committed discount when no actual discount exists). Changing the discount while creating or editing an order updates the default only when the order is successfully saved. Unrelated edits retain the saved discount without changing the default. Reorders copy their source discount without updating the bookseller; historical orders without a saved value show "Discount not recorded." An explicitly blank discount is distinct from an unrecorded value. Sheet 3 item discount percentages remain separate.
- **Place Reorder** on a normal order opens a new order with the same billing, end users, executives, commission, contacts, and order notes. Select fresh items and quantities; shipping and expected delivery can change. Saving assigns a new order number and draft status, links to the original order, and sets placed/received dates to today in India and the session to the current session. Fulfillment records are not copied. Group reporting containers and legacy direct group orders cannot be reordered; reorder their normal PT orders separately.

## Setup

### School executives

Descriptive orders support one optional Executive per end school in Sheet 2, including
individual, multiple-school, and group entries. Search by name or incumbent code, or
enter a custom name. Saving a changed or cleared assignment also updates the school's
default for future orders. Existing order assignments preserve their saved names.
Defaults use PR identity and survive school master refreshes and PT conversion.

After applying migrations, import the Adv-Ambassadors directory into local Postgres:

```powershell
npm run executives:import
npm run executives:import -- --apply
```

The first command previews; the second upserts by incumbent code without deleting
existing executives. This uses Google Sheets read credentials, with optional
`EXECUTIVES_SHEET_ID` and `EXECUTIVES_SHEET_RANGE` overrides. For a connector export,
pass `--file <path.json>` containing a rows array or `{ "values": [...] }`, including
the source headers. The entire input is validated before database writes. Custom
names remain assignments and do not create directory entries. Imports are manual.

### Prerequisites

- Git
- Node.js 22 LTS and npm
- PostgreSQL with a running server
- Network access to Firebase project `system-order-34c0a`

### Fresh clone

1. Clone the repository and enter it:

```bash
git clone <repository-url>
cd order
```

2. Install the exact dependency versions from the lockfile:

```bash
npm ci
```

3. Create the PostgreSQL database:

```sql
CREATE DATABASE school_order_management;
```

4. Copy `.env.example` to `.env`. On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Update `DATABASE_URL` in `.env` if the PostgreSQL username, password, host, port, or database name differs from the example.

5. Apply the committed database migrations:

```bash
npm run prisma:deploy
```

6. Import shared schools, vendors, and items from Firebase Data Connect:

```bash
npm run master-data:sync
```

The import order is significant: organisations must exist before bookseller-school mappings are created. Organisation imports update records in place by PR code, preserving IDs, local contact-person details, locally assigned PT codes, records absent from the source, and bookseller links. Vendor and item imports retain their own refresh behavior. These Firebase imports require no Google Sheets credentials, but the GS refresh at the end of `master-data:sync` requires Google Sheets read access.

`npm run organisations:import` imports the shared Firebase/Data Connect organisations. `schools:sync` remains a compatibility alias. The import commits 50 organisations per transaction and prints progress after each commit, so the full refresh can take longer than the two-minute transaction limit. Conflicting PT reassignment rolls back the current batch and stops the import; earlier batches remain saved. Errors identify the PR code and committed row count. Fix the reported error and rerun `npm run master-data:sync` to refresh the organisations and continue the remaining steps safely. `organisations:sync` remains the separate Google Sheets refresh and uses the same identity-preserving upsert rules.

### Bookseller actual discounts

`actual_discount` is nullable source text in shared `booksellers` and local `vendors`; values such as `45% Gross` are preserved. The Vendors page displays this field read-only.

Preview, then apply the discount-only import after deploying the Data Connect schema/operations and applying Prisma migrations:

```bash
npx tsx scripts/import-bookseller-discounts.ts
npx tsx scripts/import-bookseller-discounts.ts --apply
```

The importer reads the linked Bookseller tab with Sheets read credentials and uses Firebase Admin credentials (Application Default Credentials or `FIREBASE_ADMIN_SERVICE_ACCOUNT_FILE`) for shared updates. An authenticated connector export, including headers, can be used with `--file tmp/bookseller-discounts.json`. It updates matching records in place, verifies shared writes before updating local vendors, and saves a backup under `tmp/bookseller-discount-backups/`. Duplicate code/subcode matches require verified source-row identity; unmatched records are reported and retained. A repeated import changes only differing values. If a shared update fails, local updates do not run; fix the failure and rerun to resume.

Duplicate source keys can also be resolved by matching both address and incumbent code when historical source-row numbers differ. Unmatched duplicate locations are reported, never assigned another location's discount.

Run matching checks with `node --import tsx --test lib/bookseller-discounts.test.ts`.

### Christian group master data

Christian C1 groups follow the same Firebase-first pattern as schools, vendors, and items. A trusted publisher environment reads the `Christian-Group Sheet` and writes its canonical copy to Firebase:

```bash
npm run christian-groups:publish
```

Configure `CHRISTIAN_GROUPS_SHEET_ID`, `CHRISTIAN_GROUPS_SHEET_RANGE`, and `GOOGLE_SHEETS_SERVICE_ACCOUNT_FILE` for a Google service account that has Viewer access to that sheet. Set `FIREBASE_ADMIN_SERVICE_ACCOUNT_FILE` as well when the publisher machine does not already have Firebase Application Default Credentials. Christian groups are read from local PostgreSQL and refreshed from Firebase through the **Sync Christian Groups** button.

### Executive eligibility

School and group orders always offer the existing executives table. Bookseller billing additionally offers all bookseller incumbent records. If billing or the selected end-user group is Christian, all Christian incumbent records are available alongside the base executives, and bookseller records are excluded even with bookseller billing. Booksellers remain billing parties and cannot be end users.

These rules apply to individual and bulk executive selection and A2D conversion, with server validation on saving. Source and record identity are retained in school defaults, saved assignments, and reorders. Defaults from an ineligible source are not loaded; changing context clears ineligible selections with a notice. Executive and incumbent master tables are not modified.

### Incumbent commissions

Commission selection supports organisational, bookseller, and Christian incumbents alongside the existing party choices and manual entries. Type at least two characters to search organisational and Christian incumbents by code, name, or organisation code. Results include all imported statuses and retain separate choices for repeated codes. Each source returns up to 25 matches; refine the query to narrow results.

Orders retain the selected record ID, incumbent code, and a trusted name/organisation snapshot. Unchanged saved selections and reorders retain their historical snapshots even if the directory changes. New selections must match an existing record and code. Bookseller selections retain their existing identity and PBS snapshot behavior. Executive tables, school executive assignments, and defaults are unchanged.

### Organisational incumbent import

The `Organisation Incumbent` tab (sheet ID `774531725` in spreadsheet `1IVrJWu0wPmvTp-BjCGuWivnm8R3N2VRYEUzouTAgoGs`) imports directly into local PostgreSQL's `organisation_incumbents` table. Save a complete connector snapshot containing `spreadsheetId`, `sheetId`, `sheetName`, `range` (`A1:Z...`), `fetchedAt`, and `values` including the header. Read in bounded batches and preserve absolute row positions, including empty rows between batches. Apply Prisma migrations and regenerate the client, then run:

```bash
npm run organisation-incumbents:import -- --file tmp/organisation-incumbents-source.json
npm run organisation-incumbents:import -- --file tmp/organisation-incumbents-source.json --apply
```

The first command previews. The second backs up the destination and source under `tmp/organisation-incumbent-import-...`, imports transactionally, and verifies all 24 fields and raw source values. Blank cells become null; placeholders, dates, years, identification details, bank accounts, contacts, and statuses retain their source text. Use formatted cell values when capturing the snapshot to preserve displayed leading zeros. Each source spreadsheet/tab/row has its own identity, preserving repeated incumbent codes and historical records. Unmatched organisation codes and unusual statuses are reported and retained. Repeat imports preserve IDs and leave unchanged records' timestamps intact; missing previously imported rows stop the import rather than deleting records. Executives remain in their existing table, and this command does not change commission selection or publish data to Firebase.

### Christian incumbent import

The `Christian-Incumbent` tab is imported directly into local PostgreSQL's `christian_incumbents` table. Save a connector snapshot with `spreadsheetId`, `sheetId`, `sheetName`, `range` (a bounded `A1:Z...` range), and `values` including the header. Apply Prisma migrations and regenerate the client, then preview and import:

```bash
npx tsx scripts/import-christian-incumbents.ts --file tmp/christian-incumbent-source.json
npx tsx scripts/import-christian-incumbents.ts --file tmp/christian-incumbent-source.json --apply
```

All eight columns are retained. The two identically named Religious Hierarchy columns are stored separately in source order. Blank values become null; placeholders and mixed phone/email cells remain source text, and raw values are retained as JSON. Source spreadsheet/tab/row identifies each record so conflicting incumbent codes do not overwrite people. Imports report duplicate codes, missing groups and contact quality, back up the existing rows and source under `tmp/christian-incumbent-import-...`, and verify every imported field in one transaction. Rerunning the same snapshot preserves IDs and timestamps without duplicate inserts. Rows absent from a later snapshot require review; they are never automatically deleted. This local import does not publish to Firebase or add website controls.

### PT-code usage history

`npm run pt-usage:import` previews the usage pairs from the shared **Academic Year Implemented Schools** tab. Run `npm run pt-usage:import -- --apply` to import them into local PostgreSQL. It uses the existing Google Sheets read credentials and refuses non-local database hosts. An authenticated connector snapshot can be supplied with `--file path/to/rows.json` (a JSON array of rows including the header).

The `pt_code_usage_history` table stores one unique PT-code/session pair for each year with order usage, not the introduction year. Imports expand multiline PT-code cells, exclude aggregate `Group` labels (reporting their row numbers), validate all remaining rows before writing, preserve existing history, skip duplicate pairs, and verify the imported pairs inside the transaction.

Order creation, editing, and details show **Type of End User** for each selected end school. Classification combines imported history with end-school participation in saved orders except cancelled orders, resolving PR and legacy PT aliases to current PT codes. Billing or shipping alone does not count as end-user usage. Relative to the order's session, usage in the preceding session means **Old**; earlier usage without preceding-session usage means **Gap**; no earlier usage means **New**. Repeat orders in the same session keep the same type. Editing a session excludes that order's previous saved version from its preview. Missing sessions require a valid session, and history read failures display an unavailable state. Codes in imported history remain reserved and are preserved when the last local order is cancelled.

### GS master data and membership

The Grouped Schools page reads GS groups, addresses, and member PR/PT codes from PostgreSQL. Membership uses the trimmed, case-insensitive `Organisation.groupCode` relationship. Common school names are retained in metadata only.

Preview or apply a direct Google Sheets import:

```bash
npx tsx scripts/import-gs-groups.ts
npx tsx scripts/import-gs-groups.ts --apply
```

Configure `GROUP_SHEETS_ID`, `GROUP_SHEETS_RANGE`, and `GOOGLE_SHEETS_SERVICE_ACCOUNT_FILE` as needed. Application Default Credentials must have the Sheets read scope if no service-account file is supplied. The website's **Refresh GS from Google Sheet** action uses the same importer. A credential error preserves the current local dataset.

An authenticated connector export can also be imported as a JSON array of rows, including the header:

```bash
npx tsx scripts/import-gs-groups.ts --file tmp/group-sheet-import.json
npx tsx scripts/import-gs-groups.ts --file tmp/group-sheet-import.json --apply
npx tsx scripts/verify-group-logic.ts
```

Imports preserve record IDs, retire absent GS masters, and save pre-import JSON snapshots under `tmp/group-backups/` (excluded from Git). Raw source columns are stored in group metadata. Group master imports never infer memberships or correct organisation codes.

Refresh memberships separately from Organisation columns A-C (Group/NGO Code, PT Code, Pre_code):

```bash
npx tsx scripts/import-organisation-group-mappings.ts --file tmp/organisation-mappings.json --report tmp/mapping-preview.json
npx tsx scripts/import-organisation-group-mappings.ts --file tmp/organisation-mappings.json --apply --skip-invalid --report tmp/mapping-result.json
```

The snapshot must include the headers. Omit `--file` to read the source Google Sheet directly using Sheets read credentials. Without `--skip-invalid`, any validation error blocks application; with it, invalid school rows remain unchanged and the report lists all exceptions. Blank group codes clear membership for source rows; schools absent from the source remain unchanged. PR/PT identities are preserved. The website's **Refresh Organisation mappings** action imports valid rows and reports skipped exceptions. Shared school refreshes preserve existing group assignments; new schools receive membership on the next Organisation mapping refresh. Old name-inferred reconciliation records remain archived for audit and never grant membership.

Order types are **Descriptive** (known end schools) and **Ambiguous** (end schools unknown). Descriptive Sheet 2 offers three direct choices: Individual, Multiple Schools, and Group. Individual selects exactly one school and its item quantities. Multiple Schools selects at least two distinct schools; Group selects one searchable GS or Christian group. Both Multiple Schools and Group record one shared total per item and finalize pooled quantities without multiplying by participant count. GS groups include every member organisation and allocate PT codes to PR-only members when saved; Christian groups use an editable school list. Saved GS participants remain snapshots. Older orders keep their stored modes and fulfillment sources; editing a legacy multi-school allocation sums quantities by item and asks for confirmation before saving the conversion to shared totals. Ambiguous orders accept only items and positive integer quantities. School selectors and school lists are hidden throughout this workflow. Previously saved school links are retained as hidden history when editing an order that remains ambiguous; explicit order-type changes retain the existing discard behavior.

Sheet 1 requires billing, shipping recipient/address, order type, and placed date. Billing and shipping each support school, vendor, group, or individual/manual entry and are independent of the chosen end schools and order type. Manual recipients need no master record or reference code. Session year, received/delivery dates, and other metadata are optional. Group selection never replaces billing or shipping. Reporting parents retain their tracking-container behavior and cannot be finalized.

The `202610200001_flexible_order_parties` migration converts combined orders to descriptive/group while retaining existing row IDs, quantities, snapshots, and fulfillment sources. The legacy database enum value and combined-sheet URLs remain for compatibility. Run `node --import tsx --test lib/contact-numbers.test.ts lib/validation/orders.test.ts` for validation checks. `scripts/verify-group-logic.ts` tests GS behavior inside a rolled-back transaction. `scripts/verify-order-flow.ts` exercises committed save/edit/lock/finalize transactions and is guarded to run only against the disposable local verification database on port 55439.

7. Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

8. Verify the Organisations, Vendors, Items, Create Order, Orders, and Reports/Search pages, plus the legacy Schools redirects. Create one test order to verify local PostgreSQL writes.

### Optional data workflows

To install demo schools, vendors, items, and orders instead of shared master data, run:

```bash
npm run prisma:seed
```

The seed command deletes existing application data before inserting demo records. Do not run it against a database containing data you need.

`npm run organisations:sync` is a separate Google Sheets-to-local-PostgreSQL import. It requires `GOOGLE_SHEETS_ID`, `GOOGLE_SHEETS_RANGE`, Google Application Default Credentials, and read access to the spreadsheet. It is not required for the normal Firebase Data Connect setup above.

The shared imports are also available on the Organisations, Vendors, and Items pages. Each clone uses its own PostgreSQL database from `DATABASE_URL`; Git never transfers PostgreSQL contents or `.env` secrets.

### Production check

Before handing off a clone, verify a production build:

```bash
npm run build
npm start
```

## Important Files

- `prisma/schema.prisma` - database schema and enum/table mapping.
- `prisma/migrations/202605180001_init/migration.sql` - initial PostgreSQL migration.
- `lib/services/orders.ts` - reusable business logic for creation, locking, finalization, status, revision, and search.
- `lib/validation/orders.ts` - Zod validation for Sheet 1, school-wise and pooled item quantities, and finalization fields.
- `components/orders/create-order-form.tsx` - step-based creation flow.
- `app/orders/[id]/page.tsx` - workflow-specific order details page.

## Authentication

The project includes a login-ready structure and a stub current user in `lib/auth.ts`. Replace this with NextAuth, custom sessions, or your preferred provider when real authentication is required.


## Organisation-only school master

`organisations` is the only school master. Orders keep their school-code/name snapshots; school is a billing, shipping, or end-user role. Bookseller relationships in `vendor_schools` reference the stable BigInt organisation ID. Forms serialize this ID as a decimal string. `/schools` redirects to Organisations; old school edit links resolve through migrated legacy IDs. Contact Person is now editable on Organisations. Deleting an organisation used by orders or booksellers is blocked.

For an existing installation, stop the app and master-data writers, then run:

```bash
npm run schools:preflight -- --backup
npm run prisma:deploy
npm run build
```

Preflight saves a full PostgreSQL custom-format dump and differing source values under the ignored `backups/school-consolidation-*` directory. It rehearses the exact migration inside a rolled-back transaction, verifies all school IDs and bookseller links, and reports counts. PostgreSQL client tools (`pg_dump`, `pg_restore`) must be available. The migration aborts on duplicate PT ownership, ambiguous identity matches, or conflicting aliases. It drops `schools` only after reconciliation; existing order and fulfillment snapshots are preserved. Apply the new app and migration together. Rollback requires stopping the app, restoring the full dump to the intended database with `pg_restore`, and restoring the previous app version; rehearse this on a disposable database first.

Run `npm test` and `npm run test:migration` for unit and temporary-table migration tests. Migration tests require the configured local PostgreSQL connection and roll back every fixture. `scripts/verify-organisation-master.ts` additionally verifies concurrent PT allocation, aliases, stable links, contact preservation, repeat imports, and cancellation on the disposable `school_consolidation_verify` database at `127.0.0.1:55439`. Existing order verification scripts also accept that database. Never point committed workflow verification at the working database.
