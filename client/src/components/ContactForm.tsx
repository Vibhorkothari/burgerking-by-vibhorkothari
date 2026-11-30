"use client";

import { useState } from "react";

function getPublicApiBase(): string {
  const u = process.env.NEXT_PUBLIC_API_URL?.trim();
  if (u) return u.replace(/\/$/, "");
  return "http://127.0.0.1:4000";
}

export default function ContactForm() {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage(null);
    const form = e.currentTarget;
    const fd = new FormData(form);
    const body = {
      name: String(fd.get("name") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      message: String(fd.get("message") ?? "").trim(),
    };

    setPending(true);
    try {
      const res = await fetch(`${getPublicApiBase()}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };
      if (!res.ok) {
        setMessage({
          type: "err",
          text: data.error ?? `Request failed (${res.status})`,
        });
        return;
      }
      setMessage({ type: "ok", text: "Thanks — we saved your note." });
      form.reset();
    } catch {
      setMessage({
        type: "err",
        text: "Could not reach the API. Is the Node server running on port 4000?",
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="w-full space-y-5 font-mouse-memoirs text-xl text-dark-red"
    >
      <div className="space-y-2">
        <label htmlFor="name" className="block uppercase tracking-wide text-[0.75em] opacity-80">
          Name
        </label>
        <input
          id="name"
          name="name"
          required
          maxLength={120}
          autoComplete="name"
          className="w-full rounded-2xl border border-black/10 bg-beige px-4 py-3 text-dark-red outline-none transition focus:border-red focus:ring-2 focus:ring-red/30"
        />
      </div>
      <div className="space-y-2">
        <label htmlFor="email" className="block uppercase tracking-wide text-[0.75em] opacity-80">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          className="w-full rounded-2xl border border-black/10 bg-beige px-4 py-3 text-dark-red outline-none transition focus:border-red focus:ring-2 focus:ring-red/30"
        />
      </div>
      <div className="space-y-2">
        <label htmlFor="message" className="block uppercase tracking-wide text-[0.75em] opacity-80">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          maxLength={5000}
          className="w-full resize-y rounded-2xl border border-black/10 bg-beige px-4 py-3 text-dark-red outline-none transition focus:border-red focus:ring-2 focus:ring-red/30"
        />
      </div>
      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-red px-8 py-3 font-modak text-lg uppercase tracking-wide text-beige transition hover:bg-black disabled:opacity-50"
      >
        {pending ? "Sending…" : "Send message"}
      </button>
      {message ? (
        <p
          role="status"
          className={
            message.type === "ok" ? "text-green-800" : "text-red"
          }
        >
          {message.text}
        </p>
      ) : null}
    </form>
  );
}
