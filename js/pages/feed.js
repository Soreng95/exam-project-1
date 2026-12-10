/**
 * Product feed: fetches the products and draws the grid.
 */

import { getProducts } from "../api.js";
import { createProductCard } from "../components/product-card.js";
import { renderCarousel } from "../components/carousel.js";

const container = document.querySelector("[data-product-feed]");
const carouselRoot = document.querySelector("[data-carousel]");

// The brief asks for a rotation of three products.
const CAROUSEL_SIZE = 3;

function productHref(product) {
  return `product/index.html?id=${encodeURIComponent(product.id)}`;
}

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
    grid.append(createProductCard(product, productHref(product)));
  }

  container.append(grid);
}

async function loadProducts() {
  try {
    const products = await getProducts();

    if (products.length === 0) {
      carouselRoot.hidden = true;
      showMessage("There are no products to show right now.", "loading");
      return;
    }

    renderGrid(products);
    renderCarousel(carouselRoot, products.slice(0, CAROUSEL_SIZE), productHref);
  } catch (error) {
    // A carousel with nothing in it would leave buttons that do nothing.
    carouselRoot.hidden = true;
    showMessage(error.message, "error");
  }
}

loadProducts();
