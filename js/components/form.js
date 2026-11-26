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

/**
 * Finds the field's help text, or makes one.
 *
 * Not every field has a hint to start with - a login password has nothing
 * useful to say until it is wrong - and a field that turns red without
 * saying why is no help, so the element is created when it is needed.
 */
function helpTextFor(field, input) {
  const existing = field.querySelector(".field__help");

  if (existing) {
    return existing;
  }

  const help = document.createElement("p");
  help.className = "field__help";
  help.id = `${input.name}-help`;
  field.append(help);

  // Joining it to the input is what makes a screen reader read the message.
  input.setAttribute("aria-describedby", help.id);
  return help;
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

    const help = helpTextFor(field, input);
    // Remember the hint so it can go back when the error clears.
    help.dataset.hint ??= help.textContent;
    help.textContent = message;

    firstBadInput ??= input;
  }

  // Saves hunting for which field is wrong.
  firstBadInput?.focus();
}
