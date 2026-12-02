import type { Metadata } from "next";
import { sponsorPackages, sponsorLogos } from "@/lib/sponsors";
import "../soul-brothers.css";
import "../sponsor-section.css";
import "./sponsors.css";

export const metadata: Metadata = {
  title: "Soul Brothers Sponsors | Joy Stage Productions",
  description: "Partner with Soul Brothers in San Diego through a sponsor package built for visibility and community support.",
};

export default function SoulBrothersSponsorsPage() {
  return (
    <main className="soul-page soul-sponsors-page" id="top">
      <header className="soul-nav">
        <a href="/soul-brothers" className="soul-nav-brand">JSP <span>Joy Stage Productions</span></a>
        <nav>
          <a href="/soul-brothers#show">The show</a>
          <a href="/soul-brothers#lineup">Lineup</a>
          <a href="/soul-brothers#venue">Venue</a>
          <a className="is-current" href="/soul-brothers/sponsors">Sponsor Info</a>
          <span className="soul-nav-cta soul-nav-cta--disabled">Tickets coming soon</span>
        </nav>
      </header>

      <section className="soul-sponsor-hero">
        <div>
          <p className="soul-kicker">Partner with the show</p>
          <h1>Put your brand<br /><em>in the room.</em></h1>
          <p>Support Soul Brothers with a sponsor package designed for visibility, community support, and meaningful event-day recognition.</p>
        </div>
      </section>

      <section className="soul-sponsor-packages">
        <div className="soul-sponsor-packages__intro">
          <p className="soul-kicker">Choose your presence</p>
          <h2>Three ways<br /><em>to show up.</em></h2>
        </div>
        <div className="soul-sponsor-grid">
          {sponsorPackages.map((sponsor) => (
            <article className={`soul-sponsor-card ${sponsor.featured ? "is-featured" : ""}`} key={sponsor.tier}>
              <p className="soul-sponsor-tier">{sponsor.tier}</p>
              <h3>{sponsor.title}</h3>
              <strong className="soul-sponsor-price">{sponsor.price}</strong>
              <ul>{sponsor.items.map((item) => <li key={item}>{item}</li>)}</ul>
              <a className="soul-sponsor-link" href="/soul-brothers#contact">Ask About This Package</a>
            </article>
          ))}
        </div>
      </section>

      <section className="soul-sponsor-logos">
        <p className="soul-kicker">Community partners</p>
        <h2>Back the<br /><em>big night.</em></h2>
        <div className="soul-sponsor-logo-grid">
          {sponsorLogos.map((logo) => (
            <div className="soul-sponsor-logo" key={logo.name}>
              <img src={logo.src} alt={logo.name} />
            </div>
          ))}
        </div>
      </section>

      <section className="soul-contact soul-sponsor-contact">
        <p className="soul-kicker">Let’s work together</p>
        <h2>Make an<br /><em>impact.</em></h2>
        <p>Reach out to Joy Stage Productions to discuss sponsorship for Soul Brothers.</p>
        <a className="soul-button" href="/contact">Contact JSP</a>
      </section>

      <footer className="soul-footer"><p>JSP · Joy Stage Productions</p><a href="/soul-brothers">Back to Soul Brothers ↑</a></footer>
    </main>
  );
}
