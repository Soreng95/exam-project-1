/**
 * The project's HTTP client. Every request to the Noroff API goes through here,
 * so a page script never writes fetch() itself.
 */

export const API_BASE = "https://v2.api.noroff.dev";

/**
 * Unwraps the API's envelope.
 *
 * Responses look like { data, meta } when they work and { errors: [...] } when
 * they do not, so callers get the useful part or a thrown Error - never a raw
 * Response object.
 */
async function handleResponse(response) {
  const body = await response.json().catch(() => null);

  if (!response.ok) {
    const message = body?.errors?.[0]?.message ?? `Request failed (${response.status})`;
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  return body?.data ?? body;
}

/**
 * @param {string} path Path only, for example "/online-shop"
 * @param {object} [options] Extra fetch options
 */
export async function request(path, options = {}) {
  const { headers, ...rest } = options;

  const response = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...headers },
    ...rest,
  });

  return handleResponse(response);
}

export function get(path, options) {
  return request(path, { ...options, method: "GET" });
}

export function post(path, body, options) {
  return request(path, { ...options, method: "POST", body: JSON.stringify(body) });
}
