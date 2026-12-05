import { ArrowLeft, ArrowUpRight, MapPin, Phone } from "lucide-react";
import { serviceDetails } from "../service-catalog";
import site from "../../data/site.json";
import BookingForm from "./booking-form";

export const metadata = {
  title: "Đặt lịch",
  description: "Soạn yêu cầu đặt lịch làm móng, nối mi hoặc gội đầu tại Tharo Beauty.",
  alternates: { canonical: "/dat-lich/" }
};

function getTimeSlots({ first, last, intervalMinutes }) {
  const toMinutes = value => {
    const [hours, minutes] = value.split(":").map(Number);
    return hours * 60 + minutes;
  };
  const firstMinute = toMinutes(first);
  const lastMinute = toMinutes(last);
  return Array.from({ length: Math.floor((lastMinute - firstMinute) / intervalMinutes) + 1 }, (_, index) => {
    const value = firstMinute + index * intervalMinutes;
    return [Math.floor(value / 60), value % 60].map(part => String(part).padStart(2, "0")).join(":");
  });
}

export default function BookingPage() {
  const services = site.services.map(({ slug, title }) => ({
    slug,
    title,
    items: serviceDetails.filter(entry => entry.category.slug === slug)
      .map(({ bookingKey, item }) => ({ slug: bookingKey, title: item.name, price: item.price, maxPrice: item.maxPrice, note: item.note })),
  }));

  return <main id="noi-dung" className="shell booking">
    <a className="text-link" href="/dich-vu/"><ArrowLeft size={17} /> Xem dịch vụ</a>
    <div className="booking-grid">
      <div>
        <p className="kicker">ĐẶT LỊCH TẠI THARO</p>
        <h1>Chọn giờ<br /><em>ghé tiệm.</em></h1>
        <p className="lead">Chọn một hoặc nhiều dịch vụ trong cùng một lượt ghé. Soạn yêu cầu rồi gửi qua Messenger để Tharo xác nhận lịch và báo giá.</p>
        <div className="booking-contact">
          <p><MapPin size={18} /> {site.address}</p>
          <a className="text-link" href={`tel:${site.tel}`}><Phone size={16} /> Gọi {site.phone}</a>
        </div>
        <a className="text-link" href="/chinh-sach/chinh-sach-dich-vu/">Xem chính sách đổi, hủy lịch <ArrowUpRight size={16} /></a>
      </div>
      <BookingForm services={services} timeSlots={getTimeSlots(site.bookingSlots)} messenger={site.messenger} />
    </div>
  </main>;
}
