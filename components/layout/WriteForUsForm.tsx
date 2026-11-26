"use client";

import { useState } from "react";

/**
 * Guest-post pitch form for /write-for-us.
 *
 * Reuses the .orbit-form styling from the contact form so both read as one
 * system. Posts to /api/write-for-us, which stores the pitch for the dashboard
 * (Admin -> Guest posts) and then emails the team.
 *
 * No lead tracking here on purpose: a writer is not a sales lead, and firing
 * the ad conversion event would teach the ad platforms to find more writers.
 */

type Status = "idle" | "submitting" | "error" | "success";

export const GUEST_POST_CATEGORIES = [
  "AI & automation",
  "Cloud & infrastructure",
  "Software development",
  "Digital marketing & SEO",
  "Data & analytics",
  "Business & strategy",
];

export default function WriteForUsForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form));

    setStatus("submitting");
    setMessage("");

    try {
      const res = await fetch("/api/write-for-us", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (data.success) {
        setStatus("success");
        setMessage("Thanks for your pitch. We reply to every one within 5 business days.");
        form.reset();
      } else {
        setStatus("error");
        setMessage("Something didn’t go through. Please check your details and try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Connection error. Please try again.");
    }
  }

  const busy = status === "submitting";

  return (
    <div className={`orbit-form is-${status}`}>
      <form onSubmit={onSubmit}>
        <div className="orbit-field">
          <label htmlFor="wf-name">Name</label>
          <input id="wf-name" type="text" name="name" required autoComplete="name" placeholder="Jane Doe" />
        </div>

        <div className="orbit-field">
          <label htmlFor="wf-email">Email</label>
          <input
            id="wf-email"
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="jane@example.com"
          />
        </div>

        <div className="orbit-field">
          <label htmlFor="wf-website">Website or LinkedIn</label>
          <input
            id="wf-website"
            type="url"
            name="website"
            autoComplete="url"
            placeholder="Optional"
          />
        </div>

        <div className="orbit-field">
          <label htmlFor="wf-category">Category</label>
          <select id="wf-category" name="category" defaultValue="">
            <option value="">Choose one (optional)</option>
            {GUEST_POST_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="orbit-field orbit-field--full">
          <label htmlFor="wf-topic">Proposed title</label>
          <input
            id="wf-topic"
            type="text"
            name="topic"
            required
            maxLength={300}
            placeholder="How a 10-person firm automated client intake"
          />
        </div>

        <div className="orbit-field orbit-field--full">
          <label htmlFor="wf-pitch">Your pitch</label>
          <textarea
            id="wf-pitch"
            name="pitch"
            rows={6}
            required
            maxLength={5000}
            placeholder="Who is it for, what will they learn, and a short outline of the main points."
          />
        </div>

        <div className="orbit-field orbit-field--full">
          <label htmlFor="wf-samples">Links to your published work</label>
          <textarea
            id="wf-samples"
            name="samples"
            rows={3}
            maxLength={2000}
            placeholder="Optional. One or two links are plenty."
          />
        </div>

        {/* Honeypot: hidden from people and assistive tech, so only bots fill it. */}
        <div className="orbit-hp" aria-hidden="true">
          <label htmlFor="wf-company-site">Leave this empty</label>
          <input id="wf-company-site" type="text" name="company_site" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="orbit-field orbit-field--full">
          <label className="orbit-check" htmlFor="wf-guidelines">
            <input id="wf-guidelines" type="checkbox" name="guidelines" required />
            <span>
              My post will be original, unpublished elsewhere and written by me. I have read the
              guidelines above.
            </span>
          </label>
        </div>

        <div className="orbit-field orbit-field--full orbit-form__foot">
          <button type="submit" className="orbit-submit" disabled={busy}>
            {busy ? "Sending…" : "Send pitch"}
          </button>

          <p className="orbit-form__msg" role="status" aria-live="polite">
            {message}
          </p>
        </div>
      </form>
    </div>
  );
}
