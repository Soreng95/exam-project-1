/**
 * Register page: check the details, create the account, then send the new
 * user to the login page.
 *
 * The API does not return a token from /auth/register, so creating an account
 * and signing in are two separate steps.
 */

import { registerUser } from "../api.js";
import { validateRegister } from "../validate.js";
import { readForm, showFieldErrors, clearFieldErrors } from "../components/form.js";

const form = document.querySelector("[data-register-form]");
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

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearFieldErrors(form);
  status.innerHTML = "";

  const values = readForm(form);
  const errors = validateRegister(values);

  if (Object.keys(errors).length > 0) {
    showFieldErrors(form, errors);
    return;
  }

  // Stops a second account being created by double clicking.
  submitButton.disabled = true;
  showStatus("Creating your account…", "loading");

  try {
    await registerUser(values);
    // The login page reads this and says the account is ready.
    sessionStorage.setItem("aurora:registered", values.email);
    window.location.href = "login.html";
  } catch (error) {
    showStatus(error.message, "error");
    submitButton.disabled = false;
  }
});
