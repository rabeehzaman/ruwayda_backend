# Railway Environment Variables - New Organization

**Date:** 2025-11-05
**Project:** New Organization Backend
**Supabase Project:** rjgdlodnuiopxpfrtgfp
**Zoho Workspace:** Zoho Books Analytics (3097791000000004006)
**Zoho Books Org ID:** 891773906

---

## Environment Variables for Railway Deployment

Copy and paste these variables into your Railway project settings:

```env
# Credential Server Configuration
CREDENTIAL_SERVER_URL=http://localhost:3003
CREDENTIAL_SERVER_PORT=3003

# Supabase Configuration
SUPABASE_URL=https://rjgdlodnuiopxpfrtgfp.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJqZ2Rsb2RudWlvcHhwZnJ0Z2ZwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIzMzE3NzMsImV4cCI6MjA3NzkwNzc3M30.0J1yqzpWZVznw29EDYNzSuyerVZTUwD9Wm9Euh7QqWM
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJqZ2Rsb2RudWlvcHhwZnJ0Z2ZwIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjMzMTc3MywiZXhwIjoyMDc3OTA3NzczfQ.Nmfn8v1QFlQWH-ZYEFfA0ZWn7GTNYX1T_EgFuRZV73A
SUPABASE_DB_PASSWORD=2255@Jeddah
SUPABASE_POOLER_REGION=ap-southeast-2

# Server Configuration
PORT=3011
NODE_ENV=production

# Scheduler Configuration
SCHEDULE_TIME=0 1 * * *
TIMEZONE=Asia/Riyadh
INCLUDE_HIDDEN_COLUMNS=true

# Zoho Analytics API Configuration (for data replication)
ZOHO_CLIENT_ID=1000.QRJAMJ4E3OKAD16L7AFNZ2XANJ9CII
ZOHO_CLIENT_SECRET=bcd11b81e92bb245e0336564cd69b79ad7d73e32ed
ZOHO_REFRESH_TOKEN=1000.886b58603a287ccf6ff5e20eb00ddfd2.0ff4c41fa9d3c30f5715fe713da64bec
ZOHO_ORG_ID=891944057
ZOHO_WORKSPACE_ID=3097791000000004006
ZOHO_REGION=com

# Zoho Books API Configuration (for language switching)
ZOHO_BOOKS_CLIENT_ID=1000.QRJAMJ4E3OKAD16L7AFNZ2XANJ9CII
ZOHO_BOOKS_CLIENT_SECRET=bcd11b81e92bb245e0336564cd69b79ad7d73e32ed
ZOHO_BOOKS_ORGANIZATION_ID=891773906
ZOHO_BOOKS_REFRESH_TOKEN=1000.886b58603a287ccf6ff5e20eb00ddfd2.0ff4c41fa9d3c30f5715fe713da64bec
ZOHO_BOOKS_WORKSPACE_ID=3097791000000004006
```

---

## Variable Descriptions

### Credential Server
- **CREDENTIAL_SERVER_URL**: URL for credential server (use Railway internal URL in production)
- **CREDENTIAL_SERVER_PORT**: Port for credential server (3003)

### Supabase Database
- **SUPABASE_URL**: Supabase project URL for new organization
- **SUPABASE_ANON_KEY**: Anonymous/public key from Supabase dashboard
- **SUPABASE_SERVICE_ROLE_KEY**: Service role key (has admin access)
- **SUPABASE_DB_PASSWORD**: Database password (2255@Jeddah)
- **SUPABASE_POOLER_REGION**: Pooler region for Railway (ap-southeast-2)

### Server Settings
- **PORT**: Express server port (3011)
- **NODE_ENV**: Environment mode (production for Railway)

### Scheduler
- **SCHEDULE_TIME**: Cron expression for daily sync (1 AM daily)
- **TIMEZONE**: Timezone for scheduler (Asia/Riyadh)
- **INCLUDE_HIDDEN_COLUMNS**: Include hidden columns from Zoho (true)

### Zoho Analytics API (Data Replication)
- **ZOHO_CLIENT_ID**: OAuth client ID (same as original - shared analytics account)
- **ZOHO_CLIENT_SECRET**: OAuth client secret
- **ZOHO_REFRESH_TOKEN**: OAuth refresh token for analytics API
- **ZOHO_ORG_ID**: Zoho Analytics organization ID (891944057)
- **ZOHO_WORKSPACE_ID**: Workspace ID for Zoho Books Analytics (3097791000000004006)
- **ZOHO_REGION**: Zoho region (com)

### Zoho Books API (Language Switching)
- **ZOHO_BOOKS_CLIENT_ID**: Same as ZOHO_CLIENT_ID
- **ZOHO_BOOKS_CLIENT_SECRET**: Same as ZOHO_CLIENT_SECRET
- **ZOHO_BOOKS_ORGANIZATION_ID**: Zoho Books organization ID (891773906)
- **ZOHO_BOOKS_REFRESH_TOKEN**: Same as ZOHO_REFRESH_TOKEN
- **ZOHO_BOOKS_WORKSPACE_ID**: Same as ZOHO_WORKSPACE_ID (3097791000000004006)

---

## Key Differences from Original Backend

1. **Supabase Project**: Using `rjgdlodnuiopxpfrtgfp` instead of `rulbvjqhfyujbhwxdubx`
2. **Zoho Books Org**: Using `891773906` instead of original org ID
3. **Workspace ID**: Using `3097791000000004006` (Zoho Books Analytics)
4. **Port**: Using `3011` instead of `3001` (to avoid conflicts during development)

---

## Deployment Checklist

- [ ] Copy all environment variables to Railway
- [ ] Ensure Supabase database schema is complete (✅ Done)
- [ ] Test backend locally first (`npm start`)
- [ ] Deploy to Railway
- [ ] Verify scheduler is working
- [ ] Test data import with one table (`npm run test`)
- [ ] Run full data import (`npm run replicate`)

---

## Notes

- All OAuth credentials are **shared** with the original backend (same analytics account)
- Database schema has been **simplified** for single location (no branch filtering)
- **Excluded features**: vehicle_loans, loans, multiple branches
- **15 tables** configured for import (see config/tables.js)

---

## Testing Before Railway Deployment

```bash
# Test locally first
cd "/Users/tmr/Desktop/Final Projects/new_org_backend"

# Start backend server
npm start

# In another terminal, test single table import
npm run test

# If successful, run full import
npm run replicate
```

---

## Railway Deployment Commands

```bash
# Install Railway CLI (if not installed)
npm install -g railway

# Login to Railway
railway login

# Link to your Railway project
railway link

# Set all environment variables (or use Railway dashboard)
railway variables set KEY=value

# Deploy
railway up
```

---

**Status:** ✅ Environment variables ready for deployment
**Last Updated:** 2025-11-05
