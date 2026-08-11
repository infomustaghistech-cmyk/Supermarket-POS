import React, { createContext, useContext, useState, useEffect } from 'react';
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
  HeldOrder,
  CartItem,
  PaymentDetails,
  POStatus,
  AggregatorStatus
} from '../types';

import {
  initialTenants,
  initialBranches,
  initialProducts,
  initialVendors,
  initialPurchaseOrders,
  initialPromotions,
  initialCustomers,
  initialAggregatorOrders,
  initialUsers,
  initialPermissionMatrix,
  initialHardwareDevices,
  initialAuditLogs,
  initialRecentSales,
  initialHeldOrders
} from '../data/mockData';

export type ViewMode =
  | 'dashboard'
  | 'pos-till'
  | 'products'
  | 'purchasing'
  | 'promotions'
  | 'customers'
  | 'branches'
  | 'vat-reports'
  | 'users-rbac'
  | 'aggregators'
  | 'settings';

export interface ToastMessage {
  id: string;
  title: string;
  message: string;
  type?: 'success' | 'info' | 'warning' | 'error';
}

interface AppContextType {
  activeView: ViewMode;
  setActiveView: (view: ViewMode) => void;
  
  // Tenants
  tenants: Tenant[];
  currentTenant: Tenant;
  setCurrentTenant: (tenant: Tenant) => void;
  
  // Branches
  branches: Branch[];
  currentBranch: Branch;
  setCurrentBranch: (branch: Branch) => void;

  // Products
  products: Product[];
  addProduct: (newProd: Omit<Product, 'id' | 'tenantId'>) => void;
  updateProductStock: (productId: string, branchId: string, deltaQty: number) => void;

  // Cart / POS Till State
  cart: CartItem[];
  addToCart: (product: Product, qty?: number) => void;
  updateCartQty: (productId: string, delta: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  appliedDiscountPercent: number;
  setAppliedDiscountPercent: (percent: number) => void;
  discountCode: string;
  setDiscountCode: (code: string) => void;
  heldOrders: HeldOrder[];
  holdCurrentOrder: (note?: string, customerName?: string) => void;
  restoreHeldOrder: (holdId: string) => void;
  removeHeldOrder: (holdId: string) => void;

  // Sales & Transactions
  salesHistory: SaleTransaction[];
  completeSale: (payment: PaymentDetails, customerName?: string, customerPhone?: string) => SaleTransaction;
  activeReceipt: SaleTransaction | null;
  setActiveReceipt: (receipt: SaleTransaction | null) => void;

  // Vendors & POs
  vendors: Vendor[];
  purchaseOrders: PurchaseOrder[];
  createPurchaseOrder: (poData: Omit<PurchaseOrder, 'id' | 'poNumber' | 'tenantId' | 'status'>) => void;
  updatePOStatus: (poId: string, status: POStatus) => void;

  // Promotions
  promotions: Promotion[];
  addPromotion: (promo: Omit<Promotion, 'id' | 'tenantId'>) => void;
  togglePromotionActive: (promoId: string) => void;

  // Customers
  customers: Customer[];
  addCustomer: (customer: Omit<Customer, 'id' | 'tenantId' | 'totalSpend' | 'loyaltyPoints' | 'lastVisit' | 'tier' | 'purchaseHistory'>) => void;
  redeemCustomerPoints: (customerId: string, pointsToRedeem: number) => void;

  // Stock Transfer
  transferStock: (sourceBranchId: string, destBranchId: string, productId: string, quantity: number) => void;

  // Aggregator Delivery Orders
  aggregatorOrders: AggregatorOrder[];
  updateAggregatorStatus: (orderId: string, status: AggregatorStatus) => void;
  aggregatorSync: Record<string, boolean>;
  toggleAggregatorSync: (platform: string) => void;

  // Hardware Devices
  hardwareDevices: HardwareDevice[];
  toggleHardwareStatus: (id: string) => void;

  // Users & RBAC
  users: UserAccount[];
  permissionMatrix: PermissionMatrix[];
  updatePermission: (index: number, key: 'canView' | 'canEdit' | 'canDelete', value: boolean) => void;

  // Audit Logs
  auditLogs: AuditLog[];
  logAction: (action: string, details: string) => void;

  // Toasts
  toast: ToastMessage | null;
  showToast: (title: string, message: string, type?: ToastMessage['type']) => void;

  // Auth State & Actions
  isLoggedIn: boolean;
  currentUser: { name: string; email: string; role: any; branchName: string } | null;
  login: (email: string, password?: string, role?: string) => boolean;
  signup: (name: string, email: string, password?: string) => boolean;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeView, setActiveView] = useState<ViewMode>('dashboard');
  const [users] = useState<UserAccount[]>(initialUsers);

  // Auth state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<{
    name: string;
    email: string;
    role: any;
    branchName: string;
  } | null>(null);

  const login = (email: string, password?: string, role?: string): boolean => {
    if (!email || !email.trim() || !password || !password.trim()) {
      return false;
    }
    const derivedRole = role || 'Admin';
    const existingUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    const name = existingUser ? existingUser.name : (email.split('@')[0] || 'User');
    const branchName = existingUser ? existingUser.branchName : 'Al Barsha Branch';

    setIsLoggedIn(true);
    setCurrentUser({
      name,
      email,
      role: derivedRole,
      branchName
    });

    if (derivedRole === 'Cashier') {
      setActiveView('pos-till');
    } else {
      setActiveView('dashboard');
    }
    return true;
  };

  const signup = (name: string, email: string, password?: string): boolean => {
    if (!name || !name.trim() || !email || !email.trim() || !password || !password.trim()) {
      return false;
    }
    setIsLoggedIn(true);
    setCurrentUser({
      name,
      email,
      role: 'Admin',
      branchName: 'Al Barsha Branch'
    });
    setActiveView('dashboard');
    return true;
  };

  const logout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setActiveView('dashboard');
  };

  const [tenants] = useState<Tenant[]>(initialTenants);
  const [currentTenant, setCurrentTenant] = useState<Tenant>(initialTenants[0]);

  const [branches] = useState<Branch[]>(initialBranches);
  const [currentBranch, setCurrentBranch] = useState<Branch>(initialBranches[0]);

  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [appliedDiscountPercent, setAppliedDiscountPercent] = useState<number>(0);
  const [discountCode, setDiscountCode] = useState<string>('');

  const [heldOrders, setHeldOrders] = useState<HeldOrder[]>(initialHeldOrders);
  const [salesHistory, setSalesHistory] = useState<SaleTransaction[]>(initialRecentSales);
  const [activeReceipt, setActiveReceipt] = useState<SaleTransaction | null>(null);

  const [vendors] = useState<Vendor[]>(initialVendors);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>(initialPurchaseOrders);

  const [promotions, setPromotions] = useState<Promotion[]>(initialPromotions);
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);

  const [aggregatorOrders, setAggregatorOrders] = useState<AggregatorOrder[]>(initialAggregatorOrders);
  const [aggregatorSync, setAggregatorSync] = useState<Record<string, boolean>>({
    Talabat: true,
    Careem: true,
    InstaShop: true,
    Deliveroo: true
  });

  const [hardwareDevices, setHardwareDevices] = useState<HardwareDevice[]>(initialHardwareDevices);
  const [permissionMatrix, setPermissionMatrix] = useState<PermissionMatrix[]>(initialPermissionMatrix);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(initialAuditLogs);

  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = (title: string, message: string, type: ToastMessage['type'] = 'success') => {
    const id = Math.random().toString(36).substr(2, 9);
    setToast({ id, title, message, type });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  const logAction = (action: string, details: string) => {
    const newLog: AuditLog = {
      id: 'log-' + Date.now(),
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      user: 'Cashier / Admin User',
      action,
      details
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // Cart operations
  const addToCart = (product: Product, qty = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, { product, quantity: qty }];
    });
  };

  const updateCartQty = (productId: string, delta: number) => {
    setCart(prev => {
      return prev
        .map(item => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
    setAppliedDiscountPercent(0);
    setDiscountCode('');
  };

  const holdCurrentOrder = (note?: string, customerName?: string) => {
    if (cart.length === 0) return;
    const newHold: HeldOrder = {
      id: 'hold-' + Date.now(),
      customerName: customerName || 'Walk-in Customer',
      items: [...cart],
      heldAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      note
    };
    setHeldOrders(prev => [newHold, ...prev]);
    clearCart();
    logAction('Order Held', `Held cart with ${cart.length} item(s)`);
    showToast('Order Held', 'Current basket moved to Held Orders');
  };

  const restoreHeldOrder = (holdId: string) => {
    const found = heldOrders.find(h => h.id === holdId);
    if (found) {
      setCart(found.items);
      setHeldOrders(prev => prev.filter(h => h.id !== holdId));
      logAction('Order Restored', `Restored held order #${holdId}`);
      showToast('Order Restored', 'Basket loaded back into active POS Till');
    }
  };

  const removeHeldOrder = (holdId: string) => {
    setHeldOrders(prev => prev.filter(h => h.id !== holdId));
  };

  // Products & Stock
  const addProduct = (newProd: Omit<Product, 'id' | 'tenantId'>) => {
    const created: Product = {
      ...newProd,
      id: 'p-' + (products.length + 1) + '-' + Date.now().toString().slice(-4),
      tenantId: currentTenant.id
    };
    setProducts(prev => [created, ...prev]);
    logAction('Add Product', `Added product "${created.name}" (SKU: ${created.sku})`);
    showToast('Product Added', `"${created.name}" saved to inventory`);
  };

  const updateProductStock = (productId: string, branchId: string, deltaQty: number) => {
    setProducts(prev =>
      prev.map(p => {
        if (p.id === productId) {
          const updatedStock = p.stockPerBranch.map(sb => {
            if (sb.branchId === branchId) {
              return { ...sb, quantity: Math.max(0, sb.quantity + deltaQty) };
            }
            return sb;
          });
          return { ...p, stockPerBranch: updatedStock };
        }
        return p;
      })
    );
  };

  // Complete Sale
  const completeSale = (payment: PaymentDetails, customerName?: string, customerPhone?: string): SaleTransaction => {
    const rawSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const discountAmount = (rawSubtotal * appliedDiscountPercent) / 100;
    const taxableAmount = rawSubtotal - discountAmount;
    const vatAmount = taxableAmount * currentTenant.vatRate; // 5% UAE VAT
    const total = taxableAmount + vatAmount;

    const invoiceNo = `INV-${currentBranch.code}-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;

    const transaction: SaleTransaction = {
      id: 'sale-' + Date.now(),
      invoiceNo,
      tenantId: currentTenant.id,
      branchId: currentBranch.id,
      branchName: currentBranch.name,
      cashierName: 'Hamdan Al Mazrouei',
      customerName: customerName || 'Walk-in Customer',
      customerPhone,
      items: [...cart],
      subtotal: rawSubtotal,
      discountAmount,
      vatAmount,
      total,
      payment,
      timestamp: new Date().toISOString().substring(0, 19),
      status: 'Completed'
    };

    // Deduct stock for current branch
    cart.forEach(item => {
      updateProductStock(item.product.id, currentBranch.id, -item.quantity);
    });

    setSalesHistory(prev => [transaction, ...prev]);
    setActiveReceipt(transaction);
    logAction('POS Sale Completed', `Invoice ${invoiceNo} | Total AED ${total.toFixed(2)} | Payment: ${payment.method}`);
    showToast('Payment Successful', `Tax Invoice ${invoiceNo} generated`);

    clearCart();
    return transaction;
  };

  // Purchasing & POs
  const createPurchaseOrder = (poData: Omit<PurchaseOrder, 'id' | 'poNumber' | 'tenantId' | 'status'>) => {
    const poNumber = `PO-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newPO: PurchaseOrder = {
      ...poData,
      id: 'po-' + Date.now(),
      poNumber,
      tenantId: currentTenant.id,
      status: 'PO Issued'
    };
    setPurchaseOrders(prev => [newPO, ...prev]);
    logAction('PO Created', `Issued ${poNumber} for vendor ${newPO.vendorName}`);
    showToast('PO Created', `Issued Purchase Order ${poNumber}`);
  };

  const updatePOStatus = (poId: string, status: POStatus) => {
    setPurchaseOrders(prev =>
      prev.map(po => {
        if (po.id === poId) {
          // If advancing to GRN Received, add stock to items
          if (status === 'GRN Received' && po.status !== 'GRN Received' && po.status !== 'Vendor Invoiced') {
            po.items.forEach(item => {
              updateProductStock(item.productId, po.branchId, item.quantity);
            });
          }
          return { ...po, status };
        }
        return po;
      })
    );
    logAction('PO Status Updated', `PO #${poId} status set to ${status}`);
    showToast('Status Updated', `PO status updated to ${status}`);
  };

  // Promotions
  const addPromotion = (promo: Omit<Promotion, 'id' | 'tenantId'>) => {
    const newPromo: Promotion = {
      ...promo,
      id: 'promo-' + Date.now(),
      tenantId: currentTenant.id
    };
    setPromotions(prev => [newPromo, ...prev]);
    logAction('Promotion Added', `Created promo "${newPromo.title}"`);
    showToast('Promotion Created', `"${newPromo.title}" is now active`);
  };

  const togglePromotionActive = (promoId: string) => {
    setPromotions(prev =>
      prev.map(p => (p.id === promoId ? { ...p, isActive: !p.isActive } : p))
    );
  };

  // Customers
  const addCustomer = (cust: Omit<Customer, 'id' | 'tenantId' | 'totalSpend' | 'loyaltyPoints' | 'lastVisit' | 'tier' | 'purchaseHistory'>) => {
    const newCust: Customer = {
      ...cust,
      id: 'c-' + Date.now(),
      tenantId: currentTenant.id,
      totalSpend: 0,
      loyaltyPoints: 50, // Welcome points
      lastVisit: new Date().toISOString().substring(0, 10),
      tier: 'Silver',
      purchaseHistory: []
    };
    setCustomers(prev => [newCust, ...prev]);
    logAction('Customer Added', `Added customer ${newCust.name} (${newCust.phone})`);
    showToast('Customer Saved', `${newCust.name} added with 50 welcome points!`);
  };

  const redeemCustomerPoints = (customerId: string, pointsToRedeem: number) => {
    setCustomers(prev =>
      prev.map(c => {
        if (c.id === customerId) {
          const updatedPoints = Math.max(0, c.loyaltyPoints - pointsToRedeem);
          return { ...c, loyaltyPoints: updatedPoints };
        }
        return c;
      })
    );
    logAction('Points Redeemed', `Redeemed ${pointsToRedeem} points for customer ID ${customerId}`);
    showToast('Points Redeemed', `Successfully redeemed ${pointsToRedeem} loyalty points!`);
  };

  // Stock Transfer
  const transferStock = (sourceBranchId: string, destBranchId: string, productId: string, quantity: number) => {
    const prod = products.find(p => p.id === productId);
    if (!prod) return;

    const sourceStock = prod.stockPerBranch.find(sb => sb.branchId === sourceBranchId)?.quantity || 0;
    if (sourceStock < quantity) {
      showToast('Transfer Failed', `Insufficient stock in source branch (Available: ${sourceStock})`, 'error');
      return;
    }

    updateProductStock(productId, sourceBranchId, -quantity);
    updateProductStock(productId, destBranchId, quantity);

    const sourceBranch = branches.find(b => b.id === sourceBranchId)?.name || sourceBranchId;
    const destBranch = branches.find(b => b.id === destBranchId)?.name || destBranchId;

    logAction('Stock Transferred', `Transferred ${quantity} units of ${prod.name} from ${sourceBranch} to ${destBranch}`);
    showToast('Stock Transferred', `${quantity} units transferred to ${destBranch}`);
  };

  // Aggregator Delivery
  const updateAggregatorStatus = (orderId: string, status: AggregatorStatus) => {
    setAggregatorOrders(prev =>
      prev.map(ord => (ord.id === orderId ? { ...ord, status } : ord))
    );
    logAction('Aggregator Order Updated', `Order #${orderId} moved to ${status}`);
    showToast('Order Updated', `Aggregator order moved to ${status}`);
  };

  const toggleAggregatorSync = (platform: string) => {
    setAggregatorSync(prev => {
      const nextVal = !prev[platform];
      showToast('Channel Sync Toggled', `${platform} live sync is now ${nextVal ? 'ENABLED' : 'PAUSED'}`, nextVal ? 'success' : 'info');
      return { ...prev, [platform]: nextVal };
    });
  };

  // Hardware
  const toggleHardwareStatus = (id: string) => {
    setHardwareDevices(prev =>
      prev.map(hw =>
        hw.id === id
          ? { ...hw, status: hw.status === 'Connected' ? 'Disconnected' : 'Connected' }
          : hw
      )
    );
  };

  // Permissions
  const updatePermission = (index: number, key: 'canView' | 'canEdit' | 'canDelete', value: boolean) => {
    setPermissionMatrix(prev =>
      prev.map((pm, i) => (i === index ? { ...pm, [key]: value } : pm))
    );
  };

  return (
    <AppContext.Provider
      value={{
        activeView,
        setActiveView,
        tenants,
        currentTenant,
        setCurrentTenant,
        branches,
        currentBranch,
        setCurrentBranch,
        products,
        addProduct,
        updateProductStock,
        cart,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        appliedDiscountPercent,
        setAppliedDiscountPercent,
        discountCode,
        setDiscountCode,
        heldOrders,
        holdCurrentOrder,
        restoreHeldOrder,
        removeHeldOrder,
        salesHistory,
        completeSale,
        activeReceipt,
        setActiveReceipt,
        vendors,
        purchaseOrders,
        createPurchaseOrder,
        updatePOStatus,
        promotions,
        addPromotion,
        togglePromotionActive,
        customers,
        addCustomer,
        redeemCustomerPoints,
        transferStock,
        aggregatorOrders,
        updateAggregatorStatus,
        aggregatorSync,
        toggleAggregatorSync,
        hardwareDevices,
        toggleHardwareStatus,
        users,
        permissionMatrix,
        updatePermission,
        auditLogs,
        logAction,
        toast,
        showToast,
        isLoggedIn,
        currentUser,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
