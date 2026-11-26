/**
 * Login page: check the details, ask the API, keep the token.
 */

import { loginUser } from "../api.js";
import { saveSession } from "../auth.js";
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
    // Back to the shop, which is where someone who just logged in wants to be.
    window.location.href = "../index.html";
  } catch (error) {
    showStatus(error.message, "error");
    submitButton.disabled = false;
  }
});

greetNewAccount();
