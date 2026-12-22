"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function ContactDraftForm() {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  async function sendMessage(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const name = String(values.get("name") || "").trim();
    const email = String(values.get("email") || "").trim();
    const message = String(values.get("message") || "").trim();
    const website = String(values.get("website") || "");

    if (!name || name.length > 100) {
      setStatus({ type: "error", message: "Enter your name (up to 100 characters)." });
      return;
    }
    if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
      setStatus({ type: "error", message: "Enter a valid email address." });
      return;
    }
    if (message.length < 10 || message.length > 5000) {
      setStatus({ type: "error", message: "Your message must be between 10 and 5,000 characters." });
      return;
    }

    setPending(true);
    setStatus({ type: "pending", message: "Sending your message…" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, website }),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        setStatus({ type: "error", message: result.error || "I couldn’t send that message. Please try again or email me directly." });
        return;
      }

      setStatus({
        type: "success",
        message: result.filtered
          ? "Thanks. If you need a reply, I’ll be in touch."
          : "Your message was accepted by the email provider. I’ll get back to you soon.",
      });
      form.reset();
    } catch {
      setStatus({ type: "error", message: "I couldn’t reach the contact service. Please try again or email me directly." });
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="contact-draft">
      <h3>Send a Message</h3>
      <form onSubmit={sendMessage} aria-busy={pending}>
        <div className="draft-fields-row">
          <label>Name<input name="name" type="text" autoComplete="name" placeholder="Your name" maxLength={100} required disabled={pending} /></label>
          <label>Email Address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} required disabled={pending} /></label>
        </div>
        <label>Message<textarea name="message" rows={5} minLength={10} maxLength={5000} placeholder="A little about your opportunity or project…" required disabled={pending} /></label>
        <div className="contact-honeypot" aria-hidden="true">
          <label>Leave this field empty<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
        </div>
        <button className="button-primary" type="submit" disabled={pending}>
          {pending ? "Sending…" : "Send Message"}
          {!pending && <ArrowUpRight size={16} />}
        </button>
        <p className={`draft-status${status.type === "error" ? " error" : ""}`} role={status.type === "error" ? "alert" : "status"} aria-live="polite">{status.message}</p>
      </form>
    </div>
  );
}
