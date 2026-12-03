"use client";

import { Phone } from "lucide-react";
import { useEffect, useState } from "react";

export default function FloatingContact({ tel, phone, zalo }) {
  const [showOnMobile, setShowOnMobile] = useState(false);

  useEffect(() => {
    const update = () => {
      const remaining = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
      setShowOnMobile(window.scrollY > 300 && remaining >= 200);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return <nav className="floating-contact" aria-label="Liên hệ nhanh" data-mobile-visible={showOnMobile}>
    <a className="floating-call" href={`tel:${tel}`} aria-label={`Gọi Tharo Beauty theo số ${phone}`}>
      <span><Phone size={20} aria-hidden="true" /></span>
    </a>
    <a className="floating-zalo" href={zalo} target="_blank" rel="noopener noreferrer" aria-label="Nhắn Zalo cho Tharo Beauty">
      <span><img src="/images/zalo.svg" alt="" width={40} height={40} /></span>
    </a>
  </nav>;
}
