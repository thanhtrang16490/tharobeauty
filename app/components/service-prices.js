import { formatPrice } from "../opening";

export default function ServicePrices({ category, groups, note }) {
  return <section className="service-prices" id="bang-gia" aria-labelledby="price-title">
    <h2 id="price-title">Bảng giá dịch vụ</h2>
    <div className="price-groups">
      {groups.map(({ title, items }) => <table key={title}>
        <caption>{title}</caption>
        <thead>
          <tr><th scope="col">Dịch vụ</th><th scope="col">Giá</th></tr>
        </thead>
        <tbody>
          {items.map(({ slug, name, price, maxPrice, note: itemNote }) => <tr key={name}>
            <th scope="row"><a href={`/dich-vu/${category}/${slug}/`}>{name}</a>{itemNote && <small>{itemNote}</small>}</th>
            <td>{formatPrice(price)}{maxPrice && <> – {formatPrice(maxPrice)}</>}</td>
          </tr>)}
        </tbody>
      </table>)}
    </div>
    {note && <p className="price-note">{note}</p>}
  </section>;
}
