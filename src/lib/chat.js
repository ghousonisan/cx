const WHATSAPP = "https://wa.me/919500128989";

/** Splits a reply into the text to show and the link for "Chat on WhatsApp". */
export function parseReply(reply) {
  const match = reply.match(/\[\[WHATSAPP:([\s\S]*?)\]\]/);
  // Hides the tag, also when it was cut off half way.
  const text = reply.replace(/\[\[[\s\S]*$/, "").trim();
  const link = match ? `${WHATSAPP}?text=${encodeURIComponent(match[1].trim())}` : null;
  return { text: text || "Please continue with our team on WhatsApp.", link };
}

/** What to show when the assistant cannot answer: the visitor still reaches us. */
const failure = (error) => ({
  from: "bot",
  failed: true,
  text:
    error === "limit"
      ? "You've sent quite a few messages. Please try again in a little while, or continue with our team on WhatsApp."
      : "Sorry, I can't answer right now. Please try again in a moment, or continue with our team on WhatsApp.",
  link: WHATSAPP,
});

/**
 * Sends the conversation to public/chat.php and resolves to the bot's next
 * message. `raw` keeps the untouched reply, which later requests send back.
 */
export async function askAssistant(messages, signal) {
  const history = messages
    .filter((m) => !m.failed)
    .map((m) => ({ role: m.from === "bot" ? "assistant" : "user", content: m.raw ?? m.text }));
  try {
    const response = await fetch("/chat.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: history.slice(-20) }),
      signal,
    });
    const result = await response.json();
    if (!response.ok || !result.ok) return failure(result.error);
    return { from: "bot", raw: result.reply, ...parseReply(result.reply) };
  } catch {
    return failure();
  }
}
