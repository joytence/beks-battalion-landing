import type { Metadata } from "next";
import { SiteFooter } from "./SiteFooter";

export const metadata: Metadata = {
  title: "Joy Stage Productions | Live Entertainment in San Diego",
  description: "Joy Stage Productions creates live shows and memorable entertainment experiences in San Diego and Southern California.",
  alternates: { canonical: "/" },
};

const services = [
  {
    number: "01",
    title: "Live productions",
    text: "We bring artists, venues, production, and audiences together for nights worth remembering.",
    href: "#upcoming",
    label: "Explore our shows",
  },
  {
    number: "02",
    title: "Private events",
    text: "Bring thoughtful planning and the energy of live entertainment to your celebration or company event.",
    href: "/contact",
    label: "Plan an event",
  },
];

export default function Page() {
  return (
    <main className="jsp-home">
      <header className="jsp-nav">
        <a href="#top" className="jsp-brand" aria-label="Joy Stage Productions home">
          <img src="/assets/joy-stage-horizontal-logo.png" alt="Joy Stage Productions — We plan. We produce. We perform. You shine." />
        </a>
        <nav aria-label="Main navigation">
          <a href="https://soul-brothers-8767-preview.vercel.app/">Soul Brothers</a>
          <a href="/beks-battalion">Beks Battalion</a>
          <a href="#about">About JSP</a>
          <a href="/contact" className="jsp-nav-cta">Contact us</a>
        </nav>
      </header>

      <section className="jsp-hero" id="top">
        <div className="jsp-hero-copy">
          <p className="jsp-eyebrow">Joy Stage Productions · San Diego · Southern California</p>
          <h1>Live from<br />the <em>heart.</em></h1>
          <p className="jsp-lede">We bring artists and audiences together for live experiences worth sharing. Discover our next show or talk with us about producing entertainment for your event.</p>
          <p className="jsp-next-show"><span>Next on stage</span><strong>Soul Brothers · May 28, 2027 · San Diego</strong></p>
          <div className="jsp-actions">
            <a className="jsp-button jsp-button--bright" href="https://soul-brothers-8767-preview.vercel.app/">See Soul Brothers details</a>
            <a className="jsp-text-link" href="/contact?topic=Plan%20a%20private%20event">Plan an event</a>
          </div>
          <div className="jsp-hero-note"><span aria-hidden="true">✦</span> We plan. We produce. You shine.</div>
        </div>
        <div className="jsp-hero-art">
          <img className="jsp-hero-photo" src="/assets/jsp-home-hero.png" alt="A live concert crowd facing a stage washed in warm gold light." fetchPriority="high" />
          <div className="jsp-hero-image-overlay">
            <p className="jsp-hero-image-kicker">Joy Stage Productions</p>
            <h2>Live moments.<br />Made together.</h2>
          </div>
        </div>
        <a className="jsp-scroll" href="#upcoming">Scroll to explore <span aria-hidden="true">↓</span></a>
      </section>

      <section className="jsp-intro" id="about">
        <p className="jsp-eyebrow">The Joy Stage point of view</p>
        <h2>There&apos;s nothing like<br /><em>being in the room.</em></h2>
        <p>Joy Stage Productions is a live entertainment company built around one belief: the best memories happen together. From original productions to intimate celebrations and company gatherings, we make every detail feel considered and every moment feel alive.</p>
      </section>

      <section className="jsp-services" id="services">
        <div className="jsp-section-head">
          <div><p className="jsp-eyebrow">What we bring to the stage</p><h2>Made for the<br /><em>moments that matter.</em></h2></div>
          <p className="jsp-section-aside">Live shows and tailored entertainment, thoughtfully produced from first idea to final encore.</p>
        </div>
        <div className="jsp-service-grid">
          {services.map((service) => (
            <article className="jsp-service-card" key={service.number}>
              <span className="jsp-number">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <a href={service.href}>{service.label}</a>
            </article>
          ))}
        </div>
      </section>

      <section className="jsp-events" id="upcoming">
        <div className="jsp-events-copy">
          <p className="jsp-eyebrow">The next night to remember</p>
          <h2>Coming<br /><em>to the stage.</em></h2>
          <p>Join us for an unforgettable evening of live music in San Diego. Event details and ticket information will be announced soon.</p>
          <a className="jsp-button jsp-button--light" href="/contact?topic=Soul%20Brothers%20ticket%20updates">Get Soul Brothers updates</a>
        </div>
        <article className="jsp-event-feature" id="soul-brothers">
          <div className="jsp-event-feature__poster" role="img" aria-label="Soul Brothers Live in San Diego event graphic">
            <span className="jsp-poster-kicker">Joy Stage Productions presents</span>
            <strong>Soul<br />Brothers</strong>
            <span className="jsp-poster-rule" />
            <span className="jsp-poster-caption">Live in San Diego</span>
          </div>
          <div className="jsp-event-feature__details">
            <span className="jsp-event-label">Upcoming production</span>
            <h3>Soul Brothers</h3>
            <p className="jsp-event-subtitle">Live in San Diego</p>
            <div className="jsp-event-meta"><span>Friday, May 28, 2027 · 7:00 PM–10:00 PM</span><span>Four Points by Sheraton · San Diego, California</span></div>
            <a href="https://soul-brothers-8767-preview.vercel.app/" className="jsp-event-link">See Soul Brothers details</a>
          </div>
        </article>
      </section>

      <section className="jsp-past" id="past">
        <div className="jsp-past-heading">
          <p className="jsp-eyebrow">From the JSP archive</p>
          <h2>Good nights.<br /><em>Great stories.</em></h2>
          <p>Take a look back at the shows that brought our community together.</p>
        </div>
        <a className="jsp-past-card" href="/beks-battalion">
          <img src="/assets/beks-battalion-archive.jpg" alt="Beks Battalion performers and guests at the San Diego show" />
          <span className="jsp-past-card__shade" />
          <span className="jsp-past-card__copy"><span className="jsp-event-label">Past event · Chula Vista</span><strong>Beks Battalion</strong><span>View event archive</span></span>
        </a>
      </section>

      <section className="jsp-contact" id="contact">
        <p className="jsp-eyebrow">Let&apos;s make a night of it</p>
        <h2>Your people.<br /><em>Our stage.</em></h2>
        <p>Tell us what you&apos;re planning and we&apos;ll help bring it to life.</p>
        <a className="jsp-button jsp-button--bright" href="/contact?topic=General%20question">Start a conversation</a>
        <p className="jsp-contact-email">San Diego, California · <a href="tel:+16193248987">(619) 324-8987</a></p>
      </section>
      <SiteFooter />
    </main>
  );
}
