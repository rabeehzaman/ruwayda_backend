// Script to fetch view IDs from the new workspace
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
    console.log('=' .repeat(80));
    console.log('VIEW IDs FOR config/tables.js');
    console.log('='.repeat(80));
    console.log('\n');

    // Group by table name for easier identification
    const tableMap = {};
    result.tables.forEach(table => {
      if (table.viewName) {
        const tableName = table.viewName.toLowerCase();
        if (!tableMap[tableName]) {
          tableMap[tableName] = [];
        }
        tableMap[tableName].push(table);
      }
    });

    // Print in a format easy to copy to config/tables.js
    const tableNames = [
      'customers', 'items', 'invoices', 'accounts', 'accrual_transactions',
      'bills', 'branch', 'fifo_mapping_table', 'invoice_items',
      'stock_in_flow_table', 'stock_out_flow_table', 'vendors',
      'bill_item', 'credit_notes', 'credit_note_items',
      'transfer_order', 'transfer_order_items',
      'cash_transactions', 'payments_made'
    ];

    console.log('// Copy these to config/tables.js\n');

    tableNames.forEach(name => {
      // Try to find matching table
      const matches = result.tables.filter(t =>
        t.viewName.toLowerCase().includes(name) ||
        t.viewName.toLowerCase().replace(/_/g, ' ').includes(name.replace(/_/g, ' '))
      );

      if (matches.length > 0) {
        const match = matches[0];
        console.log(`  {`);
        console.log(`    viewId: '${match.viewId}',`);
        console.log(`    tableName: '${name}',`);
        console.log(`    description: '${match.viewName}',`);
        console.log(`    estimatedRows: ${match.recordCount || 0},`);
        console.log(`    priority: 'normal'`);
        console.log(`  },`);
      } else {
        console.log(`  // ⚠️  NOT FOUND: ${name}`);
      }
    });

    console.log('\n\n');
    console.log('='.repeat(80));
    console.log('ALL AVAILABLE TABLES IN WORKSPACE');
    console.log('='.repeat(80));
    console.log(JSON.stringify(result.tables, null, 2));

  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error(error.stack);
    process.exit(1);
  }
}

// Run the script
fetchViewIds();
