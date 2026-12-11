/**
 * The project's HTTP client. Every request to the Noroff API goes through here,
 * so a page script never writes fetch() itself.
 */

import { getToken, clearSession, sendToLogin } from "./auth.js";

export const API_BASE = "https://v2.api.noroff.dev";

/**
 * Only a request that asks for it with { auth: true } carries the token.
 *
 * Nothing the shop asks for today needs one: products are public and the API
 * has no cart or order endpoint. Sending the token everywhere would hand it to
 * endpoints that have no use for it, and would make a 401 ambiguous, because
 * on the login endpoint a 401 means a wrong password, not an expired session.
 */
function buildHeaders(extra = {}, auth = false) {
  const headers = { "Content-Type": "application/json", ...extra };

  if (auth) {
    headers.Authorization = `Bearer ${getToken()}`;
  }

  return headers;
}

/**
 * The token carries no expiry date, so the browser cannot tell in advance
 * that it has stopped working. The server's 401 is the only sign, and when it
 * comes the stored session is no use to anyone.
 */
function endSession(message) {
  clearSession();
  sendToLogin(message);
}

/**
 * Unwraps the API's envelope.
 *
 * Responses look like { data, meta } when they work and { errors: [...] } when
 * they do not, so callers get the useful part or a thrown Error - never a raw
 * Response object.
 *
 * Messages are written for whoever is reading the screen. The API's own
 * wording is kept when it is useful ("Invalid email or password" tells you
 * what to do); anything that is only meaningful to a developer is replaced.
 */
async function handleResponse(response) {
  const body = await response.json().catch(() => null);

  if (!response.ok) {
    const fromApi = body?.errors?.[0]?.message;
    const error = new Error(fromApi ?? "Something went wrong at our end. Please try again in a moment.");
    error.status = response.status;
    throw error;
  }

  // A proxy or a captive portal can answer 200 with a login page instead of
  // JSON. Without this the page would hand null to whatever draws it and
  // throw a TypeError in front of the user.
  if (body === null || body === undefined) {
    throw new Error("The response could not be read. Please try again.");
  }

  return body.data ?? body;
}

/**
 * @param {string} path Path only, for example "/online-shop"
 * @param {object} [options] Extra fetch options, plus auth: true for a
 *   request that needs the user to be logged in
 */
export async function request(path, options = {}) {
  const { headers, auth = false, ...rest } = options;
  let response;

  // No point asking the server: without a token the answer is always no.
  if (auth && !getToken()) {
    endSession("Please log in to continue.");
    throw new Error("Please log in to continue.");
  }

  try {
    response = await fetch(`${API_BASE}${path}`, {
      headers: buildHeaders(headers, auth),
      ...rest,
    });
  } catch {
    // fetch only rejects when the request never reached the server, which is
    // what being offline looks like. "Failed to fetch" means nothing to the
    // person reading it.
    throw new Error("Could not reach the shop. Check your internet connection and try again.");
  }

  if (auth && response.status === 401) {
    endSession("Your session has expired. Please log in again.");
  }

  return handleResponse(response);
}

export function get(path, options) {
  return request(path, { ...options, method: "GET" });
}

export function post(path, body, options) {
  return request(path, { ...options, method: "POST", body: JSON.stringify(body) });
}
