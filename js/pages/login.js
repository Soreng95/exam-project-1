/**
 * Login page: check the details, ask the API, keep the token.
 */

import { loginUser } from "../api.js";
import { saveSession, takeLoginNotice } from "../auth.js";
import { validateLogin } from "../validate.js";
import { readForm, showFieldErrors, clearFieldErrors } from "../components/form.js";

const form = document.querySelector("[data-login-form]");
const status = document.querySelector("[data-form-status]");
const submitButton = form.querySelector("button[type='submit']");

function showStatus(text, variant) {
  status.innerHTML = "";
  const message = document.createElement("p");
  message.className = `status status--${variant}`;
  message.setAttribute("role", variant === "error" ? "alert" : "status");
  message.textContent = text;
  status.append(message);
}

// Only pages listed here are accepted, so a link cannot use ?next= to send
// someone off to another site the moment they log in.
const PAGES_AFTER_LOGIN = {
  checkout: "../checkout/index.html",
};

function pageAfterLogin() {
  const next = new URLSearchParams(window.location.search).get("next");
  return PAGES_AFTER_LOGIN[next] ?? "../index.html";
}

/** Explains why the user was sent here, if another page said. */
function showLoginNotice() {
  const message = takeLoginNotice();

  if (message) {
    showStatus(message, "loading");
  }
}

/**
 * The register page leaves the new address behind so this page can confirm
 * the account was made, instead of dropping the user on a bare form.
 */
function greetNewAccount() {
  const email = sessionStorage.getItem("aurora:registered");

  if (!email) {
    return;
  }

  sessionStorage.removeItem("aurora:registered");
  showStatus("Your account is ready. Log in to start shopping.", "success");
  form.querySelector("[name='email']").value = email;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearFieldErrors(form);
  status.innerHTML = "";

  const values = readForm(form);
  const errors = validateLogin(values);

  if (Object.keys(errors).length > 0) {
    showFieldErrors(form, errors);
    return;
  }

  submitButton.disabled = true;
  showStatus("Logging you in…", "loading");

  try {
    saveSession(await loginUser(values));
    // Back to where they were going, or to the shop.
    window.location.href = pageAfterLogin();
  } catch (error) {
    showStatus(error.message, "error");
    submitButton.disabled = false;
  }
});

showLoginNotice();
greetNewAccount();
