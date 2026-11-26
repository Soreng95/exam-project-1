/**
 * Success page: confirm the order that was just placed.
 *
 * The checkout leaves the order in sessionStorage. It is read once and then
 * removed, so a reload or a later visit does not keep claiming an order was
 * just made.
 */

import { formatPrice } from "../format.js";

const details = document.querySelector("[data-order-details]");

function readOrder() {
  try {
    const stored = JSON.parse(sessionStorage.getItem("aurora:order"));
    sessionStorage.removeItem("aurora:order");
    return stored;
  } catch {
    return null;
  }
}

function renderOrder(order) {
  const reference = document.createElement("p");
  reference.className = "order-reference";
  reference.textContent = `Order number ${order.reference}`;
  details.append(reference);

  const total = document.createElement("p");
  total.textContent = `You paid ${formatPrice(order.total)}.`;
  details.append(total);
}

/** Reached directly, or after a reload, with no order to show. */
function renderNoOrder() {
  const message = document.createElement("p");
  message.className = "status status--loading";
  message.textContent = "There is no recent order to show here.";
  details.append(message);
}

const order = readOrder();

if (order?.reference) {
  renderOrder(order);
} else {
  renderNoOrder();
}
