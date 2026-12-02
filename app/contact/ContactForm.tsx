"use client";

import { FormEvent, useEffect, useState } from "react";
import { hasTrackingConsent } from "../CookieConsent";

export function ContactForm() {
  const [feedback, setFeedback] = useState("");
  const [status, setStatus] = useState<"error" | "idle" | "sending" | "success">("idle");
  const [topic, setTopic] = useState("General question");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const requestedTopic = new URLSearchParams(window.location.search).get("topic");
    const availableTopics = [
      "Soul Brothers ticket updates",
      "Beks Battalion ticket or order support",
      "Plan a private event",
      "Sponsorship",
      "General question",
    ];
    if (requestedTopic && availableTopics.includes(requestedTopic)) {
      setTopic(requestedTopic);
      if (requestedTopic === "Soul Brothers ticket updates") {
        setMessage("Please email me when Soul Brothers tickets are available.");
      }
    }
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setFeedback("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.get("email")?.toString().trim() || "",
          itemName: formData.get("topic")?.toString().trim() || "General question",
          kind: "support",
          message: formData.get("message")?.toString().trim() || "",
          name: formData.get("name")?.toString().trim() || "",
          phone: formData.get("phone")?.toString().trim() || "",
          sourceUrl: window.location.href,
          trackingConsent: hasTrackingConsent(),
        }),
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message || "The message could not be sent.");
      }

      form.reset();
      setStatus("success");
      setFeedback(result.message || "Your message has been sent.");
    } catch (error) {
      setStatus("error");
      setFeedback(error instanceof Error ? error.message : "The message could not be sent.");
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        Name
        <input name="name" placeholder="Your name" required type="text" />
      </label>
      <label>
        Email
        <input name="email" placeholder="you@example.com" required type="email" />
      </label>
      <label>
        Phone <span>(optional)</span>
        <input name="phone" placeholder="Best number to reach you" type="tel" />
      </label>
      <label>
        What are you reaching out about?
        <select name="topic" value={topic} onChange={(event) => setTopic(event.target.value)}>
          <option>Soul Brothers ticket updates</option>
          <option>Beks Battalion ticket or order support</option>
          <option>Plan a private event</option>
          <option>Sponsorship</option>
          <option>General question</option>
        </select>
      </label>
      <label>
        Message
        <textarea name="message" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Tell us a little about what you have in mind." required rows={6} />
      </label>
      <button className="cta cta--hot contact-form__submit" disabled={status === "sending"} type="submit">
        {status === "sending" ? "Sending..." : "Send inquiry"}
      </button>
      {feedback ? <p className={`contact-form__feedback contact-form__feedback--${status}`}>{feedback}</p> : null}
    </form>
  );
}
