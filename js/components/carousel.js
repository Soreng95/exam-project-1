/**
 * Draws the banner carousel and wires its buttons.
 *
 * Slides that are not showing get the hidden attribute rather than a class,
 * so they are out of the screen reader's way and the carousel still shows one
 * product at a time even before it has any styling.
 */

import { createCarousel } from "../carousel.js";
import { formatPrice, getEffectivePrice } from "../format.js";

function buildSlide(product, href) {
  const slide = document.createElement("li");
  slide.className = "carousel__slide";

  const image = document.createElement("img");
  image.className = "carousel__image";
  image.src = product.image?.url ?? "";
  image.alt = product.image?.alt || product.title;
  // The carousel is the first thing on the page, so this one is eager.
  image.loading = "eager";
  slide.append(image);

  const body = document.createElement("div");
  body.className = "carousel__body";

  const title = document.createElement("h2");
  title.className = "carousel__title";
  title.textContent = product.title;
  body.append(title);

  const price = document.createElement("p");
  price.className = "carousel__price";
  price.textContent = formatPrice(getEffectivePrice(product));
  body.append(price);

  const link = document.createElement("a");
  link.className = "button button--primary";
  link.href = href;
  link.textContent = "See product";
  body.append(link);

  slide.append(body);
  return slide;
}

export function renderCarousel(root, products, buildHref) {
  const track = root.querySelector("[data-carousel-track]");
  const status = root.querySelector("[data-carousel-status]");
  const carousel = createCarousel(products);

  // Clears the placeholder slide that held the space while loading.
  track.innerHTML = "";

  const slides = products.map((product) => {
    const slide = buildSlide(product, buildHref(product));
    track.append(slide);
    return slide;
  });

  function show() {
    slides.forEach((slide, position) => {
      slide.hidden = position !== carousel.getIndex();
    });

    const product = carousel.current();
    if (product) {
      // Announced politely so a screen reader hears the slide change.
      status.textContent = `${product.title}, ${carousel.getIndex() + 1} of ${slides.length}`;
    }
  }

  root.querySelector("[data-carousel-next]").addEventListener("click", () => {
    carousel.next();
    show();
  });

  root.querySelector("[data-carousel-previous]").addEventListener("click", () => {
    carousel.previous();
    show();
  });

  show();
}
