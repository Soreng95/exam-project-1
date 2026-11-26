/**
 * Share button for the product page.
 *
 * The product id is already in the address as ?id=..., so sharing is just a
 * matter of handing over the current URL.
 */

/** @returns {HTMLElement} a wrapper holding the button and its feedback line */
export function createShareButton() {
  const wrapper = document.createElement("p");
  wrapper.className = "share";

  const button = document.createElement("button");
  button.className = "button button--secondary";
  button.type = "button";

  const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  icon.setAttribute("width", "20");
  icon.setAttribute("height", "20");
  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("fill", "none");
  icon.setAttribute("stroke", "currentColor");
  icon.setAttribute("stroke-width", "1.6");
  icon.setAttribute("stroke-linecap", "round");
  icon.setAttribute("stroke-linejoin", "round");
  icon.setAttribute("aria-hidden", "true");
  icon.innerHTML =
    '<circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" />' +
    '<circle cx="18" cy="19" r="3" /><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />';
  button.append(icon);

  const label = document.createElement("span");
  label.textContent = "Share";
  button.append(label);

  // Spoken when the text changes, without stealing focus from the button.
  const feedback = document.createElement("span");
  feedback.className = "visually-hidden";
  feedback.setAttribute("role", "status");

  button.addEventListener("click", async () => {
    const url = window.location.href;

    try {
      await navigator.clipboard.writeText(url);
      label.textContent = "Link copied";
      feedback.textContent = "Link copied to the clipboard";
    } catch {
      // The clipboard needs permission and a secure context, so it can refuse.
      // Saying what to do instead is better than looking broken.
      label.textContent = "Copy from the address bar";
      feedback.textContent = "Copying was blocked, so copy the address bar instead";
    }
  });

  wrapper.append(button, feedback);
  return wrapper;
}
