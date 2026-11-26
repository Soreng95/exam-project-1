/**
 * Product feed: fetches the products and draws the grid.
 */

import { getProducts } from "../api.js";
import { createProductCard } from "../components/product-card.js";

const container = document.querySelector("[data-product-feed]");

function showMessage(text, variant) {
  container.innerHTML = "";
  const message = document.createElement("p");
  message.className = `status status--${variant}`;
  message.setAttribute("role", variant === "error" ? "alert" : "status");
  message.textContent = text;
  container.append(message);
}

function renderGrid(products) {
  container.innerHTML = "";

  const grid = document.createElement("div");
  grid.className = "product-grid";

  for (const product of products) {
    const href = `product/index.html?id=${encodeURIComponent(product.id)}`;
    grid.append(createProductCard(product, href));
  }

  container.append(grid);
}

async function loadProducts() {
  try {
    const products = await getProducts();

    if (products.length === 0) {
      showMessage("There are no products to show right now.", "loading");
      return;
    }

    renderGrid(products);
  } catch (error) {
    showMessage(`Could not load the products. ${error.message}`, "error");
  }
}

loadProducts();
