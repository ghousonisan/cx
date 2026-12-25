import { readFileSync } from "node:fs";
import { loadEnv } from "vite";

/**
 * `npm run dev` cannot run PHP, so this answers /chat.php there instead. It reads
 * the model and instructions out of public/chat.php, and the key from
 * CHAT_API_KEY in .env.local. Development only: never part of the build.
 */
export const devChat = () => ({
  name: "dev-chat",
  apply: "serve",
  configureServer(server) {
    server.middlewares.use("/chat.php", async (req, res) => {
      const respond = (status, data) => {
        res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify(data));
      };
      try {
        const key = loadEnv("development", server.config.root, "CHAT_").CHAT_API_KEY?.trim();
        if (!key) {
          server.config.logger.warn("Chatbox: add CHAT_API_KEY=... to .env.local");
          return respond(503, { ok: false, error: "unavailable" });
        }
        let raw = "";
        for await (const chunk of req) raw += chunk;
        const messages = JSON.parse(raw).messages.slice(-20);
        while (messages[0]?.role === "assistant") messages.shift();

        const php = readFileSync(new URL("../public/chat.php", import.meta.url), "utf8").replaceAll("\r\n", "\n");
        const answer = await fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": key,
            "anthropic-version": "2026-10-21",
            "anthropic-beta": "server-side-fallback-2026-07-01",
          },
          body: JSON.stringify({
            model: php.match(/CHAT_MODEL = '(.+?)'/)[1],
            max_tokens: Number(php.match(/CHAT_MAX_TOKENS = (\d+)/)[1]),
            output_config: { effort: "low" },
            fallbacks: "default",
            cache_control: { type: "ephemeral" },
            system: php.match(/<<<'PROMPT'\n([\s\S]*?)\nPROMPT;/)[1],
            messages,
          }),
        });
        const data = await answer.json();
        const reply = (data.content ?? []).filter((b) => b.type === "text").map((b) => b.text).join("").trim();
        if (!answer.ok || data.stop_reason === "refusal" || !reply) {
          server.config.logger.warn(`Chatbox: AI service answered ${answer.status} ${data.error?.message ?? data.stop_reason}`);
          return respond(502, { ok: false, error: "unavailable" });
        }
        return respond(200, { ok: true, reply });
      } catch (error) {
        server.config.logger.warn(`Chatbox: ${error.message}`);
        return respond(502, { ok: false, error: "unavailable" });
      }
    });
  },
});
