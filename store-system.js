const PRODUCT_KEY = "ppannmai_products";
const ORDER_KEY = "ppannmai_orders";
const ADMIN_KEY = "ppannmai_admin_session";

function readJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key) || "null") || fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getProducts() {
  const saved = readJson(PRODUCT_KEY, null);
  if (Array.isArray(saved) && saved.length) return saved;
  writeJson(PRODUCT_KEY, window.DEFAULT_PRODUCTS || []);
  return window.DEFAULT_PRODUCTS || [];
}

function saveProducts(products) {
  writeJson(PRODUCT_KEY, products);
  return products;
}

function getProduct(id) {
  return getProducts().find((product) => product.id === id);
}

function upsertProduct(product) {
  const products = getProducts();
  const nextProduct = {
    ...product,
    id: product.id || `product-${Date.now()}`,
    price: Number(product.price || 0),
    stock: Number(product.stock || 0),
    featured: Boolean(product.featured)
  };
  const index = products.findIndex((item) => item.id === nextProduct.id);

  if (index >= 0) {
    products[index] = nextProduct;
  } else {
    products.push(nextProduct);
  }

  saveProducts(products);
  return nextProduct;
}

function deleteProduct(id) {
  saveProducts(getProducts().filter((product) => product.id !== id));
}

function getOrders() {
  return readJson(ORDER_KEY, []);
}

function saveOrders(orders) {
  writeJson(ORDER_KEY, orders);
  return orders;
}

function createOrder(order) {
  const orders = getOrders();
  const nextOrder = {
    ...order,
    id: `ORD-${Date.now()}`,
    status: "รอชำระเงิน",
    createdAt: new Date().toISOString()
  };
  orders.unshift(nextOrder);
  saveOrders(orders);
  return nextOrder;
}

function updateOrderStatus(id, status) {
  const orders = getOrders().map((order) => order.id === id ? { ...order, status } : order);
  saveOrders(orders);
}

function findOrder(id, phone) {
  const normalizedId = String(id || "").trim().toUpperCase();
  const normalizedPhone = String(phone || "").replace(/\D/g, "");

  return getOrders().find((order) => {
    const orderPhone = String(order.customer?.phone || "").replace(/\D/g, "");
    return order.id.toUpperCase() === normalizedId && orderPhone.endsWith(normalizedPhone.slice(-4));
  });
}

function isAdminLoggedIn() {
  return sessionStorage.getItem(ADMIN_KEY) === "true";
}

function setAdminLoggedIn(value) {
  if (value) {
    sessionStorage.setItem(ADMIN_KEY, "true");
  } else {
    sessionStorage.removeItem(ADMIN_KEY);
  }
}

function requireAdmin() {
  if (!isAdminLoggedIn()) {
    window.location.href = "admin-login.html";
  }
}

window.StoreSystem = {
  getProducts,
  getProduct,
  saveProducts,
  upsertProduct,
  deleteProduct,
  getOrders,
  createOrder,
  updateOrderStatus,
  findOrder,
  isAdminLoggedIn,
  setAdminLoggedIn,
  requireAdmin
};
