/**
 * Carousel state for the banner on the product feed.
 *
 * Only the index logic lives here, with no DOM, so the page decides how a
 * slide is drawn and this file just answers which product is showing.
 */

/**
 * Keeps an index inside the list by wrapping it around the ends.
 *
 * The % operator keeps the sign of the left number in JavaScript, so -1 % 3
 * is -1 and not 2. Adding the length before the second % is what makes
 * clicking previous on the first slide land on the last one.
 */
export function wrapIndex(index, length) {
  if (length === 0) {
    return 0;
  }
  return ((index % length) + length) % length;
}

/**
 * @param {Array} items The products to show, in order.
 */
export function createCarousel(items) {
  const slides = Array.isArray(items) ? items : [];
  let currentIndex = 0;

  function current() {
    return slides.length === 0 ? null : slides[currentIndex];
  }

  function next() {
    currentIndex = wrapIndex(currentIndex + 1, slides.length);
    return current();
  }

  function previous() {
    currentIndex = wrapIndex(currentIndex - 1, slides.length);
    return current();
  }

  function getIndex() {
    return currentIndex;
  }

  return { slides, current, next, previous, getIndex };
}
