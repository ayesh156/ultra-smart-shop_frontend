export const IS_DEMO_MODE = import.meta.env.VITE_DEMO_MODE === 'true';

export const BRAND = IS_DEMO_MODE
  ? 'Nova Tech & Mobile POS — Live Demo'
  : 'Ultra Smart Shop';

function encodeBase64Url(value: object): string {
  const json = JSON.stringify(value);
  return btoa(json).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function createSyntheticJwt(payload: object): string {
  const header = encodeBase64Url({ alg: 'HS256', typ: 'JWT' });
  const body = encodeBase64Url({
    ...payload,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 365,
  });
  return `${header}.${body}.demo-signature`;
}

export const DEMO_USER = {
  id: 'demo-admin-1',
  name: 'Demo Admin',
  email: 'admin@novatechpos.lk',
  role: 'ADMIN',
  isActive: true,
};

export const DEMO_SHOP = {
  id: 'demo-shop-1',
  name: BRAND,
  address: 'No. 42, Main Street, Colombo 07, Sri Lanka',
  phone: '0112 345 678',
  email: 'demo@novatechpos.lk',
  barcodePrefix: '890',
  barcodeLength: 13,
  barcodeNumbersOnly: true,
  lastBarcode: '8900000000105',
  cashierCanCreateProducts: true,
  cashierCanEditProducts: false,
  cashierCanCreateCustomers: true,
  cashierCanEditCustomers: false,
  cashierCanCreateSuppliers: true,
  cashierCanEditSuppliers: false,
  cashierCanViewReports: false,
  cashierCanAdjustStock: false,
  cashierCanCreateWholesale: true,
};

export const DEMO_ACCESS_TOKEN = createSyntheticJwt({
  id: DEMO_USER.id,
  email: DEMO_USER.email,
  role: DEMO_USER.role,
  shopId: DEMO_SHOP.id,
});

export const DEMO_REFRESH_TOKEN = createSyntheticJwt({
  id: DEMO_USER.id,
  type: 'refresh',
});
