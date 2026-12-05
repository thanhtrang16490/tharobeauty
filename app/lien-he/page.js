import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import site from "../../data/site.json";

const maps = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(site.address);
export const metadata = { title: "Liên hệ và chỉ đường", description: "Địa chỉ, hotline, email và chỉ đường đến Tharo Beauty tại Hoàng Quốc Việt, Hà Nội.", alternates: { canonical: "/lien-he/" } };

export default function Page() {
  return <main id="noi-dung" className="content-page">
    <section id="lien-he" className="shell contact">
      <div><p className="kicker">ĐẶT LỊCH</p><h1>Ghé Tharo tại<br />Hoàng Quốc Việt</h1><p>Tiệm ở số 3, ngõ 367 Hoàng Quốc Việt, Cầu Giấy. Bạn có thể mở bản đồ để chỉ đường hoặc nhắn tiệm xác nhận lịch trước khi đến.</p><div className="actions"><a className="button" href={maps}><MapPin size={18} /> Chỉ đường đến tiệm</a><a className="text-link" href={site.messenger}><MessageCircle size={16} /> Nhắn Messenger</a></div></div>
      <address><a href={maps}><MapPin /><span><strong>Địa chỉ</strong>{site.address}<small>Xem chỉ đường ↗</small></span></a><a href={`tel:${site.tel}`}><Phone /><span><strong>Hotline</strong>{site.phone}</span></a><a href={`mailto:${site.email}`}><Mail /><span><strong>Email</strong>{site.email}</span></a><p>{site.hours ?? "Liên hệ tiệm để xác nhận giờ phục vụ."}</p></address>
    </section>
  </main>;
}
