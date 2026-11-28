# Bảng Tuần Hoàn Hóa Học Thông Minh (Hóa Học Lớp 10)

Website Bảng Tuần Hoàn 118 nguyên tố hóa học chuẩn IUPAC tích hợp tra cứu chính xác, trực quan hóa 6 chế độ tính chất và phân tích quy luật tuần hoàn phục vụ học tập môn Hóa học lớp 10 (Chương trình GDPT 2018). Toàn bộ dữ liệu được lưu trữ cục bộ để hoạt động ổn định ngay cả khi mất kết nối Internet.

## Tính năng nổi bật

- **Đầy đủ 118 nguyên tố chuẩn IUPAC**: 7 chu kỳ, 18 nhóm (kèm ký hiệu nhóm A/B truyền thống), hai hàng Lanthanide (57–71) và Actinide (89–103) tách riêng có ô liên kết.
- **Tìm kiếm chính xác tuyệt đối**: Tra cứu theo số hiệu nguyên tử (`8`), ký hiệu hóa học (`Na`), tên tiếng Anh (`Oxygen`, `Carbon`, `Chlorine`) hoặc tên tiếng Việt (`Oxi`, `Natri`). Ưu tiên trả về duy nhất một kết quả khi khớp chính xác và mở chi tiết ngay khi nhấn `Enter`.
- **6 chế độ hiển thị tính chất**:
  1. **Tổng quan**: Phân loại 10 nhóm nguyên tố với bộ lọc trực quan.
  2. **Bán kính nguyên tử**: Quy ước đồng nhất bán kính cộng hóa trị liên kết đơn (`pm`, theo Cordero et al., 2008).
  3. **Độ âm điện**: Thang Pauling chuẩn hóa, tách bạch các giá trị chưa xác định (`—`).
  4. **Tính kim loại** và **Tính phi kim**: Phân cấp theo nhóm A, tách biệt kim loại chuyển tiếp, á kim, phi kim và khí hiếm.
  5. **Acid/Base của Oxide & Hydroxide**: Phân loại chính xác hợp chất oxide cao nhất và hydroxide/acid có oxygen tương ứng (chu kỳ 2, 3 và các nguyên tố tiêu biểu lớp 10).
- **Bảng chi tiết nguyên tố & Khám phá quy luật tuần hoàn**: 16 nhóm thông số khoa học, sơ đồ lớp electron Bohr, giải thích vị trí chu kỳ/nhóm và so sánh trực quan chu kỳ 2, 3, nhóm IA, VIIA.
- **Hỗ trợ giao diện Sáng / Tối** và tương thích hoàn chỉnh trên máy tính, máy tính bảng và điện thoại.

## Chạy và kiểm thử cục bộ

```bash
npm install
npm run dev      # Khởi chạy ở http://localhost:3000
npm test         # Chạy kiểm thử đơn vị cho dữ liệu 118 nguyên tố và logic hóa học
npm run lint     # Kiểm tra kiểu TypeScript
npm run build    # Đóng gói bản sản phẩm vào thư mục dist/
```

## Hướng dẫn đưa lên GitHub Pages (GitHub Web)

Dự án đã cấu hình sẵn `base: './'` trong `vite.config.ts` và quy trình CI/CD tự động tại `.github/workflows/deploy.yml`.

1. Tạo một repository mới trên GitHub (ví dụ: `bang-tuan-hoan-hoa-hoc`).
2. Đẩy toàn bộ mã nguồn lên nhánh `main`:

```bash
git init
git add .
git commit -m "Initial commit: Smart Periodic Table"
git branch -M main
git remote add origin https://github.com/<ten-tai-khoan>/<ten-repository>.git
git push -u origin main
```

3. Trên trang GitHub của repository, vào **Settings → Pages**.
4. Ở mục **Build and deployment → Source**, chọn **GitHub Actions**.
5. GitHub Actions sẽ tự động chạy kiểm thử (`npm test`), biên dịch (`npm run build`) và xuất bản trang web tại:
   `https://<ten-tai-khoan>.github.io/<ten-repository>/`

## Nguồn dữ liệu khoa học

- **IUPAC & CIAAW (2021)**: Tên gọi, ký hiệu, cấu trúc 18 nhóm và nguyên tử khối chuẩn.
- **NIST (Atomic Spectra Database)**: Cấu hình electron trạng thái cơ bản.
- **Royal Society of Chemistry (RSC) & PubChem**: Thang độ âm điện Pauling và thuộc tính nguyên tố.
- **Cordero et al. (Dalton Trans., 2008)**: Bán kính cộng hóa trị liên kết đơn (`pm`).
- **Chương trình GDPT 2018 — Môn Hóa học lớp 10**.
