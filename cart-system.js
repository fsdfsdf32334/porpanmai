const CART_KEY = "ppannmai_cart";

function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
}

function saveCart(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
}

function addToCart(product) {
  const cart = getCart();
  const existing = cart.find((item) => item.id === product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart(cart);
  return cart;
}

function updateQuantity(id, quantity) {
  const nextQuantity = Number(quantity);
  const cart = getCart()
    .map((item) => item.id === id ? { ...item, quantity: nextQuantity } : item)
    .filter((item) => item.quantity > 0);
  saveCart(cart);
  return cart;
}

function removeFromCart(id) {
  const cart = getCart().filter((item) => item.id !== id);
  saveCart(cart);
  return cart;
}

function clearCart() {
  saveCart([]);
}

function getCartTotal() {
  return getCart().reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);
}

window.CartSystem = {
  addToCart,
  getCart,
  saveCart,
  updateQuantity,
  removeFromCart,
  clearCart,
  getCartTotal,
};
