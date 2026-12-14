# TEAMSPIRIT-JP — team-spirit.store

Kho GitHub này đã được tạo để chuẩn bị chuyển website sang tên miền `team-spirit.store`.

## Trạng thái

- Kho hiện chưa có mã nguồn website.
- Chưa bật GitHub Pages và chưa thay đổi DNS tại GoDaddy.
- Hãy đưa mã nguồn website vào nhánh `main` trước khi chuyển DNS.
- GitHub Pages chỉ chạy website tĩnh (HTML, CSS, JavaScript). Backend/API, quản trị, xử lý đơn hàng hoặc dữ liệu động cần được lưu trữ riêng.

## DNS dự kiến tại GoDaddy

Sau khi website đã được xuất bản trên GitHub Pages và đã thêm `team-spirit.store` trong Settings → Pages, cấu hình:

| Loại | Tên | Giá trị |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | thanh324-hash.github.io |

Xóa bản ghi A cũ của `@` (hiện trỏ tới `160.153.0.178`) và sửa CNAME `www` hiện trỏ tới `team-spirit.store`. Giữ nguyên NS, SOA, TXT email/DMARC, các bản ghi MX và các bản ghi dịch vụ khác.

Sau khi DNS cập nhật, bật Enforce HTTPS trong Settings → Pages. Không chuyển DNS trước khi mã nguồn đã chạy đúng ở địa chỉ GitHub Pages.