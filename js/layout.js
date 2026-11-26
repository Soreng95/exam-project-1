/**
 * Behaviour shared by every page. Right now that is the cart count in the
 * header, which has to be right no matter which page changed the cart.
 */

import { getCartCount } from "./cart.js";
import { isLoggedIn, getUser, clearSession } from "./auth.js";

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

/**
 * Turns the "Log in" link into "Log out" once there is a session, so every
 * page shows the same thing without each one checking for itself.
 */
function updateAccountLink() {
  const link = document.querySelector("[data-account-link]");

  if (!link || !isLoggedIn()) {
    return;
  }

  const user = getUser();
  link.textContent = user?.name ? `Log out (${user.name})` : "Log out";
  link.href = "#";

  link.addEventListener("click", (event) => {
    event.preventDefault();
    clearSession();
    // Reloading is the simplest way to put the page back into its logged out
    // state without tracking everything that was drawn for a signed in user.
    window.location.reload();
  });
}

updateCartCount();
updateAccountLink();

// cart.js fires this after every write.
window.addEventListener("cart:changed", updateCartCount);
