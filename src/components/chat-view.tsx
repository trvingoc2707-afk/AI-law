import { useState, useRef, useEffect } from "react";
import type { Locale } from "./legal-types";
import { COPY } from "./legal-copy";
import { answerLegalQuestion, initialMessages } from "./legal-chat";
import type { ChatMessage } from "./legal-chat";

interface ChatViewProps {
  locale: Locale;
}

export function ChatView({ locale }: ChatViewProps) {
  const copy = COPY[locale];
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    initialMessages(locale)
  );
  const [input, setInput] = useState("");
  const [localeForMessages, setLocaleForMessages] = useState(locale);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (locale !== localeForMessages) {
      setLocaleForMessages(locale);
      setMessages(initialMessages(locale));
    }
  }, [locale, localeForMessages]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function send(text: string) {
    const question = text.trim();
    if (!question) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: question,
    };
    const reply = answerLegalQuestion(question, locale);
    const botMsg: ChatMessage = {
      id: `a-${Date.now()}`,
      role: "assistant",
      text: reply.text,
      citation: reply.citation,
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  }

  return (
    <section className="chat-panel" aria-label={copy.tabs[0].label}>
      <div className="chat-scroll">
        {messages.map((m) => (
          <div key={m.id} className={`bubble-row ${m.role}`}>
            <div className={`bubble ${m.role}`}>
              {m.text.split("\n").map((line, i) => (
                <p key={i} className={line === "" ? "gap" : undefined}>
                  {line || "\u00A0"}
                </p>
              ))}
              {m.citation && (
                <span className="citation-badge">
                  📖 {locale === "vi"
                    ? `${m.citation.vi}${m.citation.article ? ` — ${m.citation.article.vi}` : ""}`
                    : `《${m.citation.zh}》${m.citation.article ? ` ${m.citation.article.zh}` : ""}`}
                </span>
              )}
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <div className="quick-row" role="group" aria-label="Quick questions">
        {copy.chat.quickQuestions.map((q) => (
          <button key={q} type="button" className="quick-chip" onClick={() => send(q)}>
            {q}
          </button>
        ))}
      </div>

      <form
        className="chat-form"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <input
          className="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={copy.chat.inputPlaceholder}
          aria-label={copy.chat.inputPlaceholder}
        />
        <button type="submit" className="chat-send" disabled={!input.trim()}>
          {copy.chat.send}
        </button>
      </form>
    </section>
  );
}
