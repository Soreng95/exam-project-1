/**
 * Checkout: show what is being bought, check the delivery details, finish the
 * order.
 *
 * The Noroff API has no order endpoint, so finishing an order means keeping a
 * reference for the success page and emptying the cart. Nothing is charged and
 * nothing is sent anywhere.
 */

import { getCart, getCartTotal, clearCart } from "../cart.js";
import { isLoggedIn, sendToLogin } from "../auth.js";
import { formatPrice } from "../format.js";
import { validateCheckout } from "../validate.js";
import { readForm, showFieldErrors, clearFieldErrors } from "../components/form.js";

const form = document.querySelector("[data-checkout-form]");
const paymentDialog = document.querySelector("[data-payment-dialog]");
const status = document.querySelector("[data-form-status]");
const summary = document.querySelector("[data-order-summary]");
const submitButton = form.querySelector("button[type='submit']");

function showStatus(text, variant) {
  status.innerHTML = "";
  const message = document.createElement("p");
  message.className = `status status--${variant}`;
  message.setAttribute("role", variant === "error" ? "alert" : "status");
  message.textContent = text;
  status.append(message);
}

/** Short, readable, and obviously not a real order number. */
function createOrderReference() {
  const random = Math.floor(Math.random() * 1000000);
  return `AUR-${String(random).padStart(6, "0")}`;
}

function renderSummary() {
  const items = getCart();
  summary.innerHTML = "";

  if (items.length === 0) {
    const empty = document.createElement("p");
    empty.className = "status status--loading";
    empty.textContent = "Your cart is empty, so there is nothing to buy.";
    summary.append(empty);

    const link = document.createElement("a");
    link.className = "button button--primary";
    link.href = "../index.html";
    link.textContent = "Back to the shop";
    summary.append(link);

    // Nothing to order, so the form should not be submittable.
    submitButton.disabled = true;
    return;
  }

  const list = document.createElement("ul");
  list.className = "order-summary__lines";

  for (const item of items) {
    const line = document.createElement("li");
    line.textContent = `${item.quantity} × ${item.title} — ${formatPrice(item.price * item.quantity)}`;
    list.append(line);
  }

  summary.append(list);

  const total = document.createElement("p");
  total.className = "order-summary__total";
  total.textContent = `Total: ${formatPrice(getCartTotal())}`;
  summary.append(total);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearFieldErrors(form);
  status.innerHTML = "";

  // Checked again here in case the cart was emptied in another tab.
  if (getCart().length === 0) {
    showStatus("Your cart is empty.", "error");
    return;
  }

  const values = readForm(form);
  const errors = validateCheckout(values);

  if (Object.keys(errors).length > 0) {
    showFieldErrors(form, errors);
    return;
  }

  // The details are good, so show what paying would involve before finishing.
  // showModal gives the focus trap and Escape handling for free.
  paymentDialog.returnValue = "";
  paymentDialog.showModal();
});

/** Finishes the order. Only reached from the dialog. */
function placeOrder() {
  const values = readForm(form);

  submitButton.disabled = true;
  showStatus("Placing your order…", "loading");

  // Kept for the success page to read. The cart is emptied straight after, so
  // going back does not leave the same order ready to be bought again.
  sessionStorage.setItem(
    "aurora:order",
    JSON.stringify({
      reference: createOrderReference(),
      total: getCartTotal(),
      payment: values.payment,
    })
  );

  clearCart();
  window.location.href = "../success/index.html";
}

document.querySelector("[data-payment-confirm]").addEventListener("click", () => {
  paymentDialog.close();
  placeOrder();
});

document.querySelector("[data-payment-cancel]").addEventListener("click", () => {
  // Closing changes nothing. The cart and the form are left as they were.
  paymentDialog.close();
});

// Buying needs an account, the same as adding to the cart does. Someone who
// arrives here logged out, or logs out on this page, is sent to log in and
// brought straight back.
if (isLoggedIn()) {
  renderSummary();
} else {
  sendToLogin("Log in to finish your order.", "checkout");
}
