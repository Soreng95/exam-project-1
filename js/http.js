/**
 * The project's HTTP client. Every request to the Noroff API goes through here,
 * so a page script never writes fetch() itself.
 */

import { getToken } from "./auth.js";

export const API_BASE = "https://v2.api.noroff.dev";

/**
 * The token is attached whenever there is one, so a call that needs
 * authentication looks exactly like a public one at the call site.
 *
 * Nothing the shop currently asks for needs it - products are public and the
 * API has no cart or order endpoint - but storing a token and never sending
 * it would be a trap for whoever adds the first authenticated call.
 */
function buildHeaders(extra = {}) {
  const headers = { "Content-Type": "application/json", ...extra };
  const token = getToken();

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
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
 * @param {object} [options] Extra fetch options
 */
export async function request(path, options = {}) {
  const { headers, ...rest } = options;
  let response;

  try {
    response = await fetch(`${API_BASE}${path}`, {
      headers: buildHeaders(headers),
      ...rest,
    });
  } catch {
    // fetch only rejects when the request never reached the server, which is
    // what being offline looks like. "Failed to fetch" means nothing to the
    // person reading it.
    throw new Error("Could not reach the shop. Check your internet connection and try again.");
  }

  return handleResponse(response);
}

export function get(path, options) {
  return request(path, { ...options, method: "GET" });
}

export function post(path, body, options) {
  return request(path, { ...options, method: "POST", body: JSON.stringify(body) });
}
