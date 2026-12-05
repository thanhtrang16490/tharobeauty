import ServiceImage from "../components/service-image";
import { ArrowUpRight, MapPin } from "lucide-react";
import site from "../../data/site.json";

export const metadata = { title: "Dịch vụ và bảng giá", description: "Bảng giá làm móng, nối mi, gội đầu và dưỡng sinh tại Tharo Beauty.", alternates: { canonical: "/dich-vu/" } };

export default function Page() {
  return <main id="noi-dung" className="content-page catalog">
    <header className="shell catalog-intro">
      <div>
        <p className="kicker">THARO BEAUTY</p>
        <h1>Dịch vụ và bảng giá</h1>
      </div>
      <p><a className="text-link" href="/lien-he/"><MapPin size={17} aria-hidden="true" /> Hoàng Quốc Việt, Cầu Giấy</a><br />Chọn một nhóm để xem giá, quy trình và đặt lịch cho từng dịch vụ.</p>
    </header>

    <div className="shell catalog-grid">
      {site.services.map(service => <article className="catalog-card" key={service.slug}>
        <a href={`/dich-vu/${service.slug}/`} className="service-picture" aria-label={`Xem dịch vụ ${service.title}`}>
          <ServiceImage service={service} sizes="(max-width: 740px) 92vw, (max-width: 1100px) 29vw, 390px" />
        </a>
        <div className="catalog-card-body">
          <h2>{service.title}</h2>
          <p>{service.description}</p>
          <ul className="catalog-subgroups">
            {service.priceGroups.map(({ title }, index) => <li key={title}><a href={`/dich-vu/${service.slug}/#nhom-${index + 1}`}>{title} <ArrowUpRight size={15} aria-hidden="true" /></a></li>)}
          </ul>
          <div className="catalog-actions">
            <a className="button" href={`/dich-vu/${service.slug}/#bang-gia`} aria-label={`Xem bảng giá ${service.title}`}>Xem bảng giá</a>
            <a className="text-link" href={`/dat-lich/#${service.slug}`} aria-label={`Đặt lịch ${service.title}`}>Đặt lịch <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
      </article>)}
    </div>
    <p className="shell photo-note catalog-caption">Ảnh minh họa dịch vụ.</p>
  </main>;
}
