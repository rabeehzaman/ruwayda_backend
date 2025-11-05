// Simple script to fetch view IDs from the new workspace
const ZohoTablesFetcher = require('./src/fetch-zoho-tables');
const ZohoBulkClient = require('./src/zoho-bulk-client');
const fs = require('fs');
const path = require('path');

async function fetchViewIds() {
  try {
    console.log('🚀 Starting to fetch view IDs from new workspace...\n');

    // Load credentials from credentials.json
    const credentialsPath = path.join(__dirname, 'config', 'credentials.json');
    const credentialsData = JSON.parse(fs.readFileSync(credentialsPath, 'utf8'));

    const activeOrg = credentialsData.activeOrg || 'new_org';
    const orgConfig = credentialsData.organizations[activeOrg];

    if (!orgConfig) {
      throw new Error(`No configuration found for organization: ${activeOrg}`);
    }

    console.log(`📋 Using organization: ${orgConfig.name}`);
    console.log(`🌍 Region: ${orgConfig.region}`);
    console.log(`📦 Workspace ID: ${orgConfig.workspaceId}\n`);

    // Initialize Zoho client with direct credentials
    const zohoClient = new ZohoBulkClient({
      clientId: orgConfig.clientId,
      clientSecret: orgConfig.clientSecret,
      refreshToken: orgConfig.refreshToken,
      orgId: orgConfig.orgId,
      workspaceId: orgConfig.workspaceId,
      region: orgConfig.region
    });

    const fetcher = new ZohoTablesFetcher(zohoClient);

    // Fetch available tables
    console.log('📊 Fetching available tables...\n');
    const result = await fetcher.fetchAvailableTables();

    if (!result.success) {
      console.error('❌ Failed to fetch tables:', result.error);
      process.exit(1);
    }

    console.log(`✅ Found ${result.tables.length} tables in workspace\n`);

    // Save full result to JSON file
    fs.writeFileSync('all_tables.json', JSON.stringify(result.tables, null, 2));
    console.log('💾 Saved all tables to all_tables.json\n');

    console.log('='.repeat(80));
    console.log('AVAILABLE TABLES');
    console.log('='.repeat(80));
    console.log('');

    // List all tables
    result.tables.forEach((table, index) => {
      console.log(`${index + 1}. ${table.viewName || 'UNNAMED'}`);
      console.log(`   View ID: ${table.viewId}`);
      console.log(`   Records: ${table.recordCount || 0}`);
      console.log('');
    });

    // Try to match our needed tables
    console.log('='.repeat(80));
    console.log('MATCHING TABLES FOR CONFIG');
    console.log('='.repeat(80));
    console.log('');

    const neededTables = [
      'customers', 'items', 'invoices', 'accounts', 'accrual transactions',
      'bills', 'branch', 'fifo mapping table', 'invoice items',
      'stock in flow table', 'stock out flow table', 'vendors',
      'bill item', 'credit notes', 'credit note items',
      'transfer order', 'transfer order items',
      'cash transactions', 'payments made'
    ];

    neededTables.forEach(neededName => {
      const matches = result.tables.filter(t => {
        if (!t.viewName) return false;
        const tableName = t.viewName.toLowerCase();
        const searchName = neededName.toLowerCase();
        return tableName.includes(searchName) || searchName.includes(tableName);
      });

      if (matches.length > 0) {
        console.log(`✅ ${neededName}:`);
        matches.forEach(m => {
          console.log(`   viewId: '${m.viewId}',  // ${m.viewName}`);
        });
      } else {
        console.log(`❌ ${neededName}: NOT FOUND`);
      }
      console.log('');
    });

  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error(error.stack);
    process.exit(1);
  }
}

// Run the script
fetchViewIds();
