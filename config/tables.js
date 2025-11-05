// Zoho Analytics table configurations for bulk export
// NEW ORGANIZATION - Workspace ID: 3097791000000004006
// Workspace Name: Zoho Books Analytics
//
// ✅ View IDs fetched on 2025-11-05
// ✅ Updated with cash_transactions and bill_item view IDs

const BULK_EXPORT_TABLES = [
  {
    viewId: '3097791000000004095',
    tableName: 'customers',
    description: 'Customer contact data from Zoho Books',
    estimatedRows: 0,
    priority: 'high'
  },
  {
    viewId: '3097791000000004096',
    tableName: 'items',
    description: 'Items/Products from Zoho Books',
    estimatedRows: 0,
    priority: 'high'
  },
  {
    viewId: '3097791000000004100',
    tableName: 'invoices',
    description: 'Sales invoices from Zoho Books',
    estimatedRows: 0,
    priority: 'high'
  },
  {
    viewId: '3097791000000004097',
    tableName: 'accounts',
    description: 'Chart of accounts from Zoho Books',
    estimatedRows: 0,
    priority: 'high'
  },
  {
    viewId: '3097791000000004115',
    tableName: 'accrual_transactions',
    description: 'Accrual-based transactions',
    estimatedRows: 0,
    priority: 'high'
  },
  {
    viewId: '3097791000000004145',
    tableName: 'bills',
    description: 'Purchase bills from Zoho Books',
    estimatedRows: 0,
    priority: 'high'
  },
  // Note: branch table not found in this workspace - single location org
  {
    viewId: '3097791000000004287',
    tableName: 'fifo_mapping_table',
    description: 'FIFO inventory cost tracking',
    estimatedRows: 0,
    priority: 'normal'
  },
  {
    viewId: '3097791000000004101',
    tableName: 'invoice_items',
    description: 'Line items from invoices',
    estimatedRows: 0,
    priority: 'high'
  },
  {
    viewId: '3097791000000004285',
    tableName: 'stock_in_flow_table',
    description: 'Inventory inflow transactions',
    estimatedRows: 0,
    priority: 'normal'
  },
  {
    viewId: '3097791000000004286',
    tableName: 'stock_out_flow_table',
    description: 'Inventory outflow transactions',
    estimatedRows: 0,
    priority: 'normal'
  },
  {
    viewId: '3097791000000004111',
    tableName: 'vendors',
    description: 'Vendor/Supplier master data',
    estimatedRows: 0,
    priority: 'high'
  },
  {
    viewId: '3097791000000394036',
    tableName: 'bill_item',
    description: 'Bill line items from Zoho Books',
    estimatedRows: 0,
    priority: 'high'
  },
  {
    viewId: '3097791000000004105',
    tableName: 'credit_notes',
    description: 'Customer credit notes',
    estimatedRows: 0,
    priority: 'normal'
  },
  {
    viewId: '3097791000000004106',
    tableName: 'credit_note_items',
    description: 'Line items from credit notes',
    estimatedRows: 0,
    priority: 'normal'
  },
  // Note: transfer_order and transfer_order_items not available in this workspace
  {
    viewId: '3097791000000394002',
    tableName: 'cash_transactions',
    description: 'Cash transaction entries',
    estimatedRows: 0,
    priority: 'normal'
  },
  {
    viewId: '3097791000000004110',
    tableName: 'payments_made',
    description: 'Payment transactions to vendors',
    estimatedRows: 0,
    priority: 'normal'
  },
  {
    viewId: '3097791000000004114',
    tableName: 'sales_persons',
    description: 'Sales person master data',
    estimatedRows: 0,
    priority: 'low'
  }
];

// Tables available but not configured (may add later if needed):
// - Customer Payments (3097791000000004103)
// - Invoice Payments (3097791000000004102)
// - Vendor Credits (3097791000000004108)
// - Vendor Credits Bill (3097791000000004113)
// - Expenses (3097791000000004107)
// - Quotes (3097791000000004098)
// - Quote Items (3097791000000004099)
// - Sales Orders (3097791000000004141)
// - Sales Order Items (3097791000000004142)
// - Purchase Order Items (3097791000000004144)
// - Projects (3097791000000004261)
// - Taxes (3097791000000004170)
// - Users (3097791000000004193)

// Export configuration
const EXPORT_CONFIG = {
  defaultFormat: 'csv',
  maxRetries: 3,
  retryDelay: 5000,
  batchSize: 3, // Process 3 tables at a time
  timeout: 300000
};

module.exports = {
  BULK_EXPORT_TABLES,
  EXPORT_CONFIG
};
