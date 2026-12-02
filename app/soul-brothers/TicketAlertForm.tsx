"use client";

import { FormEvent, useState } from "react";

export function TicketAlertForm() {
  const [email, setEmail] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent("Soul Brothers ticket launch alerts");
    const body = encodeURIComponent(`Please add ${email} to the Soul Brothers ticket launch alerts.`);
    window.location.href = `mailto:joy.tence@joystageproductions.com?subject=${subject}&body=${body}`;
  }

  return (
    <form className="soul-ticket-alert" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="soul-ticket-alert-email">Email address</label>
      <input
        id="soul-ticket-alert-email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="Your email address"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
      />
      <button type="submit">Get launch alerts</button>
      <small>Your email app will open with a pre-addressed request. Nothing sends without your approval.</small>
    </form>
  );
}
