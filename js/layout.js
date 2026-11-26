/**
 * Behaviour shared by every page. Right now that is the cart count in the
 * header, which has to be right no matter which page changed the cart.
 */

import { getCartCount } from "./cart.js";

function updateCartCount() {
  const badge = document.querySelector("[data-cart-count]");

  if (!badge) {
    return;
  }

  const count = getCartCount();
  badge.textContent = String(count);
  // An empty cart shows no badge rather than a zero.
  badge.hidden = count === 0;
}

updateCartCount();

// cart.js fires this after every write.
window.addEventListener("cart:changed", updateCartCount);
