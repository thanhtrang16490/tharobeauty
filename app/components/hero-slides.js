"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import ServiceImage from "./service-image";

export default function HeroSlides({ services }) {
  const [selection, setActive] = useState(null);
  const active = selection ?? 0;
  const touchStart = useRef(null);
  const service = services[active];

  function step(direction) {
    setActive(index => ((index ?? 0) + direction + services.length) % services.length);
  }

  function handleKey(event) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    step(event.key === "ArrowLeft" ? -1 : 1);
  }

  function finishSwipe(event) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const { clientX, clientY } = event.changedTouches[0];
    const distance = clientX - start.clientX;
    if (Math.abs(distance) >= 44 && Math.abs(distance) > Math.abs(clientY - start.clientY)) {
      step(distance > 0 ? -1 : 1);
    }
  }

  return <section className="hero-art" aria-label="Dịch vụ nổi bật" aria-roledescription="bộ trình chiếu" onKeyDown={handleKey}>
    <div className="hero-frame" onTouchStart={event => { touchStart.current = event.touches[0]; }} onTouchEnd={finishSwipe} onTouchCancel={() => { touchStart.current = null; }}>
      <div className="hero-slide" key={service.slug} data-enter={selection !== null}>
        <ServiceImage service={service} eager priority={selection === null} sizes="(max-width: 740px) 92vw, (max-width: 1400px) 45vw, 590px" />
      </div>
    </div>
    <div className="hero-controls">
      <a className="hero-service-link text-link" href={`/dich-vu/${service.slug}/`}>{service.title}<ArrowUpRight size={15} aria-hidden="true" /></a>
      <div className="slide-controls" aria-label="Điều khiển trình chiếu" role="group">
        <button type="button" onClick={() => step(-1)} aria-label="Slide trước"><ArrowLeft size={18} aria-hidden="true" /></button>
        {services.map((item, index) => <button key={item.slug} type="button" className="slide-dot" aria-label={`Xem slide ${item.title}`} aria-current={active === index ? "true" : undefined} onClick={() => setActive(index)} />)}
        <button type="button" onClick={() => step(1)} aria-label="Slide tiếp theo"><ArrowRight size={18} aria-hidden="true" /></button>
      </div>
    </div>
    <span className="visually-hidden" role="status">{active + 1} / {services.length}: {service.title}</span>
  </section>;
}
