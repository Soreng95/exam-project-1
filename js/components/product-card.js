/**
 * One product card for the feed.
 *
 * Builds elements instead of an HTML string, so a product title containing
 * < or & cannot break the page.
 */

import { formatPrice, getEffectivePrice, hasDiscount } from "../format.js";

/**
 * @param {object} product A product from the API
 * @param {string} href Link to the product page; the caller builds it because
 *   the relative path depends on which page the card is on.
 */
export function createProductCard(product, href) {
  const card = document.createElement("article");
  card.className = "product-card";

  // The card is two layers: this outer panel and an inner bordered box. The
  // 4px gap between them is what reads as two stacked cards.
  const inner = document.createElement("div");
  inner.className = "product-card__inner";
  card.append(inner);

  if (hasDiscount(product)) {
    const sale = document.createElement("p");
    sale.className = "sale-tag";
    sale.textContent = "SALE";
    inner.append(sale);
  }

  // The whole thumbnail is a link, which the brief asks for.
  const imageLink = document.createElement("a");
  imageLink.href = href;
  imageLink.tabIndex = -1; // the title link below already reaches this product
  imageLink.setAttribute("aria-hidden", "true");

  const image = document.createElement("img");
  image.className = "product-card__image";
  image.src = product.image?.url ?? "";
  image.alt = product.image?.alt || product.title;
  image.loading = "lazy";
  imageLink.append(image);
  inner.append(imageLink);

  const body = document.createElement("div");
  body.className = "product-card__body";

  const title = document.createElement("h2");
  title.className = "product-card__title";
  const titleLink = document.createElement("a");
  titleLink.href = href;
  titleLink.textContent = product.title;
  title.append(titleLink);
  body.append(title);

  const prices = document.createElement("p");
  prices.className = "product-card__prices";

  const price = document.createElement("span");
  price.className = "product-card__price";
  price.textContent = formatPrice(getEffectivePrice(product));
  prices.append(price);

  if (hasDiscount(product)) {
    const was = document.createElement("span");
    was.className = "product-card__price-was";
    was.textContent = formatPrice(product.price);
    prices.append(was);

    // The struck-through number needs saying out loud for screen readers.
    const note = document.createElement("span");
    note.className = "visually-hidden";
    note.textContent = `, reduced from ${formatPrice(product.price)}`;
    prices.append(note);
  }

  body.append(prices);
  inner.append(body);
  return card;
}
