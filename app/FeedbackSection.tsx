"use client";

import { FormEvent, useState } from "react";
import { hasTrackingConsent } from "./CookieConsent";

export function FeedbackSection() {
  const [status, setStatus] = useState<"error" | "idle" | "sending" | "success">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.get("email")?.toString().trim() || "",
          itemName: "Beks Battalion Live in San Diego",
          kind: "feedback",
          message: formData.get("message")?.toString().trim() || "",
          name: formData.get("name")?.toString().trim() || "",
          rating: formData.get("rating")?.toString().trim() || "",
          allowPublicReview: formData.get("allowPublicReview") === "on",
          sourceUrl: window.location.href,
          trackingConsent: hasTrackingConsent(),
        }),
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message || "Your feedback could not be sent.");
      }

      form.reset();
      setStatus("success");
      setMessage("Thank you—your feedback has been sent to Joy Stage Productions.");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Your feedback could not be sent.");
    }
  }

  return (
    <section className="feedback-section" id="reviews" aria-labelledby="reviews-title">
      <div className="feedback-section__intro">
        <span className="feedback-section__eyebrow">Reviews &amp; Feedback</span>
        <h2 id="reviews-title">Tell Us About Your Experience</h2>
        <p>
          Your feedback helps Joy Stage Productions create unforgettable live events. Share a private
          note with our team, and choose whether we may feature your words in our public reviews.
        </p>

        <div className="feedback-section__review-card">
          <span>Community Reviews</span>
          <strong>Be part of the next spotlight.</strong>
          <p>Approved attendee reviews will be featured here after the event.</p>
        </div>
      </div>

      <form className="feedback-form" onSubmit={handleSubmit}>
        <label>
          Name
          <input name="name" placeholder="Your name" required type="text" />
        </label>
        <label>
          Email
          <input name="email" placeholder="you@example.com" required type="email" />
        </label>
        <label>
          Your rating
          <select name="rating" defaultValue="" required>
            <option disabled value="">Choose a rating</option>
            <option value="5 out of 5">★★★★★ — Loved it</option>
            <option value="4 out of 5">★★★★ — Great experience</option>
            <option value="3 out of 5">★★★ — Good, with feedback</option>
            <option value="2 out of 5">★★ — Needs improvement</option>
            <option value="1 out of 5">★ — Please contact me</option>
          </select>
        </label>
        <label className="feedback-form__message">
          Feedback
          <textarea name="message" placeholder="What stood out to you? What could we do better?" required rows={5} />
        </label>
        <label className="feedback-form__permission">
          <input name="allowPublicReview" type="checkbox" />
          <span>You may feature my feedback publicly, using my first name only.</span>
        </label>
        <button className="cta cta--hot feedback-form__submit" disabled={status === "sending"} type="submit">
          {status === "sending" ? "Sending..." : "Send Feedback"}
        </button>
        {message ? <p className={`feedback-form__status feedback-form__status--${status}`}>{message}</p> : null}
      </form>
    </section>
  );
}
