import { useState, useRef, useEffect } from "react";
import type { Locale } from "./legal-types";
import type { Workspace } from "./legal-copy";
import { COPY } from "./legal-copy";
import { ChatView } from "./chat-view";

const THEME: Record<Locale, { flag: string; langLabel: string }> = {
  zh: { flag: "中", langLabel: "切換至越南文" },
  vi: { flag: "VI", langLabel: "Chuyển sang tiếng Trung" },
};

interface LegalWorkspaceProps {
  locale: Locale;
  view: Workspace;
}

export function LegalWorkspace({ locale, view }: LegalWorkspaceProps) {
  const [currentLocale, setCurrentLocale] = useState<Locale>(locale);
  const [currentView, setCurrentView] = useState<Workspace>(view);
  const copy = COPY[currentLocale];
  const theme = THEME[currentLocale];

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-header-inner">
          <div className="app-brand">
            <span className="brand-mark" aria-hidden>⚖</span>
            <div>
              <h1 className="brand-title">{copy.title}</h1>
              <p className="brand-subtitle">{copy.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            className="lang-toggle"
            onClick={() =>
              setCurrentLocale((l) => (l === "zh" ? "vi" : "zh"))
            }
            title={theme.langLabel}
          >
            {theme.flag}
          </button>
        </div>
        <nav className="tab-bar" aria-label="Views">
          {copy.tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`tab${currentView === tab.id ? " active" : ""}`}
              onClick={() => setCurrentView(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="app-main">
        {currentView === "chat" ? (
          <ChatView locale={currentLocale} />
        ) : (
          <PlaceholderView locale={currentLocale} view={currentView} />
        )}
      </main>

      <footer className="app-footer">{copy.chat.disclaimer}</footer>
    </div>
  );
}

function PlaceholderView({ locale, view }: { locale: Locale; view: Workspace }) {
  const copy = COPY[locale];
  const tab = copy.tabs.find((t) => t.id === view);
  const text =
    locale === "vi"
      ? "Chức năng này đang được xây dựng. Hãy dùng phần Hỏi đáp pháp luật để hỏi về quyền lợi của bạn."
      : "此功能即將推出。請先使用「法規問答」詢問您的權益問題。";
  return (
    <div className="placeholder">
      <h2>{tab?.label}</h2>
      <p>{text}</p>
    </div>
  );
}
