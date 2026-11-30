"use client";

import { useState } from "react";
import posthog from "posthog-js";
import { postHogEnabled } from "@/lib/client-analytics";

export function FeedbackBox() {
  const [text, setText] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const response = text.trim();
    if (!response || sending) return;
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/thanks-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          response,
          distinctId: postHogEnabled ? posthog.get_distinct_id?.() : undefined,
        }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "Couldn't send right now.");
      }
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't send right now.");
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-white/20 bg-white/[0.06] px-5 py-6 text-[14px] text-foreground">
        got it. thank you, genuinely.
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="rounded-2xl border border-white/20 bg-white/[0.06] p-2 shadow-[0_0_0_4px_rgba(255,255,255,0.03)] transition-colors focus-within:border-white/45 focus-within:bg-white/[0.08]"
    >
      <label htmlFor="thanks-feedback" className="sr-only">
        Anything you wanna say?
      </label>
      <textarea
        id="thanks-feedback"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={3}
        maxLength={2000}
        placeholder="anything you wanna say — a missing paper, a bug, a feature, a hi…"
        className="block w-full resize-none bg-transparent px-3 py-2.5 text-[14px] leading-relaxed text-foreground outline-none placeholder:text-white/55"
      />
      <div className="flex items-center justify-between px-3 pb-1.5">
        <span aria-live="polite" className={`text-[11px] ${error ? "text-red-300" : "text-white/45"}`}>
          {error ? `${error.toLowerCase()} try again?` : "anonymous · goes straight to me"}
        </span>
        <button
          type="submit"
          disabled={!text.trim() || sending}
          className="rounded-full bg-white px-4 py-1.5 text-[13px] font-medium text-black transition-[opacity,transform] duration-150 active:scale-[0.97] disabled:opacity-60"
        >
          {sending ? "sending…" : "send"}
        </button>
      </div>
    </form>
  );
}
