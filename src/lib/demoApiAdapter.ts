import type { InternalAxiosRequestConfig, AxiosResponse } from 'axios';
import { DEMO_ACCESS_TOKEN, DEMO_REFRESH_TOKEN, DEMO_SHOP, DEMO_USER } from '../config/demo';

const DEMO_DB_KEY = 'uss_demo_db_v1';

interface DemoDb {
  shop: typeof DEMO_SHOP & { lastBarcode: string };
  users: Array<typeof DEMO_USER & { createdAt: string; updatedAt: string }>;
  categories: Array<{ id: string; name: string; description?: string; _count: { products: number }; createdAt: string }>;
  brands: Array<{ id: string; name: string; description?: string; _count: { products: number }; createdAt: string }>;
  products: Array<any>;
  variants: Array<any>;
  customers: Array<any>;
  suppliers: Array<any>;
  invoices: Array<any>;
  stockMovements: Array<any>;
  cashDrawerSessions: Array<any>;
}

function createInitialDb(): DemoDb {
  const now = new Date();
  const iso = (daysAgo: number) => new Date(now.getTime() - daysAgo * 86400000).toISOString();

  const categories = [
    { id: 'cat-1', name: 'Smartphones', description: 'Mobile phones & flagship devices', _count: { products: 2 }, createdAt: iso(30) },
    { id: 'cat-2', name: 'Accessories', description: 'Chargers, cables, cases & audio', _count: { products: 2 }, createdAt: iso(30) },
    { id: 'cat-3', name: 'Laptops', description: 'Notebooks & ultrabooks', _count: { products: 1 }, createdAt: iso(30) },
  ];

  const brands = [
    { id: 'brand-1', name: 'Apple', description: 'Apple Inc.', _count: { products: 2 }, createdAt: iso(30) },
    { id: 'brand-2', name: 'Samsung', description: 'Samsung Electronics', _count: { products: 2 }, createdAt: iso(30) },
    { id: 'brand-3', name: 'Anker', description: 'Anker charging & audio', _count: { products: 1 }, createdAt: iso(30) },
  ];

  const products = [
    {
      id: 'prod-1',
      name: 'iPhone 15 Pro 256GB',
      description: 'Apple iPhone 15 Pro Titanium',
      sku: 'IP15P-256',
      barcode: '8900000000101',
      costPrice: 285000,
      sellingPrice: 325000,
      wholesalePrice: 310000,
      stockQuantity: 8,
      minStockLevel: 3,
      categoryId: 'cat-1',
      brandId: 'brand-1',
      category: { id: 'cat-1', name: 'Smartphones' },
      brand: { id: 'brand-1', name: 'Apple' },
      _count: { variants: 1 },
      isCustom: false,
      isActive: true,
      createdAt: iso(20),
    },
    {
      id: 'prod-2',
      name: 'Samsung Galaxy S24 Ultra',
      description: '256GB / 12GB RAM',
      sku: 'SGS24U',
      barcode: '8900000000102',
      costPrice: 265000,
      sellingPrice: 299000,
      wholesalePrice: 285000,
      stockQuantity: 6,
      minStockLevel: 3,
      categoryId: 'cat-1',
      brandId: 'brand-2',
      category: { id: 'cat-1', name: 'Smartphones' },
      brand: { id: 'brand-2', name: 'Samsung' },
      _count: { variants: 0 },
      isCustom: false,
      isActive: true,
      createdAt: iso(18),
    },
    {
      id: 'prod-3',
      name: 'Anker 65W GaN Fast Charger',
      description: 'USB-C PD 3-Port Charger',
      sku: 'ANK-65W',
      barcode: '8900000000103',
      costPrice: 7500,
      sellingPrice: 11500,
      wholesalePrice: 9800,
      stockQuantity: 24,
      minStockLevel: 5,
      categoryId: 'cat-2',
      brandId: 'brand-3',
      category: { id: 'cat-2', name: 'Accessories' },
      brand: { id: 'brand-3', name: 'Anker' },
      _count: { variants: 0 },
      isCustom: false,
      isActive: true,
      createdAt: iso(15),
    },
    {
      id: 'prod-4',
      name: 'Samsung 25W USB-C Adapter',
      description: 'Original Super Fast Charging Adapter',
      sku: 'SAM-25W',
      barcode: '8900000000104',
      costPrice: 3200,
      sellingPrice: 4900,
      wholesalePrice: 4100,
      stockQuantity: 3,
      minStockLevel: 5,
      categoryId: 'cat-2',
      brandId: 'brand-2',
      category: { id: 'cat-2', name: 'Accessories' },
      brand: { id: 'brand-2', name: 'Samsung' },
      _count: { variants: 0 },
      isCustom: false,
      isActive: true,
      createdAt: iso(12),
    },
    {
      id: 'prod-5',
      name: 'MacBook Air M3 13" 16GB',
      description: '512GB SSD Midnight',
      sku: 'MBA-M3',
      barcode: '8900000000105',
      costPrice: 365000,
      sellingPrice: 415000,
      wholesalePrice: 395000,
      stockQuantity: 4,
      minStockLevel: 2,
      categoryId: 'cat-3',
      brandId: 'brand-1',
      category: { id: 'cat-3', name: 'Laptops' },
      brand: { id: 'brand-1', name: 'Apple' },
      _count: { variants: 0 },
      isCustom: false,
      isActive: true,
      createdAt: iso(10),
    },
  ];

  const variants = [
    {
      id: 'var-1',
      productId: 'prod-1',
      name: 'Natural Titanium 256GB',
      attributes: JSON.stringify({ color: 'Natural Titanium', storage: '256GB' }),
      sku: 'IP15P-256-NT',
      barcode: '8900000000201',
      costPrice: 285000,
      sellingPrice: 325000,
      wholesalePrice: 310000,
      stockQuantity: 4,
      isActive: true,
      product: { id: 'prod-1', name: 'iPhone 15 Pro 256GB', category: { id: 'cat-1', name: 'Smartphones' }, brand: { id: 'brand-1', name: 'Apple' } },
      createdAt: iso(20),
    },
  ];

  const customers = [
    { id: 'cust-1', name: 'Nimal Perera', phone: '0771234567', email: 'nimal@example.com', nic: '901234567V', address: 'Colombo 05', creditLimit: 50000, creditBalance: 0, isActive: true, createdAt: iso(25) },
    { id: 'cust-2', name: 'Lanka Telecom Partners', phone: '0719876543', email: 'orders@ltp.lk', nic: '882345678V', address: 'Kandy Road, Kadawatha', creditLimit: 250000, creditBalance: 15000, isActive: true, createdAt: iso(20) },
  ];

  const suppliers = [
    { id: 'sup-1', name: 'Colombo Mobile Distributors', contactName: 'Ruwan Silva', phone: '0112678901', email: 'supply@cmd.lk', address: 'Pettah, Colombo 11', paymentTerms: 'Net 30', isActive: true, createdAt: iso(28) },
    { id: 'sup-2', name: 'TechZone Imports', contactName: 'Amal Fernando', phone: '0774567890', email: 'sales@techzone.lk', address: 'Bambalapitiya, Colombo 04', paymentTerms: 'COD', isActive: true, createdAt: iso(24) },
  ];

  const todayDate = now.toISOString().split('T')[0].replace(/-/g, '');
  const invoices = [
    {
      id: 'inv-1',
      invoiceNumber: `INV-${todayDate}-0001`,
      type: 'QUICK',
      customerName: 'Nimal Perera',
      customerPhone: '0771234567',
      subtotal: 23000,
      discount: 0,
      discountType: 'AMOUNT',
      tax: 0,
      total: 23000,
      paidAmount: 23000,
      paymentMethod: 'CASH',
      paymentStatus: 'PAID',
      status: 'COMPLETED',
      createdAt: iso(0),
      user: { id: DEMO_USER.id, name: DEMO_USER.name },
      items: [
        { id: 'ii-1', productId: 'prod-3', productName: 'Anker 65W GaN Fast Charger', barcode: '8900000000103', quantity: 2, unitPrice: 11500, costPrice: 7500, discount: 0, total: 23000 },
      ],
    },
    {
      id: 'inv-2',
      invoiceNumber: `WS-${todayDate}-0001`,
      type: 'WHOLESALE',
      customerName: 'Lanka Telecom Partners',
      customerPhone: '0719876543',
      subtotal: 285000,
      discount: 0,
      discountType: 'AMOUNT',
      tax: 0,
      total: 285000,
      paidAmount: 285000,
      paymentMethod: 'BANK_TRANSFER',
      paymentStatus: 'PAID',
      status: 'COMPLETED',
      createdAt: iso(1),
      user: { id: DEMO_USER.id, name: DEMO_USER.name },
      items: [
        { id: 'ii-2', productId: 'prod-2', productName: 'Samsung Galaxy S24 Ultra', barcode: '8900000000102', quantity: 1, unitPrice: 285000, costPrice: 265000, discount: 0, total: 285000 },
      ],
    },
  ];

  const stockMovements = [
    {
      id: 'sm-1',
      productId: 'prod-3',
      type: 'OUT',
      quantity: 2,
      reason: `Sale - INV-${todayDate}-0001`,
      reference: `INV-${todayDate}-0001`,
      createdAt: iso(0),
      product: { id: 'prod-3', name: 'Anker 65W GaN Fast Charger', barcode: '8900000000103', sku: 'ANK-65W' },
    },
  ];

  return {
    shop: { ...DEMO_SHOP },
    users: [
      { ...DEMO_USER, createdAt: iso(30), updatedAt: iso(30) },
      { id: 'demo-cashier-1', name: 'Kasun Perera', email: 'cashier@novatechpos.lk', role: 'CASHIER', isActive: true, createdAt: iso(25), updatedAt: iso(25) },
    ],
    categories,
    brands,
    products,
    variants,
    customers,
    suppliers,
    invoices,
    stockMovements,
    cashDrawerSessions: [
      {
        id: 'drawer-1',
        userId: DEMO_USER.id,
        openedAt: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 8, 30).toISOString(),
        closedAt: null,
        startingCash: 10000,
        expectedCash: 33000,
        actualCash: 0,
        difference: 0,
        notes: 'Morning shift',
        status: 'OPEN',
        user: { id: DEMO_USER.id, name: DEMO_USER.name },
      },
    ],
  };
}

function loadDb(): DemoDb {
  try {
    const raw = localStorage.getItem(DEMO_DB_KEY);
    if (raw) return JSON.parse(raw) as DemoDb;
  } catch {
    // ignore
  }
  const initial = createInitialDb();
  saveDb(initial);
  return initial;
}

function saveDb(db: DemoDb): void {
  try {
    localStorage.setItem(DEMO_DB_KEY, JSON.stringify(db));
  } catch {
    // ignore
  }
}

function respond(config: InternalAxiosRequestConfig, data: unknown, status = 200): AxiosResponse {
  return {
    data,
    status,
    statusText: status === 201 ? 'Created' : 'OK',
    headers: {},
    config,
  };
}

export async function demoAdapter(config: InternalAxiosRequestConfig): Promise<AxiosResponse> {
  const db = loadDb();
  const method = (config.method || 'get').toUpperCase();
  const rawUrl = config.url || '/';
  const [pathPart, queryPart] = rawUrl.split('?');
  const path = pathPart.replace(/^\/+/, '/');
  const query = new URLSearchParams(queryPart || '');
  const body = typeof config.data === 'string' ? JSON.parse(config.data || '{}') : (config.data || {});

  // Auth
  if (path === '/auth/me' && method === 'GET') {
    return respond(config, { success: true, data: { user: DEMO_USER, shop: db.shop } });
  }
  if (path === '/auth/login' && method === 'POST') {
    return respond(config, {
      success: true,
      data: { user: DEMO_USER, shop: db.shop, accessToken: DEMO_ACCESS_TOKEN, refreshToken: DEMO_REFRESH_TOKEN },
    });
  }
  if (path === '/auth/refresh' && method === 'POST') {
    return respond(config, {
      success: true,
      data: { user: DEMO_USER, shop: db.shop, accessToken: DEMO_ACCESS_TOKEN, refreshToken: DEMO_REFRESH_TOKEN },
    });
  }
  if (path === '/auth/logout' && method === 'POST') {
    return respond(config, { success: true, message: 'Logged out' });
  }

  // Shop
  if (path === '/shop' && method === 'GET') {
    return respond(config, { success: true, data: db.shop });
  }
  if (path === '/shop' && method === 'PUT') {
    db.shop = { ...db.shop, ...body };
    saveDb(db);
    return respond(config, { success: true, data: db.shop });
  }
  if (path === '/shop/generate-barcode' && method === 'POST') {
    const nextNum = BigInt(db.shop.lastBarcode || '8900000000105') + 1n;
    db.shop.lastBarcode = nextNum.toString();
    saveDb(db);
    return respond(config, { success: true, data: { barcode: db.shop.lastBarcode } });
  }

  // Products
  if (path === '/products' && method === 'GET') {
    return respond(config, { success: true, data: db.products });
  }
  if (path.startsWith('/products/barcode-availability/') && method === 'GET') {
    const barcode = decodeURIComponent(path.replace('/products/barcode-availability/', ''));
    const found = db.products.find(p => p.barcode === barcode);
    return respond(config, {
      success: true,
      data: found ? { available: false, source: 'product', productId: found.id, productName: found.name } : { available: true },
    });
  }
  if (path.startsWith('/products/barcode/') && method === 'GET') {
    const code = decodeURIComponent(path.replace('/products/barcode/', ''));
    const prod = db.products.find(p => p.barcode === code || p.sku === code);
    if (prod) return respond(config, { success: true, data: prod });
    const variant = db.variants.find(v => v.barcode === code || v.sku === code);
    if (variant) {
      return respond(config, {
        success: true,
        data: {
          ...variant,
          id: variant.productId,
          name: `${variant.product?.name || 'Product'} — ${variant.name}`,
          isVariant: true,
          variantId: variant.id,
          variantName: variant.name,
        },
      });
    }
    return respond(config, { success: false, message: 'Product not found' }, 404);
  }
  if (path === '/products' && method === 'POST') {
    const cat = db.categories.find(c => c.id === body.categoryId) || null;
    const brand = db.brands.find(b => b.id === body.brandId) || null;
    const prod = {
      id: `prod-${Date.now()}`,
      stockQuantity: 0,
      minStockLevel: 5,
      costPrice: 0,
      wholesalePrice: 0,
      isActive: true,
      isCustom: false,
      _count: { variants: 0 },
      ...body,
      category: cat ? { id: cat.id, name: cat.name } : null,
      brand: brand ? { id: brand.id, name: brand.name } : null,
      createdAt: new Date().toISOString(),
    };
    db.products.unshift(prod);
    saveDb(db);
    return respond(config, { success: true, data: prod }, 201);
  }
  if (path.startsWith('/products/') && method === 'PUT') {
    const id = path.replace('/products/', '');
    const idx = db.products.findIndex(p => p.id === id);
    if (idx !== -1) {
      const cat = db.categories.find(c => c.id === (body.categoryId ?? db.products[idx].categoryId)) || null;
      const brand = db.brands.find(b => b.id === (body.brandId ?? db.products[idx].brandId)) || null;
      db.products[idx] = {
        ...db.products[idx],
        ...body,
        category: cat ? { id: cat.id, name: cat.name } : null,
        brand: brand ? { id: brand.id, name: brand.name } : null,
      };
      saveDb(db);
      return respond(config, { success: true, data: db.products[idx] });
    }
  }
  if (path.startsWith('/products/') && method === 'DELETE') {
    const id = path.replace('/products/', '');
    db.products = db.products.map(p => (p.id === id ? { ...p, isActive: false } : p));
    saveDb(db);
    return respond(config, { success: true, message: 'Product deactivated' });
  }

  // Variants
  if (path === '/variants' && method === 'GET') {
    return respond(config, { success: true, data: db.variants });
  }
  if (path.startsWith('/variants/product/') && method === 'GET') {
    const productId = path.replace('/variants/product/', '');
    return respond(config, { success: true, data: db.variants.filter(v => v.productId === productId) });
  }
  if (path === '/variants' && method === 'POST') {
    const variant = { id: `var-${Date.now()}`, isActive: true, ...body, createdAt: new Date().toISOString() };
    db.variants.unshift(variant);
    saveDb(db);
    return respond(config, { success: true, data: variant }, 201);
  }
  if (path.startsWith('/variants/') && method === 'PUT') {
    const id = path.replace('/variants/', '');
    const idx = db.variants.findIndex(v => v.id === id);
    if (idx !== -1) {
      db.variants[idx] = { ...db.variants[idx], ...body };
      saveDb(db);
      return respond(config, { success: true, data: db.variants[idx] });
    }
  }
  if (path.startsWith('/variants/') && method === 'DELETE') {
    const id = path.replace('/variants/', '');
    db.variants = db.variants.filter(v => v.id !== id);
    saveDb(db);
    return respond(config, { success: true, message: 'Variant deleted' });
  }

  // Categories
  if (path === '/categories' && method === 'GET') {
    return respond(config, { success: true, data: db.categories });
  }
  if (path === '/categories' && method === 'POST') {
    const cat = { id: `cat-${Date.now()}`, ...body, _count: { products: 0 }, createdAt: new Date().toISOString() };
    db.categories.push(cat);
    saveDb(db);
    return respond(config, { success: true, data: cat }, 201);
  }
  if (path.startsWith('/categories/') && method === 'PUT') {
    const id = path.replace('/categories/', '');
    const idx = db.categories.findIndex(c => c.id === id);
    if (idx !== -1) {
      db.categories[idx] = { ...db.categories[idx], ...body };
      saveDb(db);
      return respond(config, { success: true, data: db.categories[idx] });
    }
  }
  if (path.startsWith('/categories/') && method === 'DELETE') {
    const id = path.replace('/categories/', '');
    db.categories = db.categories.filter(c => c.id !== id);
    saveDb(db);
    return respond(config, { success: true, message: 'Category deleted' });
  }

  // Brands
  if (path === '/brands' && method === 'GET') {
    return respond(config, { success: true, data: db.brands });
  }
  if (path === '/brands' && method === 'POST') {
    const brand = { id: `brand-${Date.now()}`, ...body, _count: { products: 0 }, createdAt: new Date().toISOString() };
    db.brands.push(brand);
    saveDb(db);
    return respond(config, { success: true, data: brand }, 201);
  }
  if (path.startsWith('/brands/') && method === 'PUT') {
    const id = path.replace('/brands/', '');
    const idx = db.brands.findIndex(b => b.id === id);
    if (idx !== -1) {
      db.brands[idx] = { ...db.brands[idx], ...body };
      saveDb(db);
      return respond(config, { success: true, data: db.brands[idx] });
    }
  }
  if (path.startsWith('/brands/') && method === 'DELETE') {
    const id = path.replace('/brands/', '');
    db.brands = db.brands.filter(b => b.id !== id);
    saveDb(db);
    return respond(config, { success: true, message: 'Brand deleted' });
  }

  // Customers
  if (path === '/customers' && method === 'GET') {
    return respond(config, { success: true, data: db.customers });
  }
  if (path === '/customers' && method === 'POST') {
    const cust = { id: `cust-${Date.now()}`, creditLimit: 0, creditBalance: 0, isActive: true, ...body, createdAt: new Date().toISOString() };
    db.customers.unshift(cust);
    saveDb(db);
    return respond(config, { success: true, data: cust }, 201);
  }
  if (path.startsWith('/customers/') && method === 'PUT') {
    const id = path.replace('/customers/', '');
    const idx = db.customers.findIndex(c => c.id === id);
    if (idx !== -1) {
      db.customers[idx] = { ...db.customers[idx], ...body };
      saveDb(db);
      return respond(config, { success: true, data: db.customers[idx] });
    }
  }
  if (path.startsWith('/customers/') && method === 'DELETE') {
    const id = path.replace('/customers/', '');
    db.customers = db.customers.map(c => (c.id === id ? { ...c, isActive: false } : c));
    saveDb(db);
    return respond(config, { success: true, message: 'Customer deactivated' });
  }

  // Suppliers
  if (path === '/suppliers' && method === 'GET') {
    return respond(config, { success: true, data: db.suppliers });
  }
  if (path === '/suppliers' && method === 'POST') {
    const sup = { id: `sup-${Date.now()}`, isActive: true, ...body, createdAt: new Date().toISOString() };
    db.suppliers.unshift(sup);
    saveDb(db);
    return respond(config, { success: true, data: sup }, 201);
  }
  if (path.startsWith('/suppliers/') && method === 'PUT') {
    const id = path.replace('/suppliers/', '');
    const idx = db.suppliers.findIndex(s => s.id === id);
    if (idx !== -1) {
      db.suppliers[idx] = { ...db.suppliers[idx], ...body };
      saveDb(db);
      return respond(config, { success: true, data: db.suppliers[idx] });
    }
  }
  if (path.startsWith('/suppliers/') && method === 'DELETE') {
    const id = path.replace('/suppliers/', '');
    db.suppliers = db.suppliers.map(s => (s.id === id ? { ...s, isActive: false } : s));
    saveDb(db);
    return respond(config, { success: true, message: 'Supplier deactivated' });
  }

  // Invoices
  if (path === '/invoices' && method === 'GET') {
    const from = query.get('from');
    const to = query.get('to');
    const filtered = db.invoices.filter(inv => {
      if (from && new Date(inv.createdAt) < new Date(from)) return false;
      if (to && new Date(inv.createdAt) > new Date(to)) return false;
      return true;
    });
    return respond(config, { success: true, data: filtered });
  }
  if (path === '/invoices' && method === 'POST') {
    const prefix = body.type === 'WHOLESALE' ? 'WS' : 'INV';
    const dateStr = new Date().toISOString().split('T')[0].replace(/-/g, '');
    const invoiceNumber = `${prefix}-${dateStr}-${String(db.invoices.length + 1).padStart(4, '0')}`;
    const items = (body.items || []).map((item: any, idx: number) => ({
      id: `ii-${Date.now()}-${idx}`,
      ...item,
      total: (Number(item.unitPrice) * Number(item.quantity)) - Number(item.discount || 0),
    }));
    const subtotal = items.reduce((s: number, i: any) => s + i.total, 0);
    const discountAmt = body.discountType === 'PERCENTAGE' ? (subtotal * Number(body.discount || 0)) / 100 : Number(body.discount || 0);
    const total = subtotal - discountAmt + Number(body.tax || 0);
    const paid = body.paidAmount ?? total;
    const invoice = {
      id: `inv-${Date.now()}`,
      invoiceNumber,
      type: body.type || 'QUICK',
      customerName: body.customerName || null,
      customerPhone: body.customerPhone || null,
      subtotal,
      discount: discountAmt,
      discountType: body.discountType || 'AMOUNT',
      tax: Number(body.tax || 0),
      total,
      paidAmount: paid,
      paymentMethod: body.paymentMethod || 'CASH',
      paymentStatus: paid >= total ? 'PAID' : paid > 0 ? 'PARTIAL' : 'UNPAID',
      status: 'COMPLETED',
      createdAt: new Date().toISOString(),
      user: { id: DEMO_USER.id, name: DEMO_USER.name },
      items,
    };
    db.invoices.unshift(invoice);
    saveDb(db);
    return respond(config, { success: true, data: invoice }, 201);
  }
  if (path.endsWith('/void') && path.startsWith('/invoices/') && method === 'PATCH') {
    const id = path.replace('/invoices/', '').replace('/void', '');
    const idx = db.invoices.findIndex(i => i.id === id);
    if (idx !== -1) {
      db.invoices[idx] = { ...db.invoices[idx], status: 'VOID', paymentStatus: 'VOID' };
      saveDb(db);
      return respond(config, { success: true, data: db.invoices[idx] });
    }
  }

  // Stock
  if (path === '/stock' && method === 'GET') {
    return respond(config, { success: true, data: db.stockMovements });
  }
  if (path === '/stock/low-stock' && method === 'GET') {
    const low = db.products.filter(p => p.isActive && p.stockQuantity <= p.minStockLevel);
    return respond(config, { success: true, data: low });
  }
  if (path === '/stock/adjust' && method === 'POST') {
    const prod = db.products.find(p => p.id === body.productId);
    if (prod) {
      const qty = Number(body.quantity || 0);
      const delta = body.type === 'OUT' ? -Math.abs(qty) : body.type === 'IN' ? Math.abs(qty) : qty;
      prod.stockQuantity += delta;
      const movement = {
        id: `sm-${Date.now()}`,
        productId: prod.id,
        type: body.type,
        quantity: Math.abs(qty),
        reason: body.reason || 'Demo adjustment',
        createdAt: new Date().toISOString(),
        product: { id: prod.id, name: prod.name, barcode: prod.barcode, sku: prod.sku },
      };
      db.stockMovements.unshift(movement);
      saveDb(db);
      return respond(config, { success: true, data: movement }, 201);
    }
  }

  // Cash Drawer
  if (path === '/cash-drawer/current' && method === 'GET') {
    const current = db.cashDrawerSessions.find(s => s.status === 'OPEN') || null;
    return respond(config, { success: true, data: current });
  }
  if (path === '/cash-drawer/open' && method === 'POST') {
    const session = {
      id: `drawer-${Date.now()}`,
      userId: DEMO_USER.id,
      openedAt: new Date().toISOString(),
      closedAt: null,
      startingCash: Number(body.startingCash || 0),
      expectedCash: Number(body.startingCash || 0),
      actualCash: 0,
      difference: 0,
      notes: body.notes || '',
      status: 'OPEN',
      user: { id: DEMO_USER.id, name: DEMO_USER.name },
    };
    db.cashDrawerSessions.unshift(session);
    saveDb(db);
    return respond(config, { success: true, data: session }, 201);
  }
  if (path.endsWith('/close') && path.startsWith('/cash-drawer/') && method === 'POST') {
    const id = path.replace('/cash-drawer/', '').replace('/close', '');
    const idx = db.cashDrawerSessions.findIndex(s => s.id === id);
    if (idx !== -1) {
      const s = db.cashDrawerSessions[idx];
      const actual = Number(body.actualCash || 0);
      db.cashDrawerSessions[idx] = {
        ...s,
        closedAt: new Date().toISOString(),
        status: 'CLOSED',
        actualCash: actual,
        difference: actual - Number(s.expectedCash || 0),
      };
      saveDb(db);
      return respond(config, { success: true, data: db.cashDrawerSessions[idx] });
    }
  }
  if (path === '/cash-drawer' && method === 'GET') {
    return respond(config, { success: true, data: db.cashDrawerSessions });
  }

  // Users
  if (path === '/users' && method === 'GET') {
    return respond(config, { success: true, data: db.users });
  }
  if (path === '/users' && method === 'POST') {
    const user = { id: `user-${Date.now()}`, ...body, isActive: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    db.users.push(user);
    saveDb(db);
    return respond(config, { success: true, data: user }, 201);
  }
  if (path.startsWith('/users/') && method === 'PUT') {
    const id = path.replace('/users/', '').replace('/password', '');
    const idx = db.users.findIndex(u => u.id === id);
    if (idx !== -1) {
      db.users[idx] = { ...db.users[idx], ...body, updatedAt: new Date().toISOString() };
      saveDb(db);
      return respond(config, { success: true, data: db.users[idx] });
    }
  }

  return respond(config, { success: true, data: [] });
}
