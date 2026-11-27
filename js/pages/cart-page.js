/**
 * Cart page: what is in the cart, and the controls to change it.
 */

import { getCart, setQuantity, removeFromCart, clearCart, getCartTotal } from "../cart.js";
import { formatPrice, pluralise } from "../format.js";

const contents = document.querySelector("[data-cart-contents]");
const summary = document.querySelector("[data-cart-summary]");
const totalOutput = document.querySelector("[data-cart-total]");

function buildQuantityControls(item) {
  const group = document.createElement("div");
  group.className = "cart-line__quantity";

  const less = document.createElement("button");
  less.className = "button button--secondary";
  less.type = "button";
  less.textContent = "−";
  // The label is a symbol, so the action is spelled out for screen readers.
  less.setAttribute("aria-label", `One fewer ${item.title}`);
  less.addEventListener("click", () => setQuantity(item.id, item.quantity - 1));

  const count = document.createElement("span");
  count.className = "cart-line__count";
  count.textContent = String(item.quantity);

  const more = document.createElement("button");
  more.className = "button button--secondary";
  more.type = "button";
  more.textContent = "+";
  more.setAttribute("aria-label", `One more ${item.title}`);
  more.addEventListener("click", () => setQuantity(item.id, item.quantity + 1));

  group.append(less, count, more);
  return group;
}

function buildLine(item) {
  const line = document.createElement("li");
  line.className = "cart-line";

  const image = document.createElement("img");
  image.className = "cart-line__image";
  image.src = item.image;
  // Decorative here; the title right next to it already names the product.
  image.alt = "";
  image.loading = "lazy";
  line.append(image);

  const title = document.createElement("h2");
  title.className = "cart-line__title";
  title.textContent = item.title;
  line.append(title);

  const unit = document.createElement("p");
  unit.className = "cart-line__unit";
  unit.textContent = `${formatPrice(item.price)} each`;
  line.append(unit);

  line.append(buildQuantityControls(item));

  const lineTotal = document.createElement("p");
  lineTotal.className = "cart-line__total";
  lineTotal.textContent = formatPrice(item.price * item.quantity);
  line.append(lineTotal);

  const remove = document.createElement("button");
  remove.className = "button button--ghost";
  remove.type = "button";
  remove.textContent = "Remove";
  remove.setAttribute("aria-label", `Remove ${item.title} from the cart`);
  remove.addEventListener("click", () => removeFromCart(item.id));
  line.append(remove);

  return line;
}

function renderEmpty() {
  contents.innerHTML = "";
  summary.hidden = true;

  const message = document.createElement("p");
  message.className = "status status--loading";
  message.textContent = "Your cart is empty.";
  contents.append(message);

  const link = document.createElement("a");
  link.className = "button button--primary";
  link.href = "../index.html";
  link.textContent = "Start shopping";
  contents.append(link);
}

function render() {
  const items = getCart();

  if (items.length === 0) {
    renderEmpty();
    return;
  }

  contents.innerHTML = "";

  const count = document.createElement("p");
  count.className = "cart-count";
  count.setAttribute("role", "status");
  count.textContent = `${pluralise(items.length, "product")} in your cart`;
  contents.append(count);

  const list = document.createElement("ul");
  list.className = "cart-lines";

  for (const item of items) {
    list.append(buildLine(item));
  }

  contents.append(list);

  summary.hidden = false;
  totalOutput.textContent = formatPrice(getCartTotal());
}

document.querySelector("[data-clear-cart]").addEventListener("click", clearCart);

// One listener redraws the page no matter which button caused the change.
window.addEventListener("cart:changed", render);

render();
