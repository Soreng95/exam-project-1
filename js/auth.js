/**
 * The signed-in user.
 *
 * The token is kept in localStorage because the brief needs it to survive a
 * page reload, and the API has no session endpoint to ask again.
 */

const TOKEN_KEY = "aurora:token";
const USER_KEY = "aurora:user";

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
