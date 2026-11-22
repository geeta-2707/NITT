# SnackOps — Order-to-Audit Management System

React/TypeScript/Vite frontend; Express REST API; PostgreSQL and Prisma; bcrypt password hashing; JWT authentication and server-side role checks. Designed for a South Indian packaged snacks manufacturer.

## Local setup

Requires Node.js 20+, npm and PostgreSQL 14+.

1. Copy `.env.example` to `.env`; set a private `JWT_SECRET` and PostgreSQL `DATABASE_URL`.
2. Create the database named in `DATABASE_URL`.
3. Run `npm install`, then `npm run db:generate`.
4. Run `npm run db:migrate -- --name init` and `npm run db:seed`.
5. Run `npm run dev`; Vite runs on 5173 and proxies `/api` to Express on 4000.

Without PostgreSQL, the API does not substitute in-memory data and will report database disconnection.

## Roles and demo credentials

Seeded demo password for every account: `ChangeMe123!` (local evaluation only).

| Role | Email |
|---|---|
| OWNER | owner@snackops.local |
| ADMIN | admin@snackops.local |
| SALESMAN (A) | sales.a@snackops.local |
| SALESMAN (B) | sales.b@snackops.local |
| PRODUCTION_SUPERVISOR | production@snackops.local |
| AUDITOR | auditor@snackops.local |

Five roles are implemented, matching the enumerated roles in the assignment despite its “four roles” heading. Server routes apply role authorization. Auditors can read stock and reports but cannot post changes.

## Implemented

- Hashed-password authentication, JWT sessions, role-specific responsive navigation.
- Sales order submission/history, admin approval/rejection, availability validation.
- Financial year invoice numbering, intra-state CGST/SGST and inter-state IGST in integer paisa.
- Versioned-BOM production runs with planned/actual consumption, output and consumption variances; transactional stock deduction and finished goods addition.
- Signed stock ledger, opening balances, benchmark purchase receipt and dispatch movements.
- Partial payment recording and outstanding calculation.
- Date-filterable sales register and CSV export.
- Database-driven operational overview and low-stock summary.

## Benchmark and methods

`npm run db:seed` repeatably creates the exact Murukku 200 g benchmark plus illustrative Mixture 200 g, Potato Chips 100 g, and Mysore Pak 200 g catalog products, sample BOMs and opening finished stock. Only the Murukku recipe and prices are assignment benchmark data; other products, BOMs, costs and stock are illustrative demo assumptions that should be replaced with factory-approved values. Seed also creates 5% GST, Tamil Nadu and Karnataka customers, opening balances, 50 finished Murukku packets, and the 60 kg flour receipt at ₹45/kg. Use the production UI with 40 kg flour, 10.5 L oil, 1.2 kg spice; record 188 good packets; submit and invoice/dispatch Retailer A's 150 packets, and post ₹4,000 payment. This seeds the scenario, not the full end-to-end run.

Expected arithmetic: yield `(188-200)/200 = -6%`; oil `(10.5-10)/10 = +5%`; flour `100+60-40=120 kg`; oil `30-10.5=19.5 L`; goods `50+188=238`, then `238-150=88`, so 120 requested means 32 short. Invoice ₹7,500 taxable, ₹187.50 each CGST/SGST, ₹7,875 total, ₹3,875 outstanding. Pouches closing at 306 means 194 pouches used (188 good plus six damaged); nine cartons leaves 21.

Ledger balance is opening movement plus signed receipts, issues, output and dispatch. Quantities are decimal values with explicit units, with no cross-unit conversion implied. Money is integer paisa. Production formula scales BOM quantity by requested batch/BOM batch. GST is assumed 5% per benchmark; same-state supplies split the total tax equally between CGST/SGST, inter-state uses IGST. This is an exercise prototype, not GST portal integration.

Purchase posting updates the material rate using weighted-average costing from on-hand quantity/rate plus incoming quantity/rate, rounded to the nearest paisa. The benchmark flour rate becomes approximately ?43.13/kg after 100 kg at ?42/kg plus a 60 kg purchase at ?45/kg. Run-cost persistence and cost-per-packet reporting remain outstanding.

## API

All endpoints except health and login require `Authorization: Bearer <token>`.

| Endpoint | Roles | Function |
|---|---|---|
| `POST /api/auth/login` | Public | Login |
| `GET /api/me` | Authenticated | Current account |
| `GET /api/dashboard` | Owner/admin/auditor/supervisor | Operational summary |
| `GET /api/products`, `/api/customers`, `/api/orders` | Authenticated | List records |
| `POST /api/orders` | Salesman/admin | Submit order |
| `POST /api/orders/:id/approve`, `/reject` | Admin | Review order |
| `POST /api/orders/:id/invoice`, `/dispatch` | Admin | Invoice and dispatch |
| `GET /api/materials`, `/api/inventory` | Admin/owner/auditor/supervisor | Stock data |
| `POST /api/purchases` | Admin/supervisor | Post receipts and weighted-average rate |
| `POST /api/production` | Admin/supervisor | Post production |
| `POST /api/invoices/:id/payments` | Admin | Record partial payment |
| `GET /api/reports/sales?from=&to=` | Admin/owner/auditor | Sales register |

Inputs are validated at API boundaries; Prisma parameterizes queries and enforces relational keys. Stock-affecting operations use database transactions. Invoice numbering is sequential by financial year under ordinary single-user use; high-concurrency deployment should replace count-based allocation with a locked sequence row.

## ER diagram

```mermaid
erDiagram
 USER ||--o{ SALES_ORDER : submits
 CUSTOMER ||--o{ SALES_ORDER : places
 SALES_ORDER ||--|{ SALES_ORDER_ITEM : contains
 PRODUCT ||--o| BOM : recipe
 BOM ||--|{ BOM_ITEM : specifies
 MATERIAL ||--o{ BOM_ITEM : consumed
 PRODUCTION_RUN ||--|{ PRODUCTION_CONSUMPTION : records
 MATERIAL ||--o{ STOCK_MOVEMENT : ledger
 PRODUCT ||--o{ STOCK_MOVEMENT : ledger
 SALES_ORDER ||--o| INVOICE : billed
 INVOICE ||--|{ INVOICE_ITEM : details
 INVOICE ||--o{ PAYMENT : settled_by
 SUPPLIER ||--o{ PURCHASE : supplies
 PURCHASE ||--|{ PURCHASE_ITEM : contains
```

## Remaining scope

Automated benchmark/E2E tests, CRUD screens for master data and BOM, purchase-entry workflow, weighted-average costing, cost records, PDF invoices, credit notes, Excel/PDF reports, ageing reports, offline capture, and full audit-log coverage are not implemented yet. Do not treat the calculated benchmark figures as execution-verified until tests run against PostgreSQL. No deployment URL is claimed; Vercel/Railway deployment and production hardening remain to be done.

## Demo walkthrough

1. Start PostgreSQL, run migrations and seed, then log in as owner.
2. Log in as production supervisor and record the 188 packet run with actual consumption.
3. As Salesman A submit 150 packets to Retailer A.
4. As admin approve, invoice, dispatch and post ₹4,000 payment.
5. As Salesman B request 120 packets for Distributor B; observe the shortfall during admin approval.
6. As auditor export the selected-month sales register to CSV.

This application has not been deployed.
