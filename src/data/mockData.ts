import {
  Tenant,
  Branch,
  Product,
  Vendor,
  PurchaseOrder,
  Promotion,
  Customer,
  AggregatorOrder,
  UserAccount,
  PermissionMatrix,
  HardwareDevice,
  AuditLog,
  SaleTransaction,
  HeldOrder
} from '../types';

export const initialTenants: Tenant[] = [
  {
    id: 'tenant-1',
    name: 'GreenMart Supermarkets LLC',
    code: 'GMART',
    trn: '100234567800003',
    currency: 'AED',
    vatRate: 0.05,
    plan: 'Enterprise Pro',
    address: 'Sheikh Zayed Road, Al Barsha 1, Dubai, UAE',
    phone: '+971 4 388 9000',
    primaryColor: '#059669',
  },
  {
    id: 'tenant-2',
    name: 'GrandExpress Hypermarkets',
    code: 'GEXPRESS',
    trn: '100498721100003',
    currency: 'AED',
    vatRate: 0.05,
    plan: 'Retail Multi-Store',
    address: 'Corniche Road, Abu Dhabi, UAE',
    phone: '+971 2 677 1234',
    primaryColor: '#2563eb',
  },
];

// 2 branches only
export const initialBranches: Branch[] = [
  {
    id: 'br-1',
    tenantId: 'tenant-1',
    name: 'Al Barsha Branch',
    code: 'DXB-01',
    city: 'Dubai',
    manager: 'Tariq Mansoor',
    phone: '+971 4 399 1101',
    todaySales: 24850.50,
    stockAlerts: 4,
  },
  {
    id: 'br-2',
    tenantId: 'tenant-1',
    name: 'Marina Mall Branch',
    code: 'DXB-02',
    city: 'Dubai',
    manager: 'Sarah Jenkins',
    phone: '+971 4 452 8820',
    todaySales: 18420.00,
    stockAlerts: 2,
  },
];

// 5 products — stockPerBranch has exactly 2 entries
export const initialProducts: Product[] = [
  {
    id: 'p-1',
    tenantId: 'tenant-1',
    sku: 'DAI-MILK-2L',
    barcode: '6291001000123',
    name: 'Milk 2L',
    category: 'Dairy & Eggs',
    price: 11.50,
    costPrice: 8.20,
    unit: 'Bottle',
    batchNo: 'B-2026-08A',
    expiryDate: '2026-08-20',
    reorderLevel: 25,
    stockPerBranch: [
      { branchId: 'br-1', branchName: 'Al Barsha Branch', quantity: 45 },
      { branchId: 'br-2', branchName: 'Marina Mall Branch', quantity: 18 },
    ],
  },
  {
    id: 'p-2',
    tenantId: 'tenant-1',
    sku: 'BEV-COLA-330ML',
    barcode: '5000112619236',
    name: 'Coca Cola 330ml',
    category: 'Beverages',
    price: 4.75,
    costPrice: 2.80,
    unit: 'Can',
    batchNo: 'B-2026-06F',
    expiryDate: '2027-06-30',
    reorderLevel: 50,
    stockPerBranch: [
      { branchId: 'br-1', branchName: 'Al Barsha Branch', quantity: 120 },
      { branchId: 'br-2', branchName: 'Marina Mall Branch', quantity: 85 },
    ],
  },
  {
    id: 'p-3',
    tenantId: 'tenant-1',
    sku: 'GRN-RICE-5KG',
    barcode: '6291003442109',
    name: 'Basmati Rice 5kg',
    category: 'Grains & Staples',
    price: 28.00,
    costPrice: 18.50,
    unit: 'Bag',
    batchNo: 'B-2026-05C',
    expiryDate: '2027-05-01',
    reorderLevel: 10,
    stockPerBranch: [
      { branchId: 'br-1', branchName: 'Al Barsha Branch', quantity: 30 },
      { branchId: 'br-2', branchName: 'Marina Mall Branch', quantity: 15 },
    ],
  },
  {
    id: 'p-4',
    tenantId: 'tenant-1',
    sku: 'PRO-BANANA-KG',
    barcode: '2000001004501',
    name: 'Bananas (Per Kg)',
    category: 'Fresh Produce',
    price: 6.50,
    costPrice: 3.90,
    unit: 'Kg',
    batchNo: 'B-2026-0809',
    expiryDate: '2026-08-18',
    reorderLevel: 30,
    stockPerBranch: [
      { branchId: 'br-1', branchName: 'Al Barsha Branch', quantity: 65 },
      { branchId: 'br-2', branchName: 'Marina Mall Branch', quantity: 40 },
    ],
  },
  {
    id: 'p-5',
    tenantId: 'tenant-1',
    sku: 'SNK-CHIPS-200G',
    barcode: '6291011122334',
    name: 'Potato Chips 200g',
    category: 'Snacks',
    price: 8.25,
    costPrice: 5.10,
    unit: 'Bag',
    batchNo: 'B-2026-04X',
    expiryDate: '2026-11-15',
    reorderLevel: 40,
    stockPerBranch: [
      { branchId: 'br-1', branchName: 'Al Barsha Branch', quantity: 110 },
      { branchId: 'br-2', branchName: 'Marina Mall Branch', quantity: 70 },
    ],
  },
];

// 4 vendors
export const initialVendors: Vendor[] = [
  {
    id: 'v-1',
    tenantId: 'tenant-1',
    name: 'Al Rawabi Dairy Co.',
    contactPerson: 'Ahmed El Sayed',
    email: 'orders@alrawabi.ae',
    phone: '+971 4 880 1234',
    trn: '100012345600003',
    outstandingBalance: 14250.00,
    category: 'Dairy & Beverages',
  },
  {
    id: 'v-2',
    tenantId: 'tenant-1',
    name: 'Unilever Gulf LLC',
    contactPerson: 'Rania Al Mansoori',
    email: 'supply@unilever.com',
    phone: '+971 4 800 8645',
    trn: '100055588800003',
    outstandingBalance: 32800.00,
    category: 'Household & FMCG',
  },
  {
    id: 'v-3',
    tenantId: 'tenant-1',
    name: 'Fresh Fruits Company LLC',
    contactPerson: 'Vikram Sharma',
    email: 'produce@freshfruitsae.com',
    phone: '+971 4 333 9988',
    trn: '100099881100003',
    outstandingBalance: 8450.00,
    category: 'Fresh Produce',
  },
  {
    id: 'v-4',
    tenantId: 'tenant-1',
    name: 'Al Madina Trading',
    contactPerson: 'Omar Farooq',
    email: 'orders@almadinatrading.ae',
    phone: '+971 4 556 7700',
    trn: '100077744400003',
    outstandingBalance: 5900.00,
    category: 'Grains & Staples',
  },
];

// 5 purchase orders
export const initialPurchaseOrders: PurchaseOrder[] = [
  {
    id: 'po-101',
    poNumber: 'PO-2026-0881',
    tenantId: 'tenant-1',
    vendorId: 'v-1',
    vendorName: 'Al Rawabi Dairy Co.',
    branchId: 'br-1',
    branchName: 'Al Barsha Branch',
    items: [
      { productId: 'p-1', productName: 'Milk 2L', quantity: 200, unitPrice: 8.20, totalPrice: 1640.00, receivedQty: 200 },
    ],
    totalAmount: 1640.00,
    status: 'GRN Received',
    orderDate: '2026-08-08',
    expectedDelivery: '2026-08-10',
  },
  {
    id: 'po-102',
    poNumber: 'PO-2026-0882',
    tenantId: 'tenant-1',
    vendorId: 'v-2',
    vendorName: 'Unilever Gulf LLC',
    branchId: 'br-2',
    branchName: 'Marina Mall Branch',
    items: [
      { productId: 'p-5', productName: 'Potato Chips 200g', quantity: 50, unitPrice: 5.10, totalPrice: 255.00, receivedQty: 0 },
    ],
    totalAmount: 255.00,
    status: 'PO Issued',
    orderDate: '2026-08-10',
    expectedDelivery: '2026-08-14',
  },
  {
    id: 'po-103',
    poNumber: 'PO-2026-0883',
    tenantId: 'tenant-1',
    vendorId: 'v-3',
    vendorName: 'Fresh Fruits Company LLC',
    branchId: 'br-1',
    branchName: 'Al Barsha Branch',
    items: [
      { productId: 'p-4', productName: 'Bananas (Per Kg)', quantity: 150, unitPrice: 3.90, totalPrice: 585.00, receivedQty: 150 },
    ],
    totalAmount: 585.00,
    status: 'Vendor Invoiced',
    orderDate: '2026-08-05',
    expectedDelivery: '2026-08-07',
  },
  {
    id: 'po-104',
    poNumber: 'PO-2026-0884',
    tenantId: 'tenant-1',
    vendorId: 'v-4',
    vendorName: 'Al Madina Trading',
    branchId: 'br-2',
    branchName: 'Marina Mall Branch',
    items: [
      { productId: 'p-3', productName: 'Basmati Rice 5kg', quantity: 100, unitPrice: 18.50, totalPrice: 1850.00, receivedQty: 0 },
    ],
    totalAmount: 1850.00,
    status: 'PO Issued',
    orderDate: '2026-08-11',
    expectedDelivery: '2026-08-15',
  },
  {
    id: 'po-105',
    poNumber: 'PO-2026-0885',
    tenantId: 'tenant-1',
    vendorId: 'v-1',
    vendorName: 'Al Rawabi Dairy Co.',
    branchId: 'br-2',
    branchName: 'Marina Mall Branch',
    items: [
      { productId: 'p-2', productName: 'Coca Cola 330ml', quantity: 300, unitPrice: 2.80, totalPrice: 840.00, receivedQty: 300 },
    ],
    totalAmount: 840.00,
    status: 'GRN Received',
    orderDate: '2026-08-03',
    expectedDelivery: '2026-08-05',
  },
];

// 3 promotions (under 5 limit — ok)
export const initialPromotions: Promotion[] = [
  {
    id: 'promo-1',
    tenantId: 'tenant-1',
    title: 'Dairy 15% Off',
    type: 'Percentage',
    value: 15,
    applicableCategory: 'Dairy & Eggs',
    startDate: '2026-08-10',
    endDate: '2026-08-18',
    isActive: true,
    code: 'DAIRY15'
  },
  {
    id: 'promo-2',
    tenantId: 'tenant-1',
    title: 'Buy 2 Colas Get 1 Free',
    type: 'Buy X Get Y',
    value: 33.3,
    applicableProductId: 'p-2',
    startDate: '2026-08-01',
    endDate: '2026-08-31',
    isActive: true,
    code: 'COLA3FOR2'
  },
  {
    id: 'promo-3',
    tenantId: 'tenant-1',
    title: 'AED 10 Off Basket',
    type: 'Fixed Discount',
    value: 10,
    startDate: '2026-08-01',
    endDate: '2026-08-31',
    isActive: false,
    code: 'SAVE10'
  },
];

// 5 customers
export const initialCustomers: Customer[] = [
  {
    id: 'c-1',
    tenantId: 'tenant-1',
    name: 'Mohammad Al Shamsi',
    phone: '+971 50 123 4567',
    email: 'm.shamsi@gmail.com',
    totalSpend: 4850.00,
    loyaltyPoints: 485,
    lastVisit: '2026-08-11',
    tier: 'Gold',
    purchaseHistory: [
      { invoiceNo: 'INV-DXB01-20260811-004', date: '2026-08-11', total: 142.50 },
      { invoiceNo: 'INV-DXB01-20260804-012', date: '2026-08-04', total: 320.00 },
    ]
  },
  {
    id: 'c-2',
    tenantId: 'tenant-1',
    name: 'Elena Rostova',
    phone: '+971 52 987 6543',
    email: 'elena.r@outlook.com',
    totalSpend: 12400.00,
    loyaltyPoints: 1240,
    lastVisit: '2026-08-10',
    tier: 'Platinum',
    purchaseHistory: [
      { invoiceNo: 'INV-DXB02-20260810-019', date: '2026-08-10', total: 450.00 },
    ]
  },
  {
    id: 'c-3',
    tenantId: 'tenant-1',
    name: 'Omar Farooq',
    phone: '+971 56 444 3210',
    email: 'omar.f@yahoo.com',
    totalSpend: 1120.00,
    loyaltyPoints: 112,
    lastVisit: '2026-08-09',
    tier: 'Silver',
    purchaseHistory: [
      { invoiceNo: 'INV-DXB01-20260809-002', date: '2026-08-09', total: 95.00 },
    ]
  },
  {
    id: 'c-4',
    tenantId: 'tenant-1',
    name: 'Ayesha Siddiqui',
    phone: '+971 55 321 0987',
    email: 'ayesha.s@gmail.com',
    totalSpend: 2300.00,
    loyaltyPoints: 230,
    lastVisit: '2026-08-08',
    tier: 'Silver',
    purchaseHistory: [
      { invoiceNo: 'INV-DXB01-20260808-007', date: '2026-08-08', total: 187.00 },
    ]
  },
  {
    id: 'c-5',
    tenantId: 'tenant-1',
    name: 'James Miller',
    phone: '+971 50 888 7654',
    email: 'j.miller@hotmail.com',
    totalSpend: 780.00,
    loyaltyPoints: 78,
    lastVisit: '2026-08-07',
    tier: 'Silver',
    purchaseHistory: [
      { invoiceNo: 'INV-DXB02-20260807-003', date: '2026-08-07', total: 65.50 },
    ]
  },
];

// 4 aggregator orders (total across all columns — under 5 limit)
export const initialAggregatorOrders: AggregatorOrder[] = [
  {
    id: 'agg-1',
    platform: 'Talabat',
    orderNumber: 'TAL-882109',
    customerName: 'Fatima Al Hamadi',
    customerAddress: 'Villa 24, Al Barsha 2, Dubai',
    items: [
      { name: 'Milk 2L', qty: 2, price: 11.50 },
      { name: 'Bananas (1kg)', qty: 1, price: 6.50 },
    ],
    total: 29.50,
    status: 'New',
    createdAt: '10 mins ago',
    estimatedDeliveryMinutes: 25,
  },
  {
    id: 'agg-2',
    platform: 'Careem',
    orderNumber: 'CRM-440192',
    customerName: 'Jason Bourne',
    customerAddress: 'Apt 1402, Princess Tower, Dubai Marina',
    items: [
      { name: 'Coca Cola 330ml', qty: 6, price: 4.75 },
      { name: 'Potato Chips 200g', qty: 2, price: 8.25 },
    ],
    total: 45.00,
    status: 'Preparing',
    createdAt: '18 mins ago',
    estimatedDeliveryMinutes: 20,
  },
  {
    id: 'agg-3',
    platform: 'InstaShop',
    orderNumber: 'INS-991204',
    customerName: 'Ayesha Siddiqui',
    customerAddress: 'Townhouse 8, Lakes District, Dubai',
    items: [
      { name: 'Basmati Rice 5kg', qty: 1, price: 28.00 },
      { name: 'Milk 2L', qty: 2, price: 11.50 },
    ],
    total: 51.00,
    status: 'Ready',
    createdAt: '25 mins ago',
    estimatedDeliveryMinutes: 15,
  },
  {
    id: 'agg-4',
    platform: 'Deliveroo',
    orderNumber: 'DEL-301290',
    customerName: 'Zayd Al Nayan',
    customerAddress: 'Al Reem Island, Tower B, Abu Dhabi',
    items: [
      { name: 'Milk 2L', qty: 1, price: 11.50 },
      { name: 'Coca Cola 330ml', qty: 2, price: 4.75 },
    ],
    total: 21.00,
    status: 'Dispatched',
    createdAt: '35 mins ago',
    estimatedDeliveryMinutes: 5,
  },
];

// 5 users
export const initialUsers: UserAccount[] = [
  {
    id: 'u-1',
    tenantId: 'tenant-1',
    name: 'Zaid Hassan',
    email: 'zaid@greenmart.ae',
    role: 'Admin',
    branchName: 'Head Office',
    status: 'Active',
    lastLogin: 'Today, 09:15 AM'
  },
  {
    id: 'u-2',
    tenantId: 'tenant-1',
    name: 'Tariq Mansoor',
    email: 'tariq@greenmart.ae',
    role: 'Manager',
    branchName: 'Al Barsha Branch',
    status: 'Active',
    lastLogin: 'Today, 08:30 AM'
  },
  {
    id: 'u-3',
    tenantId: 'tenant-1',
    name: 'Hamdan Al Mazrouei',
    email: 'hamdan@greenmart.ae',
    role: 'Cashier',
    branchName: 'Al Barsha Branch',
    status: 'Active',
    lastLogin: 'Today, 07:45 AM'
  },
  {
    id: 'u-4',
    tenantId: 'tenant-1',
    name: 'Sarah Jenkins',
    email: 'sarah@greenmart.ae',
    role: 'Manager',
    branchName: 'Marina Mall Branch',
    status: 'Active',
    lastLogin: 'Yesterday, 06:10 PM'
  },
  {
    id: 'u-5',
    tenantId: 'tenant-1',
    name: 'Khalid Al Hashimi',
    email: 'khalid@greenmart.ae',
    role: 'Cashier',
    branchName: 'Marina Mall Branch',
    status: 'Inactive',
    lastLogin: '2026-08-09, 11:00 AM'
  },
];

// 5 permission matrix rows
export const initialPermissionMatrix: PermissionMatrix[] = [
  { module: 'Dashboard', canView: true, canEdit: false, canDelete: false },
  { module: 'POS Till', canView: true, canEdit: true, canDelete: false },
  { module: 'Inventory', canView: true, canEdit: true, canDelete: true },
  { module: 'Purchasing', canView: true, canEdit: true, canDelete: false },
  { module: 'VAT Reports', canView: true, canEdit: false, canDelete: false },
];

// 4 hardware devices (under 5 — ok)
export const initialHardwareDevices: HardwareDevice[] = [
  { id: 'hw-1', name: 'Barcode Scanner', type: 'Scanner', connection: 'USB', status: 'Connected' },
  { id: 'hw-2', name: 'Receipt Printer', type: 'Printer', connection: 'Ethernet', status: 'Connected' },
  { id: 'hw-3', name: 'Cash Drawer', type: 'Drawer', connection: 'USB', status: 'Connected' },
  { id: 'hw-4', name: 'Card Terminal', type: 'Terminal', connection: 'Ethernet', status: 'Connected' },
];

// 5 audit logs
export const initialAuditLogs: AuditLog[] = [
  { id: 'log-1', timestamp: '2026-08-11 11:20:14', user: 'Hamdan Al Mazrouei', action: 'POS Sale', details: 'Invoice #INV-DXB01-20260811-004 | AED 142.50 | Card' },
  { id: 'log-2', timestamp: '2026-08-11 10:45:02', user: 'Tariq Mansoor', action: 'Stock Transfer', details: 'Transferred 20x Milk 2L from Al Barsha to Marina Mall' },
  { id: 'log-3', timestamp: '2026-08-11 09:30:18', user: 'Zaid Hassan', action: 'Promotion Created', details: 'Activated "Dairy 15% Off"' },
  { id: 'log-4', timestamp: '2026-08-10 16:15:22', user: 'Hamdan Al Mazrouei', action: 'Order Held', details: 'Held cart for customer Elena Rostova' },
  { id: 'log-5', timestamp: '2026-08-10 14:05:10', user: 'Sarah Jenkins', action: 'Product Added', details: 'Added new SKU: Potato Chips 200g' },
];

// 3 recent sales (under 5 — ok)
export const initialRecentSales: SaleTransaction[] = [
  {
    id: 'sale-1',
    invoiceNo: 'INV-DXB01-20260811-004',
    tenantId: 'tenant-1',
    branchId: 'br-1',
    branchName: 'Al Barsha Branch',
    cashierName: 'Hamdan Al Mazrouei',
    customerName: 'Mohammad Al Shamsi',
    customerPhone: '+971 50 123 4567',
    items: [
      { product: initialProducts[0], quantity: 2 },
      { product: initialProducts[4], quantity: 3 },
    ],
    subtotal: 47.75,
    discountAmount: 0,
    vatAmount: 2.39,
    total: 50.14,
    payment: {
      method: 'Card',
      cardAmount: 50.14,
      transactionRef: 'AUTH-UAE-992182'
    },
    timestamp: '2026-08-11T11:20:14',
    status: 'Completed'
  },
  {
    id: 'sale-2',
    invoiceNo: 'INV-DXB01-20260811-003',
    tenantId: 'tenant-1',
    branchId: 'br-1',
    branchName: 'Al Barsha Branch',
    cashierName: 'Hamdan Al Mazrouei',
    customerName: 'Elena Rostova',
    customerPhone: '+971 52 987 6543',
    items: [
      { product: initialProducts[2], quantity: 1 },
      { product: initialProducts[1], quantity: 4 },
    ],
    subtotal: 47.00,
    discountAmount: 10.00,
    vatAmount: 1.85,
    total: 38.85,
    payment: {
      method: 'Cash',
      tendered: 40.00,
      change: 1.15
    },
    timestamp: '2026-08-11T10:52:00',
    status: 'Completed'
  },
  {
    id: 'sale-3',
    invoiceNo: 'INV-DXB02-20260811-001',
    tenantId: 'tenant-1',
    branchId: 'br-2',
    branchName: 'Marina Mall Branch',
    cashierName: 'Sarah Jenkins',
    customerName: 'Walk-in Customer',
    customerPhone: '',
    items: [
      { product: initialProducts[1], quantity: 6 },
      { product: initialProducts[3], quantity: 2 },
    ],
    subtotal: 41.50,
    discountAmount: 0,
    vatAmount: 2.08,
    total: 43.58,
    payment: {
      method: 'Card',
      cardAmount: 43.58,
      transactionRef: 'AUTH-UAE-771341'
    },
    timestamp: '2026-08-11T09:15:00',
    status: 'Completed'
  },
];

// 1 held order (under 5 — ok)
export const initialHeldOrders: HeldOrder[] = [
  {
    id: 'hold-1',
    customerName: 'Rashid Al Maktoum',
    heldAt: '10:45 AM',
    note: 'Customer went to get item from bakery aisle',
    items: [
      { product: initialProducts[1], quantity: 4 },
      { product: initialProducts[3], quantity: 2 },
    ]
  }
];
