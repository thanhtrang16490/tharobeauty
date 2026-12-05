"use client";

import { useState, useSyncExternalStore } from "react";
import { ArrowUpRight, Copy } from "lucide-react";

function subscribe(listener) {
  window.addEventListener("hashchange", listener);
  return () => window.removeEventListener("hashchange", listener);
}

function getHash() {
  return window.location.hash.slice(1);
}

function localDate() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Ho_Chi_Minh", year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(new Date());
  const value = type => parts.find(part => part.type === type).value;
  return `${value("year")}-${value("month")}-${value("day")}`;
}

export default function BookingForm({ services, messenger }) {
  const hash = useSyncExternalStore(subscribe, getHash, () => null);
  const [selection, setSelection] = useState(null);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const options = services.flatMap(service => [service, ...service.items]);
  const chosen = selection ?? options.find(service => service.slug === hash)?.slug ?? "";

  function prepare(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const input = new FormData(form);
    const [year, month, day] = String(input.get("date")).split("-");
    const service = options.find(item => item.slug === chosen);
    if (!service) return;
    if (String(input.get("date")) < localDate()) {
      setStatus("Bạn hãy chọn ngày hôm nay hoặc một ngày sau đó.");
      setMessage("");
      form.elements.namedItem("date").focus();
      return;
    }
    setMessage(`Chào Tharo Beauty! Mình muốn hỏi lịch ${service.title.toLowerCase()} cho ${input.get("guests")} người vào ${input.get("time")}, ngày ${day}/${month}/${year}. Tharo giúp mình xác nhận khung giờ và báo giá nhé.`);
    setStatus("Đã soạn tin nhắn. Bạn có thể sao chép và gửi qua Messenger.");
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setStatus("Đã sao chép. Bạn có thể mở Messenger, dán và gửi tin nhắn.");
    } catch {
      setStatus("Bạn có thể chọn và sao chép nội dung trực tiếp từ ô tin nhắn.");
    }
  }

  return <div className="booking-card">
    <form onSubmit={prepare} onChange={() => { setMessage(""); setStatus(""); }}>
      <label htmlFor="visit-service">Dịch vụ</label>
      <select id="visit-service" name="service" value={chosen} onChange={event => setSelection(event.target.value)} required>
        <option value="">Chọn dịch vụ</option>
        {services.map(({ slug, title, items }) => <optgroup key={slug} label={title}>
          <option value={slug}>{title} (tư vấn chung)</option>
          {items.map(item => <option key={item.slug} value={item.slug}>{item.title}</option>)}
        </optgroup>)}
      </select>
      <div className="booking-fields">
        <div><label htmlFor="visit-date">Ngày mong muốn</label><input id="visit-date" name="date" type="date" required /></div>
        <div><label htmlFor="visit-time">Giờ mong muốn</label><input id="visit-time" name="time" type="time" required /></div>
      </div>
      <label htmlFor="visit-guests">Số khách</label>
      <input id="visit-guests" name="guests" type="number" min="1" defaultValue="1" required />
      <button className="button" type="submit" disabled={hash === null}>Soạn tin nhắn</button>
    </form>
    <p className="booking-status" role="status">{status}</p>
    {message && <div className="booking-message">
      <label htmlFor="visit-message">Tin nhắn để gửi cho Tharo</label>
      <textarea id="visit-message" value={message} readOnly rows={4} />
      <button className="text-link" type="button" onClick={copy}><Copy size={16} /> Sao chép tin nhắn</button>
    </div>}
    <a className="text-link" href={messenger} target="_blank" rel="noopener noreferrer">Mở Messenger <ArrowUpRight size={16} /></a>
  </div>;
}
