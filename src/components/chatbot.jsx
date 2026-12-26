import { Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";

import { asset } from "@/lib/assets";
import { askAssistant } from "@/lib/chat";
import styles from "./chatbot.module.css";

/* three.js plus the 2.7 MB mascot is far too much to put in front of a first
   paint for a button, so it is both code-split and held back until the page
   has gone idle. A still of the same robot holds the spot until it has drawn. */
const MuxaroStage = lazy(() =>
  import("./muxaro").then((m) => ({ default: m.MuxaroStage })),
);

/**
 * Floating assistant from Figma "chatbot" (1533:5280): a white "chatbot float"
 * launcher, the "chatbot welcome" card (bot, greeting, Start Asking) and the
 * "chatting interface". Replies come from the AI assistant in public/chat.php.
 */

function Launcher({ onClick, ref, mascot }) {
  const [live, setLive] = useState(false);
  const showLive = useCallback(() => setLive(true), []);

  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-label="Open chat"
      aria-expanded={false}
      className={styles.float}
    >
      <span className={styles.mascot}>
        {live ? null : (
          <img src="/figma/chat/muxaro.webp" width={56} height={56} alt="" className={styles.still} />
        )}
        {mascot ? (
          <Suspense fallback={null}>
            <MuxaroStage animation="Greeting" onReady={showLive} />
          </Suspense>
        ) : null}
      </span>
    </button>
  );
}

function Chat() {
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi, Ask Anything About Cx" },
  ]);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const listRef = useRef(null);
  const request = useRef(null);

  useEffect(() => () => request.current?.abort(), []);

  useEffect(() => {
    const node = listRef.current;
    if (node) node.scrollTo({ top: node.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const send = async (event) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text || typing) return;
    const conversation = [...messages, { from: "user", text }];
    setMessages(conversation);
    setDraft("");
    setTyping(true);
    const controller = new AbortController();
    request.current = controller;
    const answer = await askAssistant(conversation, controller.signal);
    if (controller.signal.aborted) return;
    setTyping(false);
    setMessages((m) => [...m, answer]);
  };

  return (
    <div key="chat" className={styles.chat}>
      <div ref={listRef} className={styles.messages} aria-live="polite">
        {messages.map((m, i) =>
          m.from === "bot" ? (
            <div key={i} className={styles.botRow}>
              <img src="/figma/chat/avatar.png" alt="" className={styles.avatar} />
              <div className={`${styles.bubble} ${styles.bubbleBot}`}>
                <p>{m.text}</p>
                {m.link ? (
                  <a href={m.link} target="_blank" rel="noopener noreferrer" className={styles.whatsapp}>
                    Chat on WhatsApp
                  </a>
                ) : null}
              </div>
            </div>
          ) : (
            <div key={i} className={styles.userRow}>
              <p className={`${styles.bubble} ${styles.bubbleUser}`}>{m.text}</p>
            </div>
          ),
        )}
        {typing ? (
          <div className={styles.botRow}>
            <img src="/figma/chat/avatar.png" alt="" className={styles.avatar} />
            <span className={`${styles.bubble} ${styles.bubbleBot} ${styles.typing}`}>
              <i /> <i /> <i />
            </span>
          </div>
        ) : null}
      </div>

      <form className={styles.composer} onSubmit={send}>
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          maxLength={1000}
          placeholder="Enter Your Message"
          aria-label="Your message"
          className={styles.input}
        />
        <button type="submit" aria-label="Send" className={styles.send}>
          <img src="/figma/chat/send.svg" alt="" />
        </button>
      </form>
    </div>
  );
}

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [started, setStarted] = useState(false);
  const closeTimer = useRef(0);
  const panelRef = useRef(null);
  const launcherRef = useRef(null);
  const wasOpen = useRef(false);
  const [mascotReady, setMascotReady] = useState(false);

  // Hold the mascot back until the page has gone idle, so three.js and the
  // 2.7 MB model never compete with the first paint. Kept here rather than in
  // the launcher, which unmounts whenever the overlay is open.
  useEffect(() => {
    // bind(): requestIdleCallback throws if called detached from window.
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback.bind(window)
      : (fn) => window.setTimeout(fn, 1200);
    const cancel = window.cancelIdleCallback
      ? window.cancelIdleCallback.bind(window)
      : window.clearTimeout.bind(window);

    const handle = idle(() => setMascotReady(true), { timeout: 3000 });
    return () => cancel(handle);
  }, []);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  // Play the exit animation before unmounting the panel.
  const close = useCallback(() => {
    if (closing) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOpen(false);
      return;
    }
    setClosing(true);
    closeTimer.current = window.setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, 240);
  }, [closing]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, close]);

  // A tap anywhere outside the overlay dismisses it. The listener is only
  // attached once the panel is up, so the click that opened it cannot close
  // it again on the way back out.
  useEffect(() => {
    if (!open || closing) return undefined;
    const onPointerDown = (event) => {
      if (!panelRef.current?.contains(event.target)) close();
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open, closing, close]);

  // The launcher unmounts while the overlay is up, which would otherwise drop
  // keyboard focus on the body, so hand it to the panel and take it back.
  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      panelRef.current?.focus({ preventScroll: true });
    } else if (wasOpen.current) {
      wasOpen.current = false;
      launcherRef.current?.focus({ preventScroll: true });
    }
  }, [open]);

  return (
    <div className={styles.root}>
      {open ? null : (
        <Launcher
          ref={launcherRef}
          mascot={mascotReady}
          onClick={() => setOpen(true)}
        />
      )}

      {open ? (
        <section
          ref={panelRef}
          tabIndex={-1}
          className={`${styles.panel} ${closing ? styles.panelOut : ""}`}
          aria-label="CipherMuteX assistant"
        >
          {started ? (
            <Chat />
          ) : (
            <div key="welcome" className={styles.welcome}>
              <div className={styles.greeting}>
                <p className={styles.name}>CipherMutex</p>
                <p className={styles.sub}>Welcome, How Can I help you with ?</p>
              </div>
              <div className={styles.botWrap}>
                <img src="/figma/chat/shadow.svg" alt="" className={styles.botShadow} />
                <img src="/figma/chat/bot.png" alt="" className={styles.bot} />
              </div>
              <button
                type="button"
                onClick={() => setStarted(true)}
                className={styles.start}
              >
                Start Asking
                <img src={asset.arrowRight02} alt="" />
              </button>
            </div>
          )}
        </section>
      ) : null}
    </div>
  );
}
