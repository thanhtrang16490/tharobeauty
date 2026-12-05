import { ArrowUpRight, Phone } from "lucide-react";
import "@fontsource-variable/playfair-display";
import "./style.css";
import FloatingContact from "./components/floating-contact";
import site from "../data/site.json";

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Tharo Beauty | Nail, Nối mi & Gội đầu tại Cầu Giấy", template: "%s | Tharo Beauty" },
  description: site.description,
  icons: { icon: "/images/avatar.webp" },
  openGraph: { locale: "vi_VN", type: "website", siteName: site.name, images: ["/images/share.png"] }
};

const navigation = [["Dịch vụ", "/dich-vu/"], ["Khai trương", "/khai-truong/"], ["Về Tharo", "/ve-tharo/"], ["Câu hỏi", "/cau-hoi/"], ["Liên hệ", "/lien-he/"]];
const policies = [["Điều khoản sử dụng", "dieu-khoan"], ["Bảo vệ dữ liệu cá nhân", "bao-mat"], ["Đặt lịch, thanh toán và khiếu nại", "chinh-sach-dich-vu"]];

function Logo() {
  return <a href="/" className="brand"><img src="/images/logo.webp" width={125} height={52} alt="Tharo Beauty – Trang chủ" /></a>;
}

export default function Layout({ children }) {
  return <html lang="vi"><body>
    <a className="skip" href="#noi-dung">Đến nội dung chính</a>
    <header className="header">
      <div className="shell header-inner">
        <Logo />
        <nav aria-label="Điều hướng chính">{navigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
        <a className="button compact header-book" href="/dat-lich/">Đặt lịch <ArrowUpRight size={16} /></a>
        <details className="mobile-menu"><summary>Menu</summary><nav aria-label="Điều hướng trên điện thoại">{navigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}<a href="/dat-lich/">Đặt lịch</a></nav></details>
      </div>
    </header>
    {children}
    <footer>
      <div className="shell footer-grid">
        <div><Logo /><p>{site.description}</p></div>
        <div><strong>Liên hệ</strong><a href={`tel:${site.tel}`}>{site.phone}</a><a href={`mailto:${site.email}`}>{site.email}</a><a href={site.facebook}>Facebook</a></div>
        <div><strong>Chính sách</strong>{policies.map(([label, slug]) => <a key={slug} href={`/chinh-sach/${slug}/`}>{label}</a>)}</div>
      </div>
      <div className="shell footer-end"><span>© Tharo Beauty</span><span>Hoàng Quốc Việt · Cầu Giấy · Hà Nội</span></div>
    </footer>
    <div className="mobile-book"><a href={`tel:${site.tel}`}><Phone size={15} /> Gọi tiệm</a><a href="/dat-lich/">Đặt lịch <ArrowUpRight size={16} /></a></div>
    <FloatingContact tel={site.tel} phone={site.phone} zalo={site.zalo} />
  </body></html>;
}
