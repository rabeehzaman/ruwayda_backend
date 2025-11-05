# New Organization - Zoho Analytics Backend

Backend service for replicating Zoho Analytics data to Supabase for the new organization.

**Workspace ID:** `3097791000000004006`
**Supabase Project:** `rjgdlodnuiopxpfrtgfp`

---

## Features

- ✅ Automated Zoho Analytics data replication
- ✅ Bulk API integration for efficient data transfer
- ✅ Scheduled imports (daily at 1 AM Arabia time)
- ✅ Event logging and monitoring
- ⚠️ **SINGLE LOCATION** - No branch filtering complexity
- ❌ **Vehicle Instalments** - Not included
- ❌ **Loans** - Not included

---

## Setup Instructions

### 1. Prerequisites

- Node.js 16+ installed
- Access to Zoho Analytics workspace `3097791000000004006`
- Access to Supabase project `rjgdlodnuiopxpfrtgfp`
- Zoho OAuth credentials (client_id, client_secret)

### 2. Complete Configuration Files

#### a) Update `.env`
```bash
# Get these from Supabase Dashboard -> Settings -> API
SUPABASE_SERVICE_ROLE_KEY=<from_supabase_dashboard>

# Get from Supabase Dashboard -> Settings -> Database
SUPABASE_DB_PASSWORD=<from_supabase_dashboard>
```

#### b) Update `config/credentials.json`
```json
{
  "zoho": {
    "client_id": "<your_zoho_client_id>",
    "client_secret": "<your_zoho_client_secret>",
    "redirect_uri": "http://localhost:3003/oauth/callback",
    "workspace_id": "3097791000000004006",
    "analytics_account_email": "<your_email>"
  }
}
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Get Zoho OAuth Tokens

Start the credential server:
```bash
npm run credential-server
```

Visit `http://localhost:3003/oauth` in your browser and authenticate with Zoho.

### 5. Fetch View IDs

Once authenticated, fetch the actual view IDs from the new workspace:
```bash
node src/fetch-zoho-tables.js > view_ids.json
```

Then update `config/tables.js` with the correct view IDs for each table.

### 6. Update Database Schema

Before importing data, ensure the Supabase database has the correct schema:
- Tables created (22 tables - no vehicle_loans)
- Views created (11 views - no branch_performance_comparison)
- Functions created with simplified branch logic
- RLS policies applied (simplified for single location)

Refer to: `/Users/tmr/Desktop/Final Projects/osaimi_khaleel_db_backend/NEW_ORGANIZATION_MIGRATION_PLAN.md`

### 7. Test Import

Test data import for a single table:
```bash
npm run test
```

### 8. Full Data Import

Import all configured tables:
```bash
npm run replicate
```

### 9. Start Scheduler (Production)

Run scheduled imports:
```bash
npm run scheduler
```

---

## Available Scripts

- `npm start` - Start the Express server (port 3011)
- `npm run dev` - Start server with auto-reload
- `npm run credential-server` - Start OAuth credential server
- `npm run dev-credential-server` - Credential server with auto-reload
- `npm run replicate` - Run one-time data replication
- `npm run scheduler` - Start scheduled replication
- `npm run test` - Test import with single table

---

## Project Structure

```
new_org_backend/
├── src/
│   ├── bulk-replicator.js          # Main replication engine
│   ├── server.js                   # Express API server
│   ├── zoho-credential-server.js   # OAuth authentication
│   ├── zoho-bulk-client.js         # Zoho Bulk API client
│   ├── zoho-books-client.js        # Zoho Books API (language switch)
│   ├── supabase-bulk-client.js     # Supabase bulk operations
│   ├── database-config-manager.js  # Table config management
│   ├── event-logger.js             # Event logging
│   └── fetch-zoho-tables.js        # Fetch view IDs utility
├── config/
│   ├── credentials.json            # Zoho credentials & workspace ID
│   └── tables.js                   # Table configurations & view IDs
├── .env                            # Environment variables
├── package.json
└── README.md
```

---

## Configuration Notes

### Single Location Setup

This organization has **ONLY ONE LOCATION**. The following simplifications apply:

1. **No Branch Filtering:**
   - Branch data exists in the database but is not used for filtering
   - All users can see all data
   - No branch-based access control

2. **Simplified Functions:**
   - `can_access_branch()` → Always returns TRUE
   - `is_branch_allowed()` → Always returns TRUE
   - No `branch_ids` parameter in report functions

3. **User Permissions:**
   - All users have `allowed_branches = ['*']`
   - No branch-specific permissions

### Excluded Features

1. **Vehicle Instalments:**
   - `vehicle_loans` table not created
   - No vehicle loan tracking

2. **Loans:**
   - No loan tracking functionality
   - Firebase loans library not included

---

## API Endpoints

Once server is running on port 3011:

- `GET /health` - Health check
- `GET /api/status` - Replication status
- Additional endpoints defined in `src/server.js`

---

## Troubleshooting

### Issue: "View ID not found"
**Solution:** Re-fetch view IDs using `node src/fetch-zoho-tables.js`

### Issue: "Authentication failed"
**Solution:** Regenerate OAuth tokens via credential server

### Issue: "Table already exists"
**Solution:** Check database schema or use IF NOT EXISTS in migrations

### Issue: "Connection timeout"
**Solution:** Check Supabase credentials and network connectivity

### Issue: "Missing view IDs"
**Solution:** Update `config/tables.js` with actual view IDs from new workspace

---

## Important Differences from Original Backend

1. **Workspace ID:** Different (`3097791000000004006`)
2. **Supabase Project:** Different (`rjgdlodnuiopxpfrtgfp`)
3. **View IDs:** All different (must be fetched from new workspace)
4. **Port:** 3011 (vs 3001 for original)
5. **Credential Server Port:** 3003 (vs 3002 for original)
6. **Features:** No vehicle instalments, no loans
7. **Branch Filtering:** Simplified (single location only)

---

## Data Import Schedule

**Default Schedule:** Daily at 1:00 AM Arabia/Riyadh time

To change the schedule, update in `.env`:
```env
SCHEDULE_TIME=0 1 * * *  # Cron format
TIMEZONE=Asia/Riyadh
```

---

## Monitoring

### Check Import Logs
Application logs show:
- Import start/completion times
- Row counts imported
- Errors and warnings
- API rate limit status

### Database Monitoring
Check Supabase dashboard for:
- Storage usage
- Query performance
- Connection pool status
- Table row counts

---

## Next Steps

1. ✅ Backend setup complete
2. ⏳ Get Supabase credentials (service_role key, DB password)
3. ⏳ Update config/credentials.json with Zoho credentials
4. ⏳ Run OAuth authentication
5. ⏳ Fetch and update view IDs
6. ⏳ Test single table import
7. ⏳ Run full data import
8. ⏳ Set up frontend (see migration plan)
9. ⏳ Deploy to production

---

## Support

For detailed migration instructions, see:
`/Users/tmr/Desktop/Final Projects/osaimi_khaleel_db_backend/NEW_ORGANIZATION_MIGRATION_PLAN.md`

---

**Created:** 2025-11-05
**Organization:** New Organization
**Workspace:** 3097791000000004006
