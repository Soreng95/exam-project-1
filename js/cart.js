/**
 * The cart, stored in the browser.
 *
 * The Noroff API has no cart or order endpoint, so there is nowhere on the
 * server to keep this. localStorage is used so the cart survives a reload.
 */

const CART_KEY = "aurora:cart";

/** @returns {Array<{id: string, title: string, price: number, image: string, quantity: number}>} */
export function getCart() {
  try {
    const stored = JSON.parse(localStorage.getItem(CART_KEY));
    return Array.isArray(stored) ? stored : [];
  } catch {
    // A corrupted value should empty the cart, not break the page.
    return [];
  }
}

function saveCart(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  // Lets the header update its count without the pages knowing about it.
  window.dispatchEvent(new CustomEvent("cart:changed"));
}

export function addToCart(product) {
  const items = getCart();
  const existing = items.find((item) => item.id === product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    items.push({
      id: product.id,
      title: product.title,
      // The API always sends discountedPrice, equal to price when nothing is
      // on sale, so this is what the customer actually pays either way.
      price: product.discountedPrice,
      image: product.image?.url ?? "",
      quantity: 1,
    });
  }

  saveCart(items);
}

export function setQuantity(id, quantity) {
  if (quantity < 1) {
    removeFromCart(id);
    return;
  }

  const items = getCart();
  const item = items.find((entry) => entry.id === id);

  if (item) {
    item.quantity = quantity;
    saveCart(items);
  }
}

export function removeFromCart(id) {
  saveCart(getCart().filter((item) => item.id !== id));
}

export function clearCart() {
  saveCart([]);
}

export function getCartCount() {
  return getCart().reduce((total, item) => total + item.quantity, 0);
}

export function getCartTotal() {
  return getCart().reduce((total, item) => total + item.price * item.quantity, 0);
}
