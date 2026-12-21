import { Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";

import { asset } from "@/lib/assets";
import { services } from "@/lib/site";
import styles from "./chatbot.module.css";

/* three.js plus the 2.7 MB mascot is far too much to put in front of a first
   paint for a button, so it is both code-split and held back until the page
   has gone idle. The flat CX mark holds the spot until then. */
const MuxaroStage = lazy(() =>
  import("./muxaro").then((m) => ({ default: m.MuxaroStage })),
);

/**
 * Floating assistant from Figma "chatbot" (1533:5280): a white "chatbot float"
 * launcher, the "chatbot welcome" card (bot, greeting, Start Asking) and the
 * "chatting interface". There is no backend in the design, so replies come
 * from a small local, keyword-based responder.
 */

const reply = (text) => {
  const q = text.toLowerCase();
  if (/(service|offer|do you do|provide)/.test(q)) {
    return `We offer: ${services.map((s) => s.title).join(", ")}.`;
  }
  if (/(price|cost|quote|budget)/.test(q)) {
    return "Pricing depends on scope. Share your idea on the Contact page and we'll send a tailored quote.";
  }
  if (/(contact|call|talk|reach|meeting)/.test(q)) {
    return "You can reach the CX team from the Contact page, or book a free consultation call from the home page.";
  }
  if (/(career|job|hiring|work with)/.test(q)) {
    return "We're always looking for talent. See open roles on the Careers page.";
  }
  if (/(hi|hello|hey)\b/.test(q)) {
    return "Hello! Ask me anything about CipherMuteX: our services, process or how to get started.";
  }
  return "I couldn’t find an answer. You can contact our team for help with your question.";
};

const GREETING =
  "Hi! Ask about our services, how we work or how to get in touch.";
const STARTER_QUESTION = "What services do you offer?";

function Launcher({ onClick, ref, mascot }) {
  const mark = <img src={asset.logoHead} alt="" className={styles.symbol} />;

  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-label="Open chat"
      aria-expanded={false}
      className={styles.float}
    >
      {mascot ? (
        <span className={styles.mascot}>
          <Suspense fallback={mark}>
            <MuxaroStage animation="Greeting" />
          </Suspense>
        </span>
      ) : (
        mark
      )}
    </button>
  );
}

function Chat() {
  const [messages, setMessages] = useState([{ from: "bot", text: GREETING }]);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const listRef = useRef(null);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    const node = listRef.current;
    if (node) node.scrollTo({ top: node.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const ask = (question) => {
    const text = question.trim();
    if (!text || typing) return;
    setMessages((m) => [...m, { from: "user", text }]);
    setDraft("");
    setTyping(true);
    timer.current = window.setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { from: "bot", text: reply(text) }]);
    }, 900);
  };

  const send = (event) => {
    event.preventDefault();
    ask(draft);
  };

  const showStarter = messages.length === 1;

  return (
    <div key="chat" className={styles.chat}>
      <div ref={listRef} className={styles.messages} aria-live="polite">
        {messages.map((m, i) =>
          m.from === "bot" ? (
            <div key={i} className={styles.botRow}>
              <img src="/figma/chat/avatar.png" alt="" className={styles.avatar} />
              <p className={`${styles.bubble} ${styles.bubbleBot}`}>{m.text}</p>
            </div>
          ) : (
            <div key={i} className={styles.userRow}>
              <p className={`${styles.bubble} ${styles.bubbleUser}`}>{m.text}</p>
            </div>
          ),
        )}
        {showStarter ? (
          <button
            type="button"
            onClick={() => ask(STARTER_QUESTION)}
            className={styles.starter}
          >
            {STARTER_QUESTION}
          </button>
        ) : null}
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
          placeholder="Type your message"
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
          aria-label="Cipher MuteX assistant"
        >
          {started ? (
            <Chat />
          ) : (
            <div key="welcome" className={styles.welcome}>
              <div className={styles.greeting}>
                <p className={styles.name}>Cipher MuteX assistant</p>
                <p className={styles.sub}>{GREETING}</p>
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
                Start chat
                <img src={asset.arrowRight02} alt="" />
              </button>
            </div>
          )}
        </section>
      ) : null}
    </div>
  );
}
