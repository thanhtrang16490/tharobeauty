"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { ArrowUpRight, Copy, Plus, X } from "lucide-react";

function subscribe(listener) {
  window.addEventListener("hashchange", listener);
  return () => window.removeEventListener("hashchange", listener);
}

function getHash() {
  return window.location.hash.slice(1);
}

function localClock() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Ho_Chi_Minh", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23"
  }).formatToParts(new Date());
  const value = type => parts.find(part => part.type === type).value;
  return { date: `${value("year")}-${value("month")}-${value("day")}`, time: `${value("hour")}:${value("minute")}` };
}

export default function BookingForm({ services, timeSlots, messenger }) {
  const hash = useSyncExternalStore(subscribe, getHash, () => null);
  const [rows, setRows] = useState([{ id: 0, value: null }]);
  const nextRowId = useRef(1);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const options = services.flatMap(service => [service, ...service.items]);
  const preselected = options.find(service => service.slug === hash)?.slug ?? "";
  const selectedRows = rows.map(row => ({ ...row, value: row.value ?? preselected }));

  const clock = hash === null ? null : localClock();
  const availableSlots = date === clock?.date ? timeSlots.filter(slot => slot > clock.time) : timeSlots;

  function clearPreview() {
    setMessage("");
    setStatus("");
  }

  function addService() {
    const id = nextRowId.current++;
    setRows(current => [...current, { id, value: "" }]);
    clearPreview();
  }

  function removeService(id) {
    setRows(current => current.filter(row => row.id !== id));
    clearPreview();
  }

  function prepare(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const input = new FormData(form);
    const [year, month, day] = String(input.get("date")).split("-");
    const servicesToBook = [...new Set(input.getAll("service"))]
      .map(slug => options.find(option => option.slug === slug))
      .filter(Boolean);
    if (!servicesToBook.length) return;
    const customer = String(input.get("customer")).trim();
    const phone = String(input.get("phone")).trim();
    if (!customer || !/^\+?[0-9]{8,15}$/.test(phone.replace(/[ ().-]/g, ""))) {
      setStatus(customer ? "Vui lòng nhập số điện thoại hợp lệ." : "Vui lòng nhập họ và tên.");
      setMessage("");
      form.elements.namedItem(customer ? "phone" : "customer").focus();
      return;
    }
    const current = localClock();
    const requestedDate = String(input.get("date"));
    const requestedTime = String(input.get("time"));
    if (requestedDate < current.date) {
      setStatus("Bạn hãy chọn ngày hôm nay hoặc một ngày sau đó.");
      setMessage("");
      form.elements.namedItem("date").focus();
      return;
    }
    if (!timeSlots.includes(requestedTime) || (requestedDate === current.date && requestedTime <= current.time)) {
      setStatus("Khung giờ này đã qua. Bạn hãy chọn khung giờ khác.");
      setMessage("");
      setTime("");
      form.elements.namedItem("time").focus();
      return;
    }
    const serviceList = servicesToBook.map(({ title }) => `- ${title}`).join("\n");
    const notes = String(input.get("notes")).trim();
    const lines = [
      "Chào Tharo Beauty! Mình muốn hỏi lịch các dịch vụ sau:",
      serviceList,
      `Họ và tên: ${customer}.`,
      `Số điện thoại: ${phone}.`,
      `Ngày giờ mong muốn: ${input.get("time")}, ngày ${day}/${month}/${year}.`,
      `Tổng số khách: ${input.get("guests")}.`,
      notes && `Ghi chú: ${notes}`,
      "Tharo giúp mình xác nhận khung giờ, thời lượng dự kiến và tổng chi phí nhé.",
    ];
    setMessage(lines.filter(Boolean).join("\n"));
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
    <form onSubmit={prepare} onChange={clearPreview}>
      <fieldset className="booking-service-list">
        <legend>Dịch vụ muốn đặt</legend>
        {selectedRows.map(({ id, value }, index) => {
          const unavailable = new Set(selectedRows.filter(row => row.id !== id).map(row => row.value));
          return <div className="booking-service" key={id}>
            <label htmlFor={`visit-service-${id}`}>Dịch vụ {index + 1}</label>
            <div className="booking-service-controls">
              <select id={`visit-service-${id}`} name="service" value={value} onChange={event => {
                const nextValue = event.target.value;
                setRows(current => current.map(row => row.id === id ? { id, value: nextValue } : row));
              }} required>
                <option value="">Chọn dịch vụ</option>
                {services.map(({ slug, title, items }) => <optgroup key={slug} label={title}>
                  <option value={slug} disabled={unavailable.has(slug)}>{title} (tư vấn chung)</option>
                  {items.map(item => <option key={item.slug} value={item.slug} disabled={unavailable.has(item.slug)}>{item.title}</option>)}
                </optgroup>)}
              </select>
              {rows.length > 1 && <button type="button" className="booking-remove" onClick={() => removeService(id)} aria-label={`Bỏ dịch vụ ${index + 1}`}><X size={18} aria-hidden="true" /></button>}
            </div>
          </div>;
        })}
        <button className="text-link booking-add" type="button" onClick={addService} disabled={rows.length >= options.length}><Plus size={17} aria-hidden="true" /> Thêm dịch vụ</button>
      </fieldset>
      <div className="booking-fields">
        <div><label htmlFor="visit-customer">Họ và tên</label><input id="visit-customer" name="customer" autoComplete="name" maxLength={80} required /></div>
        <div><label htmlFor="visit-phone">Số điện thoại</label><input id="visit-phone" name="phone" type="tel" autoComplete="tel" maxLength={24} required /></div>
      </div>
      <div className="booking-fields">
        <div><label htmlFor="visit-date">Ngày mong muốn</label><input id="visit-date" name="date" type="date" min={clock?.date} value={date} onInput={event => {
          setDate(event.target.value);
          setTime("");
        }} required /></div>
        <div>
          <label htmlFor="visit-time">Khung giờ mong muốn</label>
          <select id="visit-time" name="time" value={time} onChange={event => setTime(event.target.value)} disabled={!date || !availableSlots.length} required>
            <option value="">Chọn khung giờ</option>
            {availableSlots.map(slot => <option key={slot} value={slot}>{slot}</option>)}
          </select>
        </div>
      </div>
      {date && !availableSlots.length && <p className="booking-slot-note" role="status">Hôm nay đã hết khung giờ đề nghị. Bạn hãy chọn ngày khác.</p>}
      <label htmlFor="visit-guests">Tổng số khách</label>
      <input id="visit-guests" name="guests" type="number" min="1" defaultValue="1" required />
      <label htmlFor="visit-notes">Ghi chú cho tiệm (không bắt buộc)</label>
      <textarea id="visit-notes" name="notes" rows={3} maxLength={300} placeholder="Ví dụ: một người làm móng, người còn lại gội đầu." />
      <button className="button" type="submit" disabled={hash === null || (Boolean(date) && !availableSlots.length)}>Soạn tin nhắn</button>
      <p className="booking-slot-note">Thông tin được dùng để soạn tin nhắn trên thiết bị. Tharo chỉ nhận khi bạn chủ động gửi qua Messenger.</p>
    </form>
    <p className="booking-status" role="status">{status}</p>
    {message && <div className="booking-message">
      <label htmlFor="visit-message">Tin nhắn để gửi cho Tharo</label>
      <textarea id="visit-message" value={message} readOnly rows={7} />
      <button className="text-link" type="button" onClick={copy}><Copy size={16} /> Sao chép tin nhắn</button>
    </div>}
    <a className="text-link" href={messenger} target="_blank" rel="noopener noreferrer">Mở Messenger <ArrowUpRight size={16} /></a>
  </div>;
}
