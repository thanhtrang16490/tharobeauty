import site from "../../data/site.json";

export const metadata = { title: "Câu hỏi thường gặp", description: "Giá dịch vụ, cách đặt lịch, gửi mẫu và đổi lịch tại Tharo Beauty.", alternates: { canonical: "/cau-hoi/" } };

export default function Page() {
  return <main id="noi-dung" className="content-page">
    <section className="faq" id="cau-hoi"><div className="shell faq-grid"><div><p className="kicker">TRƯỚC KHI GHÉ</p><h1>Câu hỏi thường gặp</h1></div><div>{site.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}<p className="actions"><a className="text-link" href="/lien-he/">Liên hệ Tharo</a><a className="button" href="/dat-lich/">Đặt lịch</a></p></div></div></section>
  </main>;
}
