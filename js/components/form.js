/**
 * Form helpers.
 *
 * Error messages are written into the field's own help text, which is already
 * joined to the input with aria-describedby, so a screen reader reads the
 * message when the field is focused.
 */

/** @returns {Object<string, string>} field name to trimmed value */
export function readForm(form) {
  const values = {};

  for (const [name, value] of new FormData(form)) {
    values[name] = String(value).trim();
  }

  return values;
}

export function clearFieldErrors(form) {
  for (const field of form.querySelectorAll(".field")) {
    field.classList.remove("field--error");
    field.querySelector("input")?.removeAttribute("aria-invalid");

    const help = field.querySelector(".field__help");
    if (help?.dataset.hint) {
      help.textContent = help.dataset.hint;
    }
  }
}

export function showFieldErrors(form, errors) {
  let firstBadInput = null;

  for (const [name, message] of Object.entries(errors)) {
    const input = form.querySelector(`[name="${name}"]`);
    const field = input?.closest(".field");

    if (!field) {
      continue;
    }

    field.classList.add("field--error");
    input.setAttribute("aria-invalid", "true");

    const help = field.querySelector(".field__help");
    if (help) {
      // Remember the hint so it can go back when the error clears.
      help.dataset.hint ??= help.textContent;
      help.textContent = message;
    }

    firstBadInput ??= input;
  }

  // Saves hunting for which field is wrong.
  firstBadInput?.focus();
}
