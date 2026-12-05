import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { formatPrice } from "../../../opening";
import { serviceDetails } from "../../../service-catalog";
import site from "../../../../data/site.json";

export function generateStaticParams() {
  return serviceDetails.map(({ category, item }) => ({ slug: category.slug, item: item.slug }));
}

async function getDetail(params) {
  const { slug, item } = await params;
  return serviceDetails.find(entry => entry.category.slug === slug && entry.item.slug === item) ?? notFound();
}

export async function generateMetadata({ params }) {
  const { item, path } = await getDetail(params);
  return {
    title: `${item.name} tại Cầu Giấy`,
    description: item.description,
    alternates: { canonical: path },
    openGraph: { images: [item.image] },
  };
}

export default async function ServiceDetailPage({ params }) {
  const { category, group, item, bookingKey } = await getDetail(params);
  const price = item.maxPrice ? `${formatPrice(item.price)} – ${formatPrice(item.maxPrice)}` : formatPrice(item.price);
  const related = group.items.filter(entry => entry.slug !== item.slug).slice(0, 3);

  return <main id="noi-dung" className="shell detail service-item">
    <a className="text-link" href={`/dich-vu/${category.slug}/#bang-gia`}><ArrowLeft size={17} /> Bảng giá {category.title.toLowerCase()}</a>
    <div className="detail-grid">
      <div>
        <p className="kicker">{group.title}</p>
        <h1>{item.name}</h1>
        <p className="lead">{item.description}</p>
        <div className="item-price-panel"><span>Giá dịch vụ</span><p className="item-price">{price}</p>{item.note && <small>{item.note}</small>}</div>
        <div className="actions">
          <a className="button" href={`/dat-lich/#${bookingKey}`}>Đặt lịch dịch vụ này <ArrowUpRight size={17} /></a>
          <a className="text-link" href={`tel:${site.tel}`}>Gọi {site.phone}</a>
        </div>
      </div>
      <figure>
        <img className="item-photo" src={item.image} width="640" height="640" fetchPriority="high" alt={`Ảnh minh họa ${item.name.toLowerCase()} tại Tharo Beauty`} />
        <figcaption>Ảnh minh họa tạo bằng AI.</figcaption>
      </figure>
    </div>

    <div className="item-guide">
      <section aria-labelledby="process-title">
        <h2 id="process-title">Quy trình dự kiến</h2>
        <ol>{(item.process ?? group.process).map(step => <li key={step}>{step}</li>)}</ol>
      </section>
      <section className="faq item-faq" aria-labelledby="service-questions">
        <h2 id="service-questions">Hỏi đáp</h2>
        {item.faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
        <details><summary>Làm sao để đặt lịch?</summary><p>Chọn “Đặt lịch dịch vụ này” để soạn yêu cầu. Lịch có hiệu lực khi Tharo xác nhận khung giờ với bạn.</p></details>
      </section>
    </div>

    <section className="item-reviews" aria-labelledby="review-title">
      <h2 id="review-title">Đánh giá từ khách hàng</h2>
      {item.reviews?.length ? <ul>{item.reviews.map(review => <li key={review.source}><p>{review.quote}</p><a href={review.source}>{review.author} · Xem nguồn đánh giá</a></li>)}</ul>
        : <p>Chưa có đánh giá đã xác minh cho dịch vụ này trên website.</p>}
      <a className="text-link" href={site.messenger}>Gửi phản hồi cho Tharo <ArrowUpRight size={16} /></a>
    </section>

    <nav className="related-services" aria-label="Dịch vụ cùng nhóm">
      <h2>Dịch vụ cùng nhóm</h2>
      {related.map(entry => <a className="text-link" key={entry.slug} href={`/dich-vu/${category.slug}/${entry.slug}/`}>{entry.name} <ArrowUpRight size={16} /></a>)}
    </nav>
  </main>;
}
