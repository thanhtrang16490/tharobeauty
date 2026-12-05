import ServicePrices from "../../components/service-prices";
import ServiceImage from "../../components/service-image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { formatPrice } from "../../opening";
import site from "../../../data/site.json";

export const generateStaticParams = () => site.services.map(({ slug }) => ({ slug }));
async function findService(params) {
  const { slug } = await params;
  return site.services.find(item => item.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }) {
  const service = await findService(params);
  return { title: service.title + " tại Cầu Giấy", description: service.description, alternates: { canonical: `/dich-vu/${service.slug}/` }, openGraph: { images: [service.image] } };
}
export default async function Service({ params }) {
  const service = await findService(params);
  return <main id="noi-dung" className="shell detail">
    <a className="text-link" href="/dich-vu/"><ArrowLeft size={17} /> Tất cả dịch vụ</a>
    <div className="detail-grid">
      <div><p className="kicker">{service.label}</p><h1>{service.title}</h1><p className="lead">{service.description}</p><h2>Trước khi ghé</h2><ul>{service.details.map(line => <li key={line}>{line}</li>)}</ul><div className="actions"><a className="button" href={`/dat-lich/#${service.slug}`}>Đặt lịch <ArrowUpRight size={17} /></a><a className="text-link" href="#bang-gia">Xem bảng giá</a><a className="text-link" href={`tel:${site.tel}`}>Gọi {site.phone}</a></div></div>
      <figure><div className="detail-image"><ServiceImage service={service} priority sizes="(max-width: 740px) 92vw, 45vw" /></div><figcaption>Ảnh minh họa dịch vụ.</figcaption></figure>
    </div>
    <ServicePrices category={service.slug} groups={service.priceGroups} note={service.priceNote} />
    <aside className="opening-detail" aria-label="Thông tin khai trương">
      <p className="kicker">THÔNG TIN KHAI TRƯƠNG · {site.opening.date}</p>
      <p>Giá khai trương từ <strong>{formatPrice(service.openingPrice)}</strong>. {service.openingOffer}</p>
      <a className="text-link" href="/khai-truong/">Xem chương trình và điều kiện <ArrowUpRight size={16} /></a>
    </aside>
    <nav className="related-services" aria-label="Các dịch vụ khác"><h2>Các dịch vụ khác</h2>{site.services.filter(item => item.slug !== service.slug).map(item => <a className="text-link" key={item.slug} href={`/dich-vu/${item.slug}/`}>{item.title} <ArrowUpRight size={16} /></a>)}</nav>
  </main>;
}
