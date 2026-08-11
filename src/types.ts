export type Role = 'Admin' | 'Manager' | 'Cashier';

export interface Tenant {
  id: string;
  name: string;
  code: string;
  logoUrl?: string;
  trn: string;
  currency: string;
  vatRate: number; // e.g. 0.05 for 5% UAE VAT
  plan: 'Enterprise Pro' | 'Retail Multi-Store' | 'Starter';
  address: string;
  phone: string;
  primaryColor: string;
}

export interface Branch {
  id: string;
  tenantId: string;
  name: string;
  code: string;
  city: string;
  manager: string;
  phone: string;
  todaySales: number;
  stockAlerts: number;
}

export interface StockPerBranch {
  branchId: string;
  branchName: string;
  quantity: number;
}

export interface Product {
  id: string;
  tenantId: string;
  sku: string;
  barcode: string;
  name: string;
  category: string;
  price: number;
  costPrice: number;
  unit: string;
  batchNo: string;
  expiryDate: string; // YYYY-MM-DD
  reorderLevel: number;
  stockPerBranch: StockPerBranch[];
  imageUrl?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  discountPercent?: number;
}

export interface PaymentDetails {
  method: 'Cash' | 'Card' | 'Split';
  cashAmount?: number;
  cardAmount?: number;
  tendered?: number;
  change?: number;
  transactionRef?: string;
}

export interface SaleTransaction {
  id: string;
  invoiceNo: string;
  tenantId: string;
  branchId: string;
  branchName: string;
  cashierName: string;
  customerName?: string;
  customerPhone?: string;
  items: CartItem[];
  subtotal: number;
  discountAmount: number;
  vatAmount: number; // 5% VAT
  total: number;
  payment: PaymentDetails;
  timestamp: string; // ISO string
  status: 'Completed' | 'Refunded' | 'Held';
}

export interface Vendor {
  id: string;
  tenantId: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  trn: string;
  outstandingBalance: number;
  category: string;
}

export type POStatus = 'Draft' | 'PO Issued' | 'GRN Received' | 'Vendor Invoiced';

export interface POLineItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  receivedQty?: number;
}

export interface PurchaseOrder {
  id: string;
  poNumber: string;
  tenantId: string;
  vendorId: string;
  vendorName: string;
  branchId: string;
  branchName: string;
  items: POLineItem[];
  totalAmount: number;
  status: POStatus;
  orderDate: string;
  expectedDelivery: string;
}

export interface Promotion {
  id: string;
  tenantId: string;
  title: string;
  type: 'Percentage' | 'Fixed Discount' | 'Buy X Get Y';
  value: number;
  applicableCategory?: string;
  applicableProductId?: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
  code?: string;
}

export interface Customer {
  id: string;
  tenantId: string;
  name: string;
  phone: string;
  email: string;
  totalSpend: number;
  loyaltyPoints: number;
  lastVisit: string;
  tier: 'Silver' | 'Gold' | 'Platinum';
  purchaseHistory: {
    invoiceNo: string;
    date: string;
    total: number;
  }[];
}

export type AggregatorPlatform = 'Talabat' | 'Careem' | 'InstaShop' | 'Deliveroo';
export type AggregatorStatus = 'New' | 'Preparing' | 'Ready' | 'Dispatched';

export interface AggregatorOrder {
  id: string;
  platform: AggregatorPlatform;
  orderNumber: string;
  customerName: string;
  customerAddress: string;
  items: { name: string; qty: number; price: number }[];
  total: number;
  status: AggregatorStatus;
  createdAt: string;
  estimatedDeliveryMinutes: number;
}

export interface UserAccount {
  id: string;
  tenantId: string;
  name: string;
  email: string;
  role: Role;
  branchName: string;
  status: 'Active' | 'Inactive';
  lastLogin: string;
}

export interface PermissionMatrix {
  module: string;
  canView: boolean;
  canEdit: boolean;
  canDelete: boolean;
}

export interface HardwareDevice {
  id: string;
  name: string;
  type: 'Scanner' | 'Printer' | 'Drawer' | 'Scale' | 'Terminal';
  connection: 'USB' | 'Ethernet' | 'Bluetooth';
  status: 'Connected' | 'Disconnected';
}

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  details: string;
}

export interface HeldOrder {
  id: string;
  customerName?: string;
  items: CartItem[];
  heldAt: string;
  note?: string;
}
