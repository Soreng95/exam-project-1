/**
 * Noroff API endpoints. This is the only file that knows the API's paths, so
 * changing how requests are sent never touches this one.
 * Docs: https://docs.noroff.dev/docs/v2/basic/online-shop
 */

import { get } from "./http.js";

const ENDPOINTS = {
  products: "/online-shop",
};

export function getProducts() {
  return get(ENDPOINTS.products);
}

export function getProduct(id) {
  return get(`${ENDPOINTS.products}/${id}`);
}
