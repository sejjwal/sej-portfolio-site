"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export default function ContactDraftForm({ email }) {
  const [status, setStatus] = useState("");

  function createDraft(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const name = String(values.get("name") || "").trim();
    const visitorEmail = String(values.get("email") || "").trim();
    const message = String(values.get("message") || "").trim();

    if (!name || !visitorEmail || !message) {
      setStatus("Please complete all fields before creating your draft.");
      return;
    }

    const subject = `Portfolio inquiry from ${name}`;
    const body = `Name: ${name}\nEmail: ${visitorEmail}\n\n${message}`;
    const draftUrl = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("Your email app should open with a pre-filled draft. Nothing has been sent.");
    window.location.href = draftUrl;
  }

  return (
    <div className="contact-draft">
      <form onSubmit={createDraft}>
        <div className="draft-fields-row">
          <label>Name<input name="name" type="text" autoComplete="name" placeholder="Your name" required /></label>
          <label>Email Address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
        </div>
        <label>Message<textarea name="message" rows={5} placeholder="A little about your opportunity or project…" required /></label>
        <button className="button-primary" type="submit">Create Email Draft <ArrowUpRight size={16} /></button>
        <p className="draft-status" role="status" aria-live="polite">{status}</p>
      </form>
    </div>
  );
}
