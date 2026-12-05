import HeroSlides from "./components/hero-slides";
import ServiceImage from "./components/service-image";
import { ArrowDown, ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { formatPrice } from "./opening";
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
        <div className="actions"><a className="button" href="/dat-lich/">Đặt lịch tại Tharo <ArrowUpRight size={18} /></a><a className="text-link" href="#dich-vu">Khám phá dịch vụ <ArrowDown size={16} /></a></div>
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

    <section className="service-section" id="dich-vu">
      <div className="shell">
        <div className="section-head"><div><p className="kicker">DỊCH VỤ</p><h2>Dịch vụ tại Tharo</h2></div><p>Đổi một bộ móng, chọn kiểu mi hoặc ghé gội đầu thư giãn. Xem bảng giá theo từng dịch vụ để chọn gói phù hợp.</p></div>
        <div className="service-grid">
          {site.services.map(service => <article className="service" key={service.slug}>
            <a href={`/dich-vu/${service.slug}/`} className="service-picture" aria-label={`Xem dịch vụ ${service.title}`}><ServiceImage service={service} sizes="(max-width: 740px) 92vw, (max-width: 1100px) 29vw, 390px" /></a>
            <p className="kicker">{service.label}</p><h3>{service.title}</h3><span className="service-summary">{service.summary}</span><p>{service.description}</p>
            <div className="service-actions">
              <a className="text-link" href={`/dich-vu/${service.slug}/#bang-gia`} aria-label={`Xem bảng giá ${service.title}`}>Xem bảng giá</a>
              <a className="service-book" href={`/dat-lich/#${service.slug}`} aria-label={`Đặt lịch ${service.title}`}>Đặt lịch <ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>
          </article>)}
        </div>
        <p className="photo-note">Hình ảnh minh họa dịch vụ và phong cách.</p>
      </div>
    </section>

    <section id="khai-truong" className="shell opening" aria-labelledby="opening-title">
      <div className="opening-heading">
        <div><p className="kicker">{site.opening.date}</p><h2 id="opening-title">Khai trương Tharo Beauty</h2><p>Giảm <strong>{site.opening.discountPercent}%</strong> tất cả dịch vụ theo poster khai trương.</p></div>
        <a className="button" href={`tel:${site.tel}`}>Hỏi ưu đãi hiện tại <Phone size={16} /></a>
      </div>
      <div className="opening-menu">
        {site.services.map(service => <article key={service.slug}>
          <h3><a href={`/dich-vu/${service.slug}/`}>{service.title}</a></h3>
          <p>Giá khai trương từ <strong>{formatPrice(service.openingPrice)}</strong></p>
          <p>{service.openingOffer}</p>
        </article>)}
      </div>
      <p className="opening-note">{site.opening.note}</p>
    </section>

    <section className="shell about" id="ve-tharo">
      <div className="about-image"><ServiceImage service={site.services[2]} sizes="(max-width: 740px) 92vw, 45vw" /></div>
      <div><p className="kicker">VỀ THARO BEAUTY</p><h2>Một buổi làm đẹp<br />theo ý bạn.</h2><p className="lead">Mang theo mẫu móng bạn đã lưu, hỏi Tharo về kiểu mi phù hợp với dáng mắt, hoặc ghé gội đầu khi cần một khoảng nghỉ.</p><p>Trước khi đến, bạn có thể nhắn cho tiệm để trao đổi về mẫu, chi phí và khung giờ.</p><a href={site.facebook} className="text-link">Xem Tharo trên Facebook <ArrowUpRight size={16} /></a></div>
    </section>

    <section className="shell visit" aria-labelledby="visit-title"><h2 id="visit-title">Lần đầu đến Tharo?</h2><ol>{site.visit.map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}</ol><a className="button" href="/dat-lich/">Soạn yêu cầu đặt lịch <ArrowUpRight size={17} /></a></section>

    <section className="faq" id="cau-hoi"><div className="shell faq-grid"><div><p className="kicker">TRƯỚC KHI GHÉ</p><h2>Câu hỏi thường gặp</h2></div><div>{site.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section>

    <section id="lien-he" className="shell contact">
      <div id="dat-lich"><p className="kicker">ĐẶT LỊCH</p><h2>Ghé Tharo tại<br />Hoàng Quốc Việt</h2><p>Tiệm ở số 3, ngõ 367 Hoàng Quốc Việt, Cầu Giấy. Bạn có thể mở bản đồ để chỉ đường hoặc nhắn tiệm xác nhận lịch trước khi đến.</p><div className="actions"><a className="button" href={maps}><MapPin size={18} /> Chỉ đường đến tiệm</a><a className="text-link" href={site.messenger}><MessageCircle size={16} /> Nhắn Messenger</a></div></div>
      <address><a href={maps}><MapPin /><span><strong>Địa chỉ</strong>{site.address}<small>Xem chỉ đường ↗</small></span></a><a href={`tel:${site.tel}`}><Phone /><span><strong>Hotline</strong>{site.phone}</span></a><a href={`mailto:${site.email}`}><Mail /><span><strong>Email</strong>{site.email}</span></a><p>{site.hours ?? "Liên hệ tiệm để xác nhận giờ phục vụ."}</p></address>
    </section>
  </main>;
}
