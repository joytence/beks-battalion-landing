"use client";

import { useEffect, useState } from "react";

const slides = [
  { name: "Jay R", image: "/assets/jsp-reference/soul-brother-jay-r.jpg" },
  { name: "Kris Lawrence", image: "/assets/jsp-reference/soul-brother-kris-lawrence.jpg" },
  { name: "Billy Crawford", image: "/assets/jsp-reference/soul-brother-billy-crawford.jpg" },
];

export function SoulBrothersCarousel() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setActive((current) => (current + 1) % slides.length), 5000);
    return () => window.clearInterval(timer);
  }, []);
  const go = (direction: number) => setActive((current) => (current + direction + slides.length) % slides.length);
  return <div className="soul-carousel" aria-label="Soul Brothers performer portraits">
    <div className="soul-carousel-frame"><img src={slides[active].image} alt={`${slides[active].name} performing with Soul Brothers`} /><div className="soul-carousel-caption"><span>Featuring</span><strong>{slides[active].name}</strong></div><button className="soul-carousel-arrow soul-carousel-arrow--prev" onClick={() => go(-1)} aria-label="Previous performer">←</button><button className="soul-carousel-arrow soul-carousel-arrow--next" onClick={() => go(1)} aria-label="Next performer">→</button></div>
    <div className="soul-carousel-dots" role="tablist" aria-label="Select performer"><span>{active + 1} / {slides.length}</span>{slides.map((slide, index) => <button key={slide.name} className={index === active ? "is-active" : ""} onClick={() => setActive(index)} aria-label={`Show ${slide.name}`} aria-selected={index === active} role="tab" />)}</div>
  </div>;
}
