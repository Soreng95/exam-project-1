/**
 * The signed-in user.
 *
 * The token is kept in localStorage because the brief needs it to survive a
 * page reload, and the API has no session endpoint to ask again.
 */

const TOKEN_KEY = "aurora:token";
const USER_KEY = "aurora:user";
const NOTICE_KEY = "aurora:login-notice";

// Worked out from this file's own address, so it points at the right page
// from any folder depth and under the GitHub Pages sub-path.
const LOGIN_PAGE = new URL("../account/login.html", import.meta.url);

export function saveSession({ accessToken, name, email }) {
  localStorage.setItem(TOKEN_KEY, accessToken);
  localStorage.setItem(USER_KEY, JSON.stringify({ name, email }));
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function getUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch {
    // A broken value should log the user out rather than break the page.
    return null;
  }
}

export function isLoggedIn() {
  return Boolean(getToken());
}

export function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

/**
 * Sends the user to the login page with a message for it to show.
 *
 * @param {string} message Why they have to log in, shown on the login page
 * @param {string} [next] Where to go after logging in, for example "checkout"
 */
export function sendToLogin(message, next) {
  sessionStorage.setItem(NOTICE_KEY, message);

  const url = new URL(LOGIN_PAGE);
  if (next) {
    url.searchParams.set("next", next);
  }

  window.location.href = url.href;
}

/** Reads the message left by sendToLogin, once. */
export function takeLoginNotice() {
  const message = sessionStorage.getItem(NOTICE_KEY);
  sessionStorage.removeItem(NOTICE_KEY);
  return message;
}
