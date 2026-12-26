import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { loadEnv } from "vite";

/**
 * `npm run build` writes the chatbox's key into dist/chat-config.php, next to
 * chat.php, so uploading dist is all the web host needs. The key comes from
 * CHAT_API_KEY in .env.local. dist is not in git: never commit or share it.
 */
export const chatConfig = () => {
  let config;
  return {
    name: "chat-config",
    apply: "build",
    configResolved(resolved) {
      config = resolved;
    },
    closeBundle() {
      const key = loadEnv(config.mode, config.root, "CHAT_").CHAT_API_KEY?.trim();
      if (!key) {
        config.logger.warn("Chatbox: no CHAT_API_KEY in .env.local, so the chatbox will not work once uploaded");
        return;
      }
      if (!/^[\w-]+$/.test(key)) throw new Error("Chatbox: CHAT_API_KEY in .env.local has unexpected characters");
      writeFileSync(
        join(config.root, config.build.outDir, "chat-config.php"),
        `<?php
// Made by the build. Private: never share this file or add it to git.
if (basename($_SERVER['SCRIPT_FILENAME'] ?? '') === basename(__FILE__)) {
    http_response_code(404);
    exit;
}
return ['CHAT_API_KEY' => '${key}'];
`,
      );
    },
  };
};
