import { Phone } from "lucide-react";
import { formatPrice } from "../opening";
import site from "../../data/site.json";

export const metadata = { title: "Khai trương", description: "Thông tin chương trình và bảng giá khai trương Tharo Beauty ngày 29/11/2026.", alternates: { canonical: "/khai-truong/" } };

export default function Page() {
  return <main id="noi-dung" className="content-page">
    <section id="khai-truong" className="shell opening" aria-labelledby="opening-title">
      <div className="opening-heading">
        <div><p className="kicker">{site.opening.date}</p><h1 id="opening-title">Khai trương Tharo Beauty</h1><p>Giảm <strong>{site.opening.discountPercent}%</strong> tất cả dịch vụ theo poster khai trương.</p></div>
        <a className="button" href={`tel:${site.tel}`}>Hỏi ưu đãi hiện tại <Phone size={16} /></a>
      </div>
      <div className="opening-menu">
        {site.services.map(service => <article key={service.slug}>
          <h2><a href={`/dich-vu/${service.slug}/`}>{service.title}</a></h2>
          <p>Giá khai trương từ <strong>{formatPrice(service.openingPrice)}</strong></p>
          <p>{service.openingOffer}</p>
        </article>)}
      </div>
      <p className="opening-note">{site.opening.note}</p>
    </section>
  </main>;
}
