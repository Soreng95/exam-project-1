/**
 * Single product page.
 *
 * The product id comes from the query string, which is what makes the page
 * shareable and what the feed links to.
 */

import { getProduct } from "../api.js";
import { formatPrice, getEffectivePrice, hasDiscount, formatRating } from "../format.js";
import { createShareButton } from "../components/share-button.js";
import { createAddToCart } from "../components/add-to-cart.js";

const container = document.querySelector("[data-product-detail]");
const breadcrumbTitle = document.querySelector("[data-breadcrumb-title]");

function showMessage(text, variant) {
  container.innerHTML = "";
  const message = document.createElement("p");
  message.className = `status status--${variant}`;
  message.setAttribute("role", variant === "error" ? "alert" : "status");
  message.textContent = text;
  container.append(message);
}

function buildPrices(product) {
  const prices = document.createElement("p");
  prices.className = "product-detail__prices";

  const price = document.createElement("span");
  price.className = "product-detail__price";
  price.textContent = formatPrice(getEffectivePrice(product));
  prices.append(price);

  if (hasDiscount(product)) {
    const was = document.createElement("span");
    was.className = "product-detail__price-was";
    was.textContent = formatPrice(product.price);
    prices.append(was);

    const note = document.createElement("span");
    note.className = "visually-hidden";
    note.textContent = `, reduced from ${formatPrice(product.price)}`;
    prices.append(note);
  }

  return prices;
}

function buildTags(tags) {
  const list = document.createElement("ul");
  list.className = "tag-list";

  for (const tag of tags) {
    const item = document.createElement("li");
    item.className = "tag";
    item.textContent = tag;
    list.append(item);
  }

  return list;
}

function buildReviews(reviews) {
  const section = document.createElement("section");
  section.className = "reviews";

  const heading = document.createElement("h2");
  heading.textContent = reviews.length ? "Reviews" : "No reviews yet";
  section.append(heading);

  for (const review of reviews) {
    const entry = document.createElement("article");
    entry.className = "review";

    const who = document.createElement("h3");
    who.className = "review__author";
    who.textContent = review.username;
    entry.append(who);

    const rating = document.createElement("p");
    rating.className = "review__rating";
    rating.textContent = formatRating(review.rating);
    entry.append(rating);

    const body = document.createElement("p");
    body.textContent = review.description;
    entry.append(body);

    section.append(entry);
  }

  return section;
}

function render(product) {
  // Both the tab title and the breadcrumb come from the product itself.
  document.title = `${product.title} | Aurora`;
  breadcrumbTitle.textContent = product.title;

  container.innerHTML = "";

  const media = document.createElement("div");
  media.className = "product-detail__media";
  const image = document.createElement("img");
  image.className = "product-detail__image";
  image.src = product.image?.url ?? "";
  image.alt = product.image?.alt || product.title;
  media.append(image);
  container.append(media);

  const info = document.createElement("div");
  info.className = "product-detail__info";

  const title = document.createElement("h1");
  title.textContent = product.title;
  info.append(title);

  info.append(buildPrices(product));

  const rating = document.createElement("p");
  rating.className = "product-detail__rating";
  rating.textContent = formatRating(product.rating);
  info.append(rating);

  const description = document.createElement("p");
  description.textContent = product.description;
  info.append(description);

  if (product.tags?.length) {
    info.append(buildTags(product.tags));
  }

  info.append(createAddToCart(product));
  info.append(createShareButton());

  container.append(info);
  container.append(buildReviews(product.reviews ?? []));
}

async function loadProduct() {
  const id = new URLSearchParams(window.location.search).get("id");

  if (!id) {
    showMessage("No product was chosen. Go back to the shop and pick one.", "error");
    return;
  }

  try {
    render(await getProduct(id));
  } catch (error) {
    showMessage(`Could not load this product. ${error.message}`, "error");
  }
}

loadProduct();
