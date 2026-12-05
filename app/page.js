import HeroSlides from "./components/hero-slides";
import { ArrowUpRight, MapPin } from "lucide-react";
import site from "../data/site.json";

export const metadata = { alternates: { canonical: "/" } };
const maps = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(site.address);

export default function Home() {
  return <main id="noi-dung">
    <section className="hero shell">
      <div className="hero-copy">
        <p className="kicker"><span /> NAIL · LASH · HAIR WASH</p>
        <h1>Đẹp hơn<br /><em>mỗi ngày.</em></h1>
        <p className="lead">Đổi một bộ móng, làm đẹp hàng mi hay dành chút thời gian gội đầu thư giãn tại Tharo Beauty.</p>
        <div className="actions"><a className="button" href="/dat-lich/">Đặt lịch tại Tharo <ArrowUpRight size={18} /></a><a className="text-link" href="/dich-vu/">Khám phá dịch vụ <ArrowUpRight size={16} /></a></div>
        <a className="hero-location" href={maps}><MapPin size={16} /> Hoàng Quốc Việt, Cầu Giấy</a>
      </div>
      <HeroSlides services={site.services.map(({ slug, title, image, alt }) => ({ slug, title, image, alt }))} />
    </section>

    <section className="shell booking-shortcuts" aria-labelledby="quick-title">
      <div className="shortcut-intro"><h2 id="quick-title">Đặt lịch theo dịch vụ</h2><p>Chọn dịch vụ để soạn yêu cầu. Tiệm sẽ xác nhận qua tin nhắn.</p></div>
      <nav aria-label="Đặt lịch nhanh">
        {site.services.map(service => <a key={service.slug} href={`/dat-lich/#${service.slug}`}>
          <span>{service.title}</span><ArrowUpRight size={17} aria-hidden="true" />
        </a>)}
      </nav>
    </section>

    <nav className="shell home-page-links" aria-label="Khám phá Tharo">
      <a id="dich-vu" href="/dich-vu/">Dịch vụ và bảng giá <ArrowUpRight size={16} /></a>
      <a id="khai-truong" href="/khai-truong/">Khai trương <ArrowUpRight size={16} /></a>
      <a id="ve-tharo" href="/ve-tharo/">Về Tharo <ArrowUpRight size={16} /></a>
      <a id="cau-hoi" href="/cau-hoi/">Câu hỏi thường gặp <ArrowUpRight size={16} /></a>
      <a id="lien-he" href="/lien-he/">Liên hệ và chỉ đường <ArrowUpRight size={16} /></a>
    </nav>
  </main>;
}
