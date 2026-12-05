import { ArrowDown, ArrowUpRight } from "lucide-react";
import { formatPrice } from "../opening";

export default function ServicePrices({ category, groups, note }) {
  return <section className="service-prices" id="bang-gia" aria-labelledby="price-title">
    <h2 id="price-title">Bảng giá dịch vụ</h2>
    <p className="price-note">Chọn tên dịch vụ để xem ảnh, quy trình và đặt lịch.</p>
    <nav className="price-jump" aria-label="Nhóm trong bảng giá">
      {groups.map(({ title }, index) => <a key={title} href={`#nhom-${index + 1}`}>{title}<ArrowDown size={15} aria-hidden="true" /></a>)}
    </nav>
    <div className="price-groups">
      {groups.map(({ title, items }, index) => <div className="price-card" key={title} id={`nhom-${index + 1}`}>
        <table>
          <caption>{title}</caption>
          <thead>
            <tr><th scope="col">Dịch vụ</th><th scope="col">Giá</th></tr>
          </thead>
          <tbody>
            {items.map(({ slug, name, price, maxPrice, image, note: itemNote }) => <tr key={slug}>
              <th scope="row">
                <a className="price-item-link" href={`/dich-vu/${category}/${slug}/`}>
                  <img src={image.replace(".webp", "-thumb.webp")} width="42" height="42" alt="" loading="lazy" decoding="async" />
                  <span>{name}{itemNote && <small>{itemNote}</small>}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </th>
              <td>{formatPrice(price)}{maxPrice && <> – {formatPrice(maxPrice)}</>}</td>
            </tr>)}
          </tbody>
        </table>
      </div>)}
    </div>
    {note && <p className="price-note">{note}</p>}
  </section>;
}
