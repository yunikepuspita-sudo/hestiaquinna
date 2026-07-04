"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { knowledgeBase, suggestedQuestions } from "@/lib/content";

type Msg = { from: "user" | "hestia"; text: string; title?: string };

function answerFor(query: string): { title?: string; text: string } {
  const q = query.toLowerCase();
  let best: (typeof knowledgeBase)[number] | null = null;
  let bestScore = 0;
  for (const entry of knowledgeBase) {
    const score = entry.keywords.reduce(
      (acc, kw) => acc + (q.includes(kw) ? kw.length : 0),
      0
    );
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }
  if (best && bestScore > 0) return { title: best.title, text: best.body };
  return {
    text: "That one's still in my observation log! Try asking about Kepler's laws, why stars shine, black holes, gravity, the Milky Way, or how AI helps astronomy.",
  };
}

export default function AskHestia() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    {
      from: "hestia",
      text: "Hi! I'm Hestia's assistant. Ask me anything about physics or astronomy — I'll explain it simply.",
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  function ask(text: string) {
    const clean = text.trim();
    if (!clean) return;
    const a = answerFor(clean);
    setMessages((m) => [
      ...m,
      { from: "user", text: clean },
      { from: "hestia", text: a.text, title: a.title },
    ]);
    setInput("");
  }

  return (
    <>
      {/* Launcher */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="Ask Hestia"
        className="glass fixed bottom-5 left-5 z-50 flex h-14 items-center gap-3 rounded-full px-5 shadow-[0_0_30px_rgba(123,47,247,0.35)] transition hover:border-plasma/50"
      >
        <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-aurora to-plasma text-sm">
          🔭
          <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400 ring-2 ring-void" />
        </span>
        <span className="text-sm font-semibold">Ask Hestia</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="glass fixed bottom-24 left-5 z-50 flex h-[460px] w-[min(92vw,360px)] flex-col overflow-hidden rounded-2xl"
            role="dialog"
            aria-label="Ask Hestia assistant"
          >
            {/* header */}
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-aurora to-plasma text-sm">
                  🔭
                </span>
                <div>
                  <p className="text-sm font-semibold leading-tight">Ask Hestia</p>
                  <p className="font-mono text-[10px] text-emerald-400">● online</p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="rounded-full p-1 text-ice/60 transition hover:bg-white/10 hover:text-ice"
              >
                ✕
              </button>
            </div>

            {/* messages */}
            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      m.from === "user"
                        ? "rounded-br-sm bg-plasma/30 text-ice"
                        : "rounded-bl-sm bg-white/5 text-ice/85"
                    }`}
                  >
                    {m.title && (
                      <p className="mb-1 font-display text-xs font-bold text-aurora">
                        {m.title}
                      </p>
                    )}
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            {/* suggestions */}
            <div className="flex flex-wrap gap-1.5 px-3 pb-2">
              {suggestedQuestions.map((s) => (
                <button
                  key={s}
                  onClick={() => ask(s)}
                  className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-ice/70 transition hover:border-aurora/40 hover:text-aurora"
                >
                  {s}
                </button>
              ))}
            </div>

            {/* input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
              className="flex items-center gap-2 border-t border-white/10 p-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Explain Kepler's Law…"
                className="flex-1 rounded-full border border-white/10 bg-void/60 px-4 py-2 text-sm text-ice outline-none placeholder:text-ice/40 focus:border-aurora/50"
                aria-label="Your question"
              />
              <button
                type="submit"
                aria-label="Send"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-aurora to-plasma text-void transition hover:brightness-110"
              >
                ↑
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
