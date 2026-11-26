/**
 * Form validation.
 *
 * The rules copy the Noroff API's own, so the user is told what is wrong
 * before a request is sent instead of after it comes back rejected.
 * Docs: https://docs.noroff.dev/docs/v2/auth/register
 */

// The API only accepts student addresses.
const NOROFF_EMAIL = /^[\w.-]+@stud\.noroff\.no$/i;
// Letters, numbers and underscore; the API rejects other punctuation.
const NAME_ALLOWED = /^\w+$/;
const MIN_PASSWORD_LENGTH = 8;

export function isValidNoroffEmail(email) {
  return NOROFF_EMAIL.test(email.trim());
}

export function isValidPassword(password) {
  return password.length >= MIN_PASSWORD_LENGTH;
}

export function isValidName(name) {
  return NAME_ALLOWED.test(name.trim());
}

/**
 * @returns {Object<string, string>} field name to message. Empty when the
 * form is valid, so a caller can check Object.keys(errors).length.
 */
export function validateRegister({ name, email, password }) {
  const errors = {};

  if (!name) {
    errors.name = "Enter a username";
  } else if (!isValidName(name)) {
    errors.name = "Use letters, numbers and underscores only";
  }

  if (!email) {
    errors.email = "Enter your email address";
  } else if (!isValidNoroffEmail(email)) {
    errors.email = "Use your @stud.noroff.no address";
  }

  if (!password) {
    errors.password = "Choose a password";
  } else if (!isValidPassword(password)) {
    errors.password = `Use at least ${MIN_PASSWORD_LENGTH} characters`;
  }

  return errors;
}

export function validateLogin({ email, password }) {
  const errors = {};

  if (!email) {
    errors.email = "Enter your email address";
  } else if (!isValidNoroffEmail(email)) {
    errors.email = "Use your @stud.noroff.no address";
  }

  // No length rule here. The password was set when the account was made, so
  // the only authority on whether it is right is the API.
  if (!password) {
    errors.password = "Enter your password";
  }

  return errors;
}

// Norwegian postcodes are always four digits.
const POSTCODE = /^\d{4}$/;

/**
 * Delivery details. The payment choice is not checked because the radio group
 * always has one selected, and the brief asks for the form only.
 */
export function validateCheckout({ fullName, address, postcode, city }) {
  const errors = {};

  if (!fullName) {
    errors.fullName = "Enter your full name";
  }

  if (!address) {
    errors.address = "Enter your street address";
  }

  if (!postcode) {
    errors.postcode = "Enter your postcode";
  } else if (!POSTCODE.test(postcode)) {
    errors.postcode = "A Norwegian postcode is four digits";
  }

  if (!city) {
    errors.city = "Enter your city";
  }

  return errors;
}
