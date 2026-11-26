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

/**
 * Opens the navigation on small screens.
 *
 * The button used to announce a menu it could not open. aria-expanded tells a
 * screen reader which state it is in, and aria-controls in the markup says
 * which element it belongs to.
 */
function setUpMenuToggle() {
  const button = document.querySelector("[data-menu-toggle]");
  const nav = document.querySelector("#main-nav");

  if (!button || !nav) {
    return;
  }

  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!open));
    nav.classList.toggle("site-header__nav--open", !open);
  });
}

updateCartCount();
updateAccountLink();
setUpMenuToggle();

// cart.js fires this after every write.
window.addEventListener("cart:changed", updateCartCount);
