import type { Metadata } from "next";
import "./soul-brothers.css";
import "./carousel-overrides.css";
import "./sponsor-section.css";
import { HeroCarousel } from "../HeroCarousel";
import { sponsorPackages } from "@/lib/sponsors";
import { TicketAlertForm } from "./TicketAlertForm";

export const metadata: Metadata = {
  title: "Soul Brothers | Live in San Diego | JSP",
  description: "Soul Brothers live in San Diego — featuring Billy Crawford, Jay R, and Kris Lawrence.",
};

export default function SoulBrothersPage() {
  return <main className="soul-page" id="top">
    <header className="soul-nav"><a href="/" className="soul-nav-brand">JSP <span>Joy Stage Productions</span></a><nav><a href="#show">The show</a><a href="#lineup">Lineup</a><a href="#venue">Venue</a><a href="/soul-brothers/sponsors">Sponsor Info</a><span className="soul-nav-cta soul-nav-cta--disabled">Tickets coming soon</span></nav></header>
    <section className="soul-hero"><div className="soul-hero-copy"><p className="soul-kicker">Joy Stage Productions presents</p><h1>Soul<br /><em>Brothers</em></h1><div className="soul-location-badge">Live in San Diego</div><p className="soul-hero-lede">Three unforgettable voices. One golden night.</p><div className="soul-hero-meta"><span>Friday · May 28, 2027</span><span>7–10 PM</span></div><div className="soul-ticket-alert"><p>Tickets are coming soon.</p><TicketAlertForm /></div></div><div className="soul-hero-carousel"><HeroCarousel ariaLabel="Soul Brothers performers" items={[{name:"Jay R",role:"Soul Brother",tone:"gold",image:"/assets/jsp-reference/soul-brother-jay-r.jpg",position:"center top"},{name:"Kris Lawrence",role:"Soul Brother",tone:"orange",image:"/assets/jsp-reference/soul-brother-kris-lawrence.jpg",position:"center top"},{name:"Billy Crawford",role:"Soul Brother",tone:"pink",image:"/assets/jsp-reference/soul-brother-billy-crawford.jpg",position:"center top"}]} /></div></section>
    <section className="soul-intro" id="show"><p className="soul-kicker">The night</p><h2>Feel the music.<br /><em>Share the moment.</em></h2><p>A powerful night of soul, pop, and timeless songs featuring Billy Crawford, Jay R, and Kris Lawrence. Come ready to sing along, move with the music, and leave with a memory worth keeping.</p></section>
    <section className="soul-lineup" id="lineup"><div><p className="soul-kicker">On stage</p><h2>Meet the<br /><em>Soul Brothers.</em></h2></div><div className="soul-lineup-list"><div><span>01</span><strong>Billy Crawford</strong><small>Voice · Energy · Soul</small></div><div><span>02</span><strong>Jay R</strong><small>Voice · Groove · Heart</small></div><div><span>03</span><strong>Kris Lawrence</strong><small>Voice · Fire · Feeling</small></div></div></section>
    <section className="soul-sponsors" id="sponsors"><div className="soul-sponsors-intro"><p className="soul-kicker">Partner with the show</p><h2>Put your brand<br /><em>in the room.</em></h2><p>Support Soul Brothers with a sponsor package built for visibility, recognition, and community support.</p></div><div className="soul-sponsor-grid">{sponsorPackages.map((sponsor) => <article className={`soul-sponsor-card ${sponsor.featured ? "is-featured" : ""}`} key={sponsor.tier}><p className="soul-sponsor-tier">{sponsor.tier}</p><h3>{sponsor.title}</h3><strong className="soul-sponsor-price">{sponsor.price}</strong><ul>{sponsor.items.map((item) => <li key={item}>{item}</li>)}</ul><a className="soul-sponsor-link" href="#contact">Ask About This Package</a></article>)}</div></section>
    <section className="soul-details" id="venue"><div><p className="soul-kicker">Your night out</p><h2>One stage.<br /><em>Big soul.</em></h2></div><div className="soul-detail-grid"><div><span>Date</span><strong>Friday, May 28, 2027</strong></div><div><span>Time</span><strong>7–10 PM</strong></div><div><span>Venue</span><strong>Four Points by Sheraton San Diego</strong></div><div><span>Presented by</span><strong>Joy Stage Productions</strong></div><span className="soul-button soul-button--disabled">Tickets coming soon</span></div></section>
    <section className="soul-contact" id="contact"><p className="soul-kicker">Let’s work together</p><h2>Ask about<br /><em>a package.</em></h2><p>Reach out to Joy Stage Productions to discuss sponsorship for Soul Brothers.</p><a className="soul-button" href="/contact">Contact JSP</a></section>
    <footer className="soul-footer"><p>JSP · Joy Stage Productions</p><a href="#top">Back to top ↑</a></footer>
  </main>;
}
