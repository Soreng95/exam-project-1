/**
 * Formatting helpers for prices.
 *
 * The API sends bare numbers with no currency, and the shop is Norwegian, so
 * prices are shown in kroner. Keeping the locale in one place means changing
 * it later is a one line edit.
 */

const LOCALE = "nb-NO";

/**
 * Intl puts the symbol after the number in Norwegian ("1 099 kr") but the
 * style guide puts it in front, so Intl groups the digits and the symbol is
 * added here. Both are normal in Norway; this keeps design and code the same.
 */
const numberFormatter = new Intl.NumberFormat(LOCALE, {
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

/** @returns {string} for example "kr 1 099" */
export function formatPrice(amount) {
  if (typeof amount !== "number" || Number.isNaN(amount)) {
    return "—";
  }
  return `kr ${numberFormatter.format(amount)}`;
}

/**
 * The API always sends discountedPrice, equal to price when nothing is on
 * sale, so the two have to be compared rather than checked for null.
 */
export function hasDiscount(product) {
  return product.discountedPrice < product.price;
}

/** The price the customer actually pays. */
export function getEffectivePrice(product) {
  return product.discountedPrice;
}

/**
 * Products with no rating come back as 0, which is worth saying out loud
 * rather than showing an empty row of stars.
 */
export function formatRating(rating) {
  if (!rating) {
    return "No rating yet";
  }
  return `${rating} out of 5`;
}

/** "1 item" rather than "1 items" in the cart summary. */
export function pluralise(count, singular) {
  return `${count} ${count === 1 ? singular : singular + "s"}`;
}
