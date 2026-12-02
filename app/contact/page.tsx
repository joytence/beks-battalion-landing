import type { Metadata } from "next";
import { ContactForm } from "./ContactForm";
import { SiteFooter } from "../SiteFooter";
import { TopbarActions } from "../TopbarActions";

export const metadata: Metadata = {
  title: "Contact Joy Stage Productions",
  description: "Contact Joy Stage Productions about upcoming shows, tickets, private events, and sponsorships.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Joy Stage Productions",
    description: "Ask about upcoming shows, ticket updates, private event entertainment, or sponsorships.",
    url: "/contact",
    images: [
      {
        url: "/assets/jsp-logo-dark-transparent.png",
        width: 1254,
        height: 1254,
        alt: "Joy Stage Productions logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Joy Stage Productions",
    description: "Ask about upcoming shows, ticket updates, private event entertainment, or sponsorships.",
    images: ["/assets/jsp-logo-dark-transparent.png"],
  },
};

const contactNav = [
  { href: "/", label: "Home", tone: "ghost" },
  { href: "/#upcoming", label: "Upcoming shows", tone: "gold" },
] as const;

export default function ContactPage() {
  return (
    <main className="shell">
      <header className="topbar">
        <div className="topbar__inner">
          <a className="brand" href="/" aria-label="Joy Stage Productions home">
            <img className="contact-brand-logo" src="/assets/joy-stage-horizontal-logo.png" alt="Joy Stage Productions — We plan. We produce. You shine." />
          </a>
          <TopbarActions items={contactNav} />
        </div>
      </header>

      <section className="page page--contact">
        <div className="page__inner contact-page">
          <div className="contact-page__intro">
            <div className="section-tag"><span />Joy Stage Productions</div>
            <h1 className="section-title">Let&apos;s make something memorable.</h1>
            <p>
              Ask us about upcoming shows, ticket updates, private event entertainment, or sponsorships.
              Send a note and our team will follow up by email.
            </p>
            <a className="contact-page__email" href="mailto:joy.tence@joystageproductions.com">
              joy.tence@joystageproductions.com
            </a>
          </div>
          <div className="contact-page__card">
            <ContactForm />
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
