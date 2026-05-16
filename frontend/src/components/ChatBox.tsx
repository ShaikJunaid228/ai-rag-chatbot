"use client";

import { useState } from "react";

import { API_BASE_URL, type ChatResponse, type Source } from "@/lib/api";

export default function ChatBox() {
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState("");
  const [sources, setSources] = useState<Source[]>([]);
  const [isAsking, setIsAsking] = useState(false);

  const sendMessage = async () => {
    if (!query.trim()) return;

    setIsAsking(true);
    setAnswer("");
    setSources([]);

    try {
      const res = await fetch(`${API_BASE_URL}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query }),
      });

      if (!res.ok) {
        const error = await res.json().catch(() => null);
        throw new Error(error?.detail ?? "Chat request failed");
      }

      const data = (await res.json()) as ChatResponse;
      setAnswer(data.answer);
      setSources(data.sources ?? []);
    } catch (error) {
      setAnswer(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setIsAsking(false);
    }
  };

  const streamMessage = () => {
    if (!query.trim()) return;

    setIsAsking(true);
    setAnswer("");
    setSources([]);

    const events = new EventSource(
      `${API_BASE_URL}/chat/stream?query=${encodeURIComponent(query)}`,
    );

    events.addEventListener("token", (event) => {
      setAnswer((current) => `${current}${event.data}`);
    });

    events.addEventListener("done", (event) => {
      try {
        setSources(JSON.parse(event.data));
      } catch {
        setSources([]);
      }

      setIsAsking(false);
      events.close();
    });

    events.onerror = () => {
      setIsAsking(false);
      events.close();
    };
  };

  return (
    <section className="rounded-[2rem] bg-[var(--panel-strong)] p-6 text-white shadow-2xl shadow-stone-950/20">
      <div className="flex flex-col gap-5">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-200">
            Step 2
          </p>
          <h2 className="mt-2 text-3xl font-black tracking-tight">Ask your PDF</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-stone-300">
            Answers are grounded in retrieved chunks and return citations from the source pages.
          </p>
        </div>

        <textarea
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Ask something like: What are the main conclusions?"
          className="min-h-36 rounded-3xl border border-white/10 bg-white/10 p-4 text-base outline-none ring-[var(--ring)] placeholder:text-stone-400 focus:ring-4"
        />

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            onClick={sendMessage}
            disabled={isAsking || !query.trim()}
            className="rounded-full bg-[var(--accent)] px-6 py-3 font-bold text-white transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isAsking ? "Thinking..." : "Ask"}
          </button>
          <button
            onClick={streamMessage}
            disabled={isAsking || !query.trim()}
            className="rounded-full border border-white/20 px-6 py-3 font-bold text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Stream answer
          </button>
        </div>

        <div className="min-h-40 rounded-3xl bg-white p-5 text-stone-900">
          <p className="whitespace-pre-wrap leading-7">
            {answer || "Your grounded answer will appear here."}
          </p>
        </div>

        {sources.length > 0 && (
          <div className="grid gap-3">
            <h3 className="font-bold">Citations</h3>
            {sources.map((source, index) => (
              <article
                key={`${source.source}-${source.page}-${index}`}
                className="rounded-2xl border border-white/10 bg-white/10 p-4 text-sm text-stone-200"
              >
                <p className="font-semibold text-white">
                  {source.source}
                  {typeof source.page === "number" ? `, page ${source.page + 1}` : ""}
                </p>
                <p className="mt-2 line-clamp-3 text-stone-300">{source.preview}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
