# Tharo Beauty · tharo.vn

Website giới thiệu dịch vụ bằng Next.js App Router và dữ liệu JSON. Bản xuất tĩnh chạy trên hosting tĩnh qua HTTPS, không cần Node.js ở máy chủ, API, cơ sở dữ liệu hay trang quản trị.

## Chạy và xuất bản

Yêu cầu Node.js 20.9 trở lên và npm. Để xem bản build cục bộ bằng lệnh preview, cài thêm Python 3.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Chạy dev hoặc preview tại `http://localhost:3000`. Tải nội dung thư mục `out/` lên hosting sau khi hoàn tất thông tin vận hành. Định tuyến dùng các thư mục có `index.html`, trang lỗi là `404.html`. Tên miền chuẩn, sitemap và robots lấy từ `url` trong JSON.

## Cập nhật nội dung

- `data/site.json` chứa dịch vụ, thông tin liên hệ, câu hỏi thường gặp và dữ liệu đơn vị vận hành.
- `data/policies.json` chứa điều khoản sử dụng, chính sách dữ liệu cá nhân và chính sách dịch vụ.
- Thêm hoặc thay hình trong `public/images/`, cập nhật đường dẫn và mô tả ảnh tương ứng. Build lại sau mỗi lần sửa.

## Hoàn tất trước khi công bố

1. Điền `operator` bằng tên pháp lý, số đăng ký/mã số thuế, cơ quan cấp và ngày cấp theo hồ sơ của tiệm (các trường `name`, `registrationNumber`, `authority`, `issuedDate`). Đối chiếu địa chỉ đăng ký và địa chỉ phục vụ, bổ sung vào phần công khai nếu khác.
2. Xác nhận giờ mở cửa, giá và phụ phí hiện hành, phương thức thanh toán, điều kiện đổi/hủy và hoàn tiền thực tế. Website hiện chuyển khách sang điện thoại hoặc Messenger để hỏi và xác nhận.
3. Xác nhận đơn vị hosting, nơi lưu trữ, nhật ký và thời gian lưu. Rà soát kênh email/Messenger, thời hạn lưu yêu cầu, bên tiếp cận, cách thực hiện quyền dữ liệu và nghĩa vụ liên quan đến chuyển dữ liệu nếu áp dụng. Sửa chính sách theo quy trình thực tế.
4. Rà soát phạm vi thương mại điện tử và nghĩa vụ vận hành theo hoạt động thực tế. Điều 14 Luật Thương mại điện tử quy định thủ tục thông báo cho nền tảng kinh doanh trực tiếp có chức năng đặt hàng trực tuyến. Nếu mở rộng thành quy trình nhận đơn, nhận cọc hoặc giao kết trực tuyến, rà soát lại nghĩa vụ trước khi triển khai. Đối chiếu riêng các yêu cầu công khai thông tin và bảo vệ người tiêu dùng còn áp dụng với mô hình hiện tại.

### Nguồn pháp luật

- [Luật Bảo vệ quyền lợi người tiêu dùng 19/2023/QH15](https://vbpl.moj.gov.vn/bocongthuong/Pages/vbpq-toanvan.aspx?ItemID=161263)
- [Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15](https://vanban.chinhphu.vn/?docid=214590&pageid=27160) và [Nghị định 356/2025/NĐ-CP](https://vanban.chinhphu.vn/?docid=216387&pageid=27160)
- [Luật Thương mại điện tử 122/2025/QH15](https://vanban.chinhphu.vn/?docid=216503&pageid=27160) và [Nghị định 248/2026/NĐ-CP](https://chinhphu.vn/?docid=218747&pageid=27160)

## Hiệu năng khi đưa lên hosting

- Bật Brotli hoặc gzip cho HTML, CSS, JavaScript, SVG, XML và TXT. Lệnh preview Python mặc định phục vụ tệp tĩnh không nén.
- Đặt cache dài với `immutable` cho `/_next/static/` (tên tài nguyên có mã băm). Dùng cache ngắn hơn cho HTML và ảnh trong `/images/` có tên cố định.
- Khi thay ảnh dịch vụ, tạo cùng bộ WebP rộng 400, 640, 800 và 1000 px để khớp với `ServiceImage`.
