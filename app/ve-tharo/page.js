import ServiceImage from "../components/service-image";
import { ArrowUpRight } from "lucide-react";
import site from "../../data/site.json";

export const metadata = { title: "Về Tharo Beauty", description: "Giới thiệu tiệm và hướng dẫn cho khách lần đầu đến Tharo Beauty.", alternates: { canonical: "/ve-tharo/" } };

export default function Page() {
  return <main id="noi-dung" className="content-page">
    <section className="shell about" id="ve-tharo">
      <div className="about-image"><ServiceImage service={site.services[2]} sizes="(max-width: 740px) 92vw, 45vw" /></div>
      <div><p className="kicker">VỀ THARO BEAUTY</p><h1>Một buổi làm đẹp<br />theo ý bạn.</h1><p className="lead">Mang theo mẫu móng bạn đã lưu, hỏi Tharo về kiểu mi phù hợp với dáng mắt, hoặc ghé gội đầu khi cần một khoảng nghỉ.</p><p>Trước khi đến, bạn có thể nhắn cho tiệm để trao đổi về mẫu, chi phí và khung giờ.</p><a href={site.facebook} className="text-link">Xem Tharo trên Facebook <ArrowUpRight size={16} /></a></div>
    </section>

    <section className="shell visit" aria-labelledby="visit-title"><h2 id="visit-title">Lần đầu đến Tharo?</h2><ol>{site.visit.map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}</ol><a className="button" href="/dat-lich/">Soạn yêu cầu đặt lịch <ArrowUpRight size={17} /></a></section>
  </main>;
}
