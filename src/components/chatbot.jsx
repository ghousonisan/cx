import { useCallback, useEffect, useRef, useState } from "react";

import { asset } from "@/lib/assets";
import { services } from "@/lib/site";
import styles from "./chatbot.module.css";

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
  return "Thanks for your message! For anything specific, our team will be happy to help on the Contact page.";
};

function Launcher({ open, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={open ? "Close chat" : "Open chat"}
      aria-expanded={open}
      className={styles.float}
    >
      <span className={`${styles.symbol} ${open ? styles.symbolOpen : ""}`}>
        <img src="/figma/chat/sym-l.svg" alt="" />
        <img src="/figma/chat/sym-r.svg" alt="" />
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
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    const node = listRef.current;
    if (node) node.scrollTo({ top: node.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const send = (event) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text || typing) return;
    setMessages((m) => [...m, { from: "user", text }]);
    setDraft("");
    setTyping(true);
    timer.current = window.setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { from: "bot", text: reply(text) }]);
    }, 900);
  };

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

  const toggle = () => {
    if (open && !closing) close();
    else if (closing) {
      // Reopened mid-exit: cancel the pending unmount.
      window.clearTimeout(closeTimer.current);
      setClosing(false);
    } else setOpen(true);
  };

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, close]);

  return (
    <div className={styles.root}>
      <Launcher open={open && !closing} onClick={toggle} />

      {open ? (
        <section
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
