export function DataSourcesFooter() {
  return (
    <footer
      id="nguon-du-lieu"
      className="border-t border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-900/70"
    >
      <div className="mx-auto max-w-[1400px] space-y-6 px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-3">
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Nguồn dữ liệu khoa học tham chiếu
            </h2>
            <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              <li>
                <strong>IUPAC &amp; CIAAW (2021):</strong> Cấu trúc bảng tuần hoàn 18 nhóm, 7 chu kỳ, tên gọi chính thức 118 nguyên tố và nguyên tử khối chuẩn.
              </li>
              <li>
                <strong>NIST (Atomic Spectra Database):</strong> Cấu hình electron trạng thái cơ bản của nguyên tử.
              </li>
              <li>
                <strong>Royal Society of Chemistry (RSC) &amp; PubChem:</strong> Hệ thống thông số nguyên tố và thang độ âm điện Pauling.
              </li>
              <li>
                <strong>Cordero et al. (Dalton Trans., 2008):</strong> Bộ số liệu bán kính cộng hóa trị liên kết đơn đồng nhất (pm).
              </li>
              <li>
                <strong>Chương trình GDPT 2018 — Hóa học lớp 10:</strong> Hệ thống quy luật tuần hoàn nhóm A và phân loại oxide/hydroxide chu kỳ 2, 3.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Nguyên tắc kiểm định &amp; chuẩn hóa số liệu
            </h2>
            <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              <li>
                Dữ liệu bán kính chỉ sử dụng <strong>một quy ước duy nhất</strong> (bán kính cộng hóa trị liên kết đơn), không trộn lẫn với bán kính kim loại hay Van der Waals.
              </li>
              <li>
                Giá trị chưa xác định hoặc thiếu số liệu thực nghiệm tin cậy được hiển thị là{' '}
                <span className="font-mono font-semibold">&ldquo;—&rdquo;</span>, tuyệt đối không điền số 0 hoặc tự ước đoán tùy tiện.
              </li>
              <li>
                Phân biệt minh bạch giữa <em>Dữ liệu thực nghiệm</em>, <em>Dữ liệu ước tính</em> và <em>Dự đoán lý thuyết</em> (đối với nguyên tố siêu nặng).
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Thông tin dự án học thuật
            </h2>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Sản phẩm Website Bảng Tuần Hoàn Hóa Học Thông Minh được thiết kế phục vụ tra cứu nhanh, trực quan hóa xu hướng tuần hoàn và hỗ trợ học sinh nắm vững bản chất kiến thức Hóa học lớp 10. Toàn bộ dữ liệu được lưu trữ cục bộ để hoạt động ổn định cả khi không có kết nối mạng.
            </p>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          Bảng Tuần Hoàn Hóa Học Thông Minh · Dữ liệu chuẩn hóa 118 nguyên tố · Hóa học phổ thông lớp 10
        </div>
      </div>
    </footer>
  );
}
