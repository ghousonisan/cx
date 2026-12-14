import { site } from "./site";

/**
 * Posts a form (files included) to our PHP mail handler (public/send-mail.php),
 * which the web host emails out. `kind` picks the recipient:
 *   "contact" -> info@ciphermutex.com, "careers" -> hr@ciphermutex.com
 */
export async function sendForm(form, { kind = "contact", source } = {}) {
  const body = new FormData(form);
  if (source) body.append("form", source);
  const response = await fetch(`/send-mail.php?kind=${kind}`, { method: "POST", body });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || !result.ok) {
    throw new Error(result.message || "Form could not be sent.");
  }
}

export function reportSendFailure() {
  window.alert(
    `Sorry, we couldn't send your message. Please try again, or email us at ${site.email}.`,
  );
}
