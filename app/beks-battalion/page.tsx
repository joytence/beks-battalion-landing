import fs from "node:fs";
import path from "node:path";
import { FeedbackSection } from "../FeedbackSection";
import { HeroCarousel } from "../HeroCarousel";
import { SiteFooter } from "../SiteFooter";
import { SocialProofVideo } from "../SocialProofVideo";
import { SponsorLogoFooter } from "../SponsorLogoFooter";
import { TopbarActions } from "../TopbarActions";
import { homepagePerformers } from "@/lib/performers";
import { socialProofVideos, soldOutShowMoments } from "@/lib/social-proof";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Beks Battalion Event Highlights | Joy Stage Productions",
  description: "Relive Beks Battalion Live in San Diego with event photos, performer moments, and show highlights from Joy Stage Productions.",
};

export const dynamic = "force-dynamic";

const performerGalleryItems = fs
  .readdirSync(path.join(process.cwd(), "public/assets/live-gallery/performers"))
  .filter((name) => /\.(jpe?g|png|webp)$/i.test(name))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
  .map((name) => ({
    image: `/assets/live-gallery/performers/${name}`,
    name: "LIVE PERFORMANCE",
    role: "",
    tone: "gold" as const,
    position: "center",
  }));

const marqueeItems = [
  "Event Archive",
  "Beks Battalion",
  "September 13, 2026",
  "@ OTAY RANCH HIGH SCHOOL THEATER",
  "Thank You, San Diego",
];

const topbarCtas = [
  { href: "/beks-battalion#event-gallery", label: "View Highlights", tone: "hot" },
  { href: "/", label: "Upcoming Shows", tone: "gold" },
  { href: "/contact", label: "Contact Us", tone: "ghost" },
] as const;

function EventMarquee() {
  return (
    <div className="marquee hero__marquee" aria-label="Event marquee">
      <div className="marquee__track">
        <div className="marquee__row">
          {marqueeItems.map((item) => (
            <span key={item} className="marquee__item">
              <span>{item}</span>
              <span className="marquee__dot" />
            </span>
          ))}
        </div>
        <div className="marquee__row" aria-hidden="true">
          {marqueeItems.map((item) => (
            <span key={`${item}-repeat`} className="marquee__item">
              <span>{item}</span>
              <span className="marquee__dot" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <main className="shell">
      <header className="topbar">
        <div className="topbar__inner">
          <a className="brand" href="#hero" aria-label="Beks Battalion home">
            <div className="brand__mark"><img src="/assets/joy-stage-logo-gold.png" alt="" /></div>
            <div className="brand__copy"><div className="brand__title">Joy Stage Productions LLC</div><div className="brand__subtitle">We plan. We produce. You shine.</div></div>
          </a>
          <TopbarActions items={topbarCtas} />
        </div>
      </header>

      <section className="page page--hero" id="hero">
        <video className="hero__background-video" autoPlay muted loop playsInline aria-hidden="true"><source src="/assets/hero-background.mp4" type="video/mp4" /></video>
        <div className="page__inner hero">
          <div className="hero__eventline">
            <span className="hero__archive-tag">Event Archive</span>
            <div className="hero__eventline-show"><img className="hero__eventline-logo" src="/assets/beks-battalion-headline-logo.png" alt="" aria-hidden="true" /><span>Beks Battalion</span></div>
            <div className="hero__eventline-script">LIVE!</div>
            <div className="hero__eventline-title">IN SAN DIEGO</div>
            <div className="hero__eventline-date">SEP 13, 2026 | 4PM to 7:30PM</div>
            <div className="hero__eventline-venue">@ Otay Ranch High School, Chula Vista.</div>
          </div>

          <div className="hero__visual">
            <HeroCarousel items={homepagePerformers} ariaLabel="Beks Battalion and Joy Stage performers" dotAriaLabel="Select performer" />
            <div className="hero__cta-stack" id="event-archive">
              <div className="event-archive-card">
                <span className="event-archive-card__label">Beks Battalion · Chula Vista</span>
                <h2>Thank you,<br />San Diego.</h2>
                <p>Beks Battalion brought a night of laughter to Chula Vista. Thank you to everyone who joined us.</p>
                <span className="event-archive-card__details">September 13, 2026 · Otay Ranch High School</span>
                <div className="event-archive-card__actions">
                  <a className="cta cta--hot" href="#event-gallery">View the highlights</a>
                  <a className="cta cta--ghost" href="/">Explore upcoming shows</a>
                </div>
              </div>
            </div>
            <EventMarquee />

            <section className="social-proof" id="social-proof" aria-label="Event video and sold-out show excitement">
              <article className="social-proof-card social-proof-card--video">
                <div className="social-proof-card__header"><span>Canada and Australia Sold Out Show</span><strong>Next Stop USA</strong></div>
                <SocialProofVideo videos={socialProofVideos} fullPageHref="/social-proof/video" />
              </article>
              <article className="social-proof-card social-proof-card--carousel">
                <div className="social-proof-card__header"><span>Sold-Out Show Moments</span><strong>Experience Live</strong></div>
                <HeroCarousel items={soldOutShowMoments} ariaLabel="Sold-out show moments" dotAriaLabel="Select sold-out show moment" openOnDoubleClick={true} fullPageHref="/social-proof/gallery" />
                <p className="social-proof-card__note">Real show moments from audiences who showed up, laughed, and filled the room.</p>
                <p className="social-proof-card__hint">Double-click the active image to see the full slideshow.</p>
              </article>
              <article className="social-proof-card social-proof-card--gallery-link" id="event-gallery">
                <div className="social-proof-card__header"><span>Photo Galleries</span><strong>Gallery of San Diego Live Performance</strong></div>
                <p className="social-proof-card__note">Performer moments from Beks Battalion Live in San Diego.</p>
                <HeroCarousel items={performerGalleryItems} ariaLabel="Performer gallery" dotAriaLabel="Select performer photo" openOnDoubleClick={true} fullPageHref="/social-proof/gallery?category=performers" showDots={false} />
                <p className="social-proof-card__hint">Double-click to see the full Performer gallery.</p>
                <a className="performer-card__download-cta" href="https://joystageproductions.pic-time.com/JHLIopJgYJJ9b" target="_blank" rel="noreferrer">Download Full Resolution SVIP Photo Ops</a>
              </article>
            </section>
          </div>
        </div>
      </section>

      <div className="page page--feedback"><div className="page__inner"><FeedbackSection /></div></div>
      <section className="page page--sponsor-footer" id="sponsors"><div className="page__inner sponsors sponsor-teaser"><SponsorLogoFooter /></div></section>
      <SiteFooter />
    </main>
  );
}
