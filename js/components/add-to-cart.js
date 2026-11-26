/**
 * Add to cart control for the product page.
 *
 * The brief only wants this when the visitor is logged in, so when they are
 * not it returns a prompt to log in rather than a button that cannot work.
 */

import { addToCart } from "../cart.js";
import { isLoggedIn } from "../auth.js";

function buildLoginPrompt() {
  const prompt = document.createElement("p");
  prompt.className = "status status--loading";

  const link = document.createElement("a");
  link.href = "../account/login.html";
  link.textContent = "Log in";

  prompt.append(link, document.createTextNode(" to add this to your cart."));
  return prompt;
}

export function createAddToCart(product) {
  if (!isLoggedIn()) {
    return buildLoginPrompt();
  }

  const wrapper = document.createElement("p");
  wrapper.className = "add-to-cart";

  const button = document.createElement("button");
  button.className = "button button--primary";
  button.type = "button";
  button.textContent = "Add to cart";

  // Announced when the text changes, without taking focus off the button.
  const feedback = document.createElement("span");
  feedback.setAttribute("role", "status");

  button.addEventListener("click", () => {
    addToCart(product);
    feedback.textContent = `${product.title} added to your cart`;
  });

  wrapper.append(button, feedback);
  return wrapper;
}
