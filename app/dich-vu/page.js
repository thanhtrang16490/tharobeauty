import ServiceImage from "../components/service-image";
import { ArrowUpRight } from "lucide-react";
import site from "../../data/site.json";

export const metadata = { title: "Dịch vụ và bảng giá", description: "Bảng giá làm móng, nối mi, gội đầu và dưỡng sinh tại Tharo Beauty.", alternates: { canonical: "/dich-vu/" } };

export default function Page() {
  return <main id="noi-dung" className="content-page">
    <section className="service-section" id="dich-vu">
      <div className="shell">
        <div className="section-head"><div><p className="kicker">DỊCH VỤ</p><h1>Dịch vụ và bảng giá</h1></div><p>Đổi một bộ móng, chọn kiểu mi hoặc ghé gội đầu thư giãn. Xem bảng giá theo từng dịch vụ để chọn gói phù hợp.</p></div>
        <div className="service-grid">
          {site.services.map(service => <article className="service" key={service.slug}>
            <a href={`/dich-vu/${service.slug}/`} className="service-picture" aria-label={`Xem dịch vụ ${service.title}`}><ServiceImage service={service} sizes="(max-width: 740px) 92vw, (max-width: 1100px) 29vw, 390px" /></a>
            <p className="kicker">{service.label}</p><h2>{service.title}</h2><span className="service-summary">{service.summary}</span><p>{service.description}</p>
            <div className="service-actions">
              <a className="text-link" href={`/dich-vu/${service.slug}/#bang-gia`} aria-label={`Xem bảng giá ${service.title}`}>Xem bảng giá</a>
              <a className="service-book" href={`/dat-lich/#${service.slug}`} aria-label={`Đặt lịch ${service.title}`}>Đặt lịch <ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>
          </article>)}
        </div>
        <p className="photo-note">Hình ảnh minh họa dịch vụ và phong cách.</p>
      </div>
    </section>
  </main>;
}
