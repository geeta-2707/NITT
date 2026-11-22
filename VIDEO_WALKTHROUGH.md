# SnackOps demo video walkthrough

**Suggested length:** 4–5 minutes  
**Format:** screen recording with voiceover  
**Audience:** internship reviewers

## Before recording

The Lovable video-generation connection is currently unauthenticated, and it cannot capture the live local app anyway. This script is for recording the actual website in VS Code/OBS/Windows screen recorder.

For a clean demo database, from the project terminal run the following only if you are okay deleting the current local demo transactions:

```powershell
npx prisma migrate reset --force --schema server/prisma/schema.prisma
npm run db:seed
npm run dev
```

The seed now includes Murukku 200 g plus illustrative Mixture 200 g, Potato Chips 100 g, and Mysore Pak 200 g. The latter products have sample recipes, sample prices, and sample opening stock; they are not benchmark data. Opening data and the flour purchase are pre-seeded, so there is no purchase-entry screen to demonstrate.

All demo users use `ChangeMe123!`:

- Owner: `owner@snackops.local`
- Admin: `admin@snackops.local`
- Salesman A: `sales.a@snackops.local`
- Salesman B: `sales.b@snackops.local`
- Production Supervisor: `production@snackops.local`
- Auditor: `auditor@snackops.local`

## Recording script

### 0:00–0:20 — Introduction

**Show:** Sign-in page, then log in as Owner.

**Say:** “This is SnackOps, an order-to-audit operations app for a small packaged snacks manufacturer. It connects order processing, production, inventory, GST invoicing, payments, and sales reporting to a PostgreSQL database. Each account has role-based access.”

### 0:20–0:45 — Owner overview

**Show:** Overview cards and inventory watch.

**Say:** “The Owner overview summarizes operational data from the database: monthly sales, orders, production runs, receivables, and low-stock alerts. I’ll switch accounts to demonstrate the workflows behind those figures.”

### 0:45–1:30 — Production run

**Action:** Sign out; log in as Production Supervisor. Open Production and select Murukku 200 g. Use batch size **1**, actual good packets **188**, damaged packaging **6**, pouch use **194**, carton use **9**, oil **10.5 L**, flour **40 kg**, and spice mix **1.2 kg**. Click Post production; show the success message and Inventory.

**Say:** “The production form loads ingredients from the selected product’s BOM. Posting the run stores actual consumption and output, records signed stock movements, and calculates yield variance. This benchmark run yields 188 from an expected 200, a minus six percent yield variance. Six damaged pouches are included in the 194 pouch consumption.”

### 1:30–2:00 — Salesman A order

**Action:** Sign out; log in as Salesman A. Open Orders, select Retailer A and Murukku 200 g, set quantity to **150**, and submit.

**Say:** “Salesmen see their assigned customers and can submit orders. The order is stored as Submitted for Admin review.”

### 2:00–2:45 — Admin approval, invoice, dispatch

**Action:** Sign out; log in as Admin. Open Orders, approve Salesman A’s order, create its invoice, then dispatch it.

**Say:** “Admin checks stock before approving. The invoice applies the benchmark five percent GST. Retailer A is in Tamil Nadu, the same state as the factory, so tax is split into CGST and SGST. Dispatch writes a negative finished-goods stock movement.”

### 2:45–3:20 — Stock shortage

**Action:** Sign out; log in as Salesman B. Submit **120** Murukku packets to Distributor B. Sign in as Admin and attempt to approve.

**Say:** “After production and the 150 packet dispatch, 88 packets remain. The 120 packet request therefore has a 32 packet shortage. The server rejects approval when available stock is insufficient.”

### 3:20–4:00 — Payment and report export

**Action:** As Admin, open Reports, select dates covering the invoice, enter a **₹4,000** payment against Retailer A’s invoice, choose Cash or another mode, click Record, and export the CSV.

**Say:** “Payments can be partial and are linked to invoices. After this four-thousand-rupee payment, the benchmark invoice has ₹3,875 outstanding. The sales register includes taxable value, GST, invoice totals, collections, and balances, and exports to CSV.”

### 4:00–4:20 — Auditor and close

**Action:** Sign out; log in as Auditor and show Reports and Inventory as read-only views.

**Say:** “The Auditor can review reports and inventory but cannot post business changes. This is an exercise prototype: it does not connect to government GST filing. Some requested areas, including master-data editing, PDF invoices, cost-per-packet reporting, and broader audit reports, remain outside this build.”

## Important recording notes

- Use **10.5 L oil** for the benchmark. A previously recorded **10.4 L** run produces +4% oil variance and 19.6 L closing oil stock; reset and reseed before recording if you need exact benchmark figures.
- The initial seed includes the flour purchase and opening stock; avoid claiming that the video demonstrates purchase entry.
- Use a clean local database and sample data only. Do not show real passwords, `.env` values, or private customer data in the recording.
- The generated clip service is unavailable until its Lovable connection is reauthenticated. This file is a screen-recording script, not an MP4.
