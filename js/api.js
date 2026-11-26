/**
 * Noroff API endpoints. This is the only file that knows the API's paths, so
 * changing how requests are sent never touches this one.
 * Docs: https://docs.noroff.dev/docs/v2/basic/online-shop
 */

import { get, post } from "./http.js";

const ENDPOINTS = {
  products: "/online-shop",
  register: "/auth/register",
  login: "/auth/login",
};

export function getProducts() {
  return get(ENDPOINTS.products);
}

export function getProduct(id) {
  return get(`${ENDPOINTS.products}/${id}`);
}

/**
 * Creates the account.
 *
 * This does not return an access token - the API only sends back the new
 * profile - so registering does not sign anyone in.
 */
export function registerUser({ name, email, password }) {
  return post(ENDPOINTS.register, { name, email, password });
}

/** Returns the profile together with an accessToken. */
export function loginUser({ email, password }) {
  return post(ENDPOINTS.login, { email, password });
}
