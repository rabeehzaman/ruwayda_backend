# Next Steps - New Organization Backend Setup

✅ **Backend Created Successfully!**

Location: `/Users/tmr/Desktop/Final Projects/new_org_backend`

---

## ✅ What's Been Done

1. ✅ Created backend directory structure
2. ✅ Copied all source files from original backend
3. ✅ Created `.env` with new Supabase URL and anon key
4. ✅ Created `config/credentials.json` with new workspace ID (3097791000000004006)
5. ✅ Created `config/tables.js` with placeholder view IDs for 19 tables
6. ✅ Installed npm dependencies (145 packages)
7. ✅ Created comprehensive README

---

## ⏳ What You Need to Do Next

### Step 1: Get Supabase Credentials (REQUIRED)

Go to Supabase Dashboard: https://supabase.com/dashboard/project/rjgdlodnuiopxpfrtgfp

**1a) Get Service Role Key:**
- Navigate to: Settings → API
- Copy the `service_role` key (secret)
- Update in `.env`:
  ```
  SUPABASE_SERVICE_ROLE_KEY=<paste_here>
  ```

**1b) Get Database Password:**
- Navigate to: Settings → Database
- Look for "Connection string" or "Database password"
- Update in `.env`:
  ```
  SUPABASE_DB_PASSWORD=<paste_here>
  ```

### Step 2: Add Zoho Credentials (REQUIRED)

Edit `config/credentials.json` and update:
```json
{
  "zoho": {
    "client_id": "<YOUR_ZOHO_CLIENT_ID>",
    "client_secret": "<YOUR_ZOHO_CLIENT_SECRET>",
    "redirect_uri": "http://localhost:3003/oauth/callback",
    "workspace_id": "3097791000000004006",
    "analytics_account_email": "<YOUR_EMAIL>"
  }
}
```

### Step 3: Authenticate with Zoho (REQUIRED)

```bash
cd "/Users/tmr/Desktop/Final Projects/new_org_backend"

# Start the credential server
npm run credential-server
```

Then visit: http://localhost:3003/oauth

Complete the Zoho authentication flow.

### Step 4: Fetch View IDs (REQUIRED)

After authentication, get the actual view IDs from workspace 3097791000000004006:

```bash
cd "/Users/tmr/Desktop/Final Projects/new_org_backend"

# Fetch all view IDs
node src/fetch-zoho-tables.js > view_ids.json

# Review the output
cat view_ids.json
```

Then manually update `config/tables.js` with the correct view IDs for each table.

**Tables that need view IDs (19 total):**
- customers
- items
- invoices
- accounts
- accrual_transactions
- bills
- branch
- fifo_mapping_table
- invoice_items
- stock_in_flow_table
- stock_out_flow_table
- vendors
- bill_item
- credit_notes
- credit_note_items
- transfer_order
- transfer_order_items
- cash_transactions
- payments_made

### Step 5: Prepare Database Schema (REQUIRED)

Before importing data, the Supabase database needs the proper schema.

**Option A: Export from Current Database**
```bash
cd "/Users/tmr/Desktop/Final Projects/osaimi_khaleel_db_backend"

# Export schema (excluding vehicle_loans)
pg_dump -h db.rulbvjqhfyujbhwxdubx.supabase.co \
  -U postgres \
  -d postgres \
  --schema-only \
  --no-owner \
  --no-acl \
  -f schema_export_new_org.sql
```

Then:
1. Edit the exported file to remove `vehicle_loans` table
2. Edit `user_branch_permissions` to remove excluded columns
3. Simplify branch filtering in RLS policies and functions
4. Apply to new database using Supabase SQL Editor or MCP

**Option B: Use MCP to Apply Schema Directly**
(See migration plan for detailed SQL modifications needed)

### Step 6: Test Data Import (RECOMMENDED)

Test with a single table first:

```bash
cd "/Users/tmr/Desktop/Final Projects/new_org_backend"

# Test import
npm run test
```

Check the logs for success/errors.

### Step 7: Full Data Import

If test succeeds, import all tables:

```bash
npm run replicate
```

Monitor the progress in the console.

### Step 8: Verify Data

Check Supabase dashboard to verify:
- All tables have data
- Row counts look correct
- No errors in logs

---

## 📋 Quick Reference

### Ports Used
- **Backend Server:** 3011 (vs 3001 for original)
- **Credential Server:** 3003 (vs 3002 for original)

### Key Files to Update
1. `.env` - Add service_role key and DB password
2. `config/credentials.json` - Add Zoho credentials
3. `config/tables.js` - Replace all `<VIEW_ID_*>` placeholders

### Available Commands
```bash
npm start                    # Start Express server
npm run dev                  # Start with auto-reload
npm run credential-server    # OAuth server
npm run replicate           # One-time import
npm run scheduler           # Scheduled imports
npm run test                # Test with single table
```

---

## 🚨 Important Notes

### Single Location Organization
This backend is configured for **SINGLE LOCATION ONLY**:
- No branch filtering in queries
- All users can see all data
- Simplified RLS policies needed in database

### Excluded Features
- ❌ Vehicle Instalments (no `vehicle_loans` table)
- ❌ Loans tracking
- ❌ Branch filtering complexity

### Database Modifications Required
Before importing, ensure database has:
1. ✅ All tables (22 total - no vehicle_loans)
2. ✅ All views (11 total - no branch_performance_comparison)
3. ✅ All functions with simplified branch logic
4. ✅ Simplified RLS policies (no branch-based access control)
5. ✅ Modified user_branch_permissions table

See: `NEW_ORGANIZATION_MIGRATION_PLAN.md` for detailed SQL modifications.

---

## ❓ Troubleshooting

**Issue: "Cannot find module"**
- Run: `npm install` again

**Issue: "Authentication failed"**
- Check `config/credentials.json` has correct Zoho credentials
- Re-run OAuth flow

**Issue: "View ID not found"**
- Update `config/tables.js` with actual view IDs from `fetch-zoho-tables.js`

**Issue: "Database connection failed"**
- Verify SUPABASE_SERVICE_ROLE_KEY in `.env`
- Verify SUPABASE_DB_PASSWORD in `.env`
- Check network connectivity

**Issue: "Table does not exist"**
- Database schema not applied yet
- Follow Step 5 to create tables first

---

## 📚 Documentation

- **Migration Plan:** `/Users/tmr/Desktop/Final Projects/osaimi_khaleel_db_backend/NEW_ORGANIZATION_MIGRATION_PLAN.md`
- **Backend README:** `README.md` in this directory
- **Supabase Dashboard:** https://supabase.com/dashboard/project/rjgdlodnuiopxpfrtgfp

---

**Status:** ⏳ Ready for configuration
**Next Step:** Update `.env` with Supabase credentials
