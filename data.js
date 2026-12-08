/* ============================================================
   data.js – TOÀN BỘ DỮ LIỆU CỦA WEBSITE
   
   QUY TẮC:
   - Mỗi di tích là một khối { ... }, các khối cách nhau bằng dấu phẩy.
   - id: viết thường, không dấu, nối bằng gạch ngang, KHÔNG trùng nhau.
   - coords: [vĩ độ, kinh độ] lấy từ Google Maps
     (chuột phải vào điểm → bấm vào dòng tọa độ để sao chép).
     Phần thập phân dùng DẤU CHẤM (14.76458), KHÔNG dùng dấu phẩy.
   - needsCheck: true  → ghim hiện nét đứt + dòng cảnh báo "tọa độ tạm".
     Khi đã kiểm tra xong, đổi thành false.
   - category: "khoi-nghia" | "can-cu" | "tuong-niem" (xem categories bên dưới).
   - date: chữ hiển thị. sortKey: số NĂMTHÁNGNGÀY (19450311 = 11/3/1945)
     dùng để sắp xếp dòng thời gian; cùng ngày thì thêm .1, .2 để xếp trước/sau.
   - images: danh sách đường dẫn ảnh, đặt ảnh trong thư mục images/sites/
     Ví dụ: ["images/sites/don-ba-to-1.jpg", "images/sites/don-ba-to-2.jpg"]
   - findPrompt: câu đố cho chế độ "Tìm vị trí" (KHÔNG được nhắc tên di tích).
   - detail: phần HTML tự do (đoạn văn, tiêu đề phụ, ảnh, video YouTube).
     Ví dụ:
       detail: `
         <h4>Bối cảnh</h4>
         <p>Đầu năm 1945 ...</p>
         <h4>Video tư liệu</h4>
         <iframe src="https://www.youtube.com/embed/MA_VIDEO" allowfullscreen></iframe>
       `,
     Để trống `` nếu chưa có.
   ============================================================ */

const SITE_DATA = {

  /* Khu vực mặc định của bản đồ */
  region: {
    name: "Ba Tơ, Quảng Ngãi",
    center: [14.775, 108.725],
    zoom: 13
  },

   categories: {
    "khoi-nghia": { label: "Sự kiện khởi nghĩa", color: "#8c1d1d" },
    "can-cu":     { label: "Căn cứ & hậu cần",   color: "#2f7a4f" },
    "tuong-niem": { label: "Di tích tưởng niệm", color: "#d4a531" },
    "chong-my":   { label: "Kháng chiến chống Mỹ", color: "#1f4e9c" },
  },

  /* ============================================================
     DANH SÁCH ĐỊA CHỈ ĐỎ (11 điểm – nhập từ bảng tư liệu của nhóm)
     ============================================================ */
  sites: [
    {
      id: "lo-gach-nuoc-nang",
      name: "Lò Gạch Nước Năng",
      category: "khoi-nghia",
      address: "Xã Ba Tơ, tỉnh Quảng Ngãi",
      coords: [14.76653, 108.73561],
      needsCheck: false,
      date: "Cuối tháng 12/1944",
      sortKey: 19441225,
      summary: "Nơi diễn ra hội nghị thành lập Tỉnh ủy lâm thời Quảng Ngãi vào cuối tháng 12/1944.",
      findPrompt: "Một lò gạch bên con suối, nơi tổ chức Đảng cấp tỉnh được lập lại vào cuối tháng 12/1944.",
      images: ["https://cdn.upanhlaylink.com/i/sDXS47qx.jpg","https://cdn.upanhlaylink.com/i/fgRdTHTl.jpg"],
      detail: `
      <h4>1. Bối cảnh lịch sử</h4>
      <p style="white-space: pre-line;"><b>Đầu những năm 1940</b>, phong trào cách mạng ở Quảng Ngãi liên tiếp bị đàn áp. Nhiều chiến sĩ cộng sản bị thực dân Pháp đưa về giam lỏng tại Căng an trí Ba Tơ .
Tại đây, các đảng viên lập chi bộ qua hai bước :
Đồng chí Nguyễn Đôn cùng hai đồng chí Nguyễn Khoách và Phạm Sanh lập chi bộ. Để tránh sự theo dõi của địch, chi bộ lấy tên là “Ủy ban vận động cách mạng”.
<b>Đầu năm 1942</b>, đồng chí Huỳnh Tấu bị đưa về Ba Tơ. Ông liên lạc với đồng chí Nguyễn Đôn, lập chi bộ gồm 5 đảng viên và làm Bí thư.
Sau đó, hội nghị cán bộ họp tại trại tằm của đồng chí Trần Toại ở Trường An (xã Ba Động). Hội nghị truyền đạt Nghị quyết Trung ương 8 của Đảng, đề ra chương trình hành động và thành lập Tỉnh ủy lâm thời đầu tiên. Đồng chí Huỳnh Tấu làm Bí thư .
</p>
     <h4>2. Thành lập lại Tỉnh ủy lâm thời tại Lò gạch Nước Năng</h4>
     <p style="white-space: pre-line;">Phong trào cách mạng trong tỉnh ngày càng lên cao, đòi hỏi tổ chức Đảng phải lãnh đạo sâu sát hơn. <b>Cuối tháng 12/1944</b>, tại lò gạch bên suối Nước Năng, Tỉnh ủy lâm thời Quảng Ngãi được thành lập lại, gồm 5 đồng chí:
Trương Quang Giao (Bí thư)
Trần Quý Hai
Trần Lương
Phạm Kiệt
Nguyễn Đôn
Các đồng chí được phân công như sau:
Đồng chí Trương Quang Giao đồng thời lãnh đạo Ủy ban Vận động Cứu quốc tỉnh.
Đồng chí Phạm Kiệt phụ trách quân sự.
</p>
     <h4>3. Từ Lò gạch Nước Năng đến thắng lợi của Khởi nghĩa Ba Tơ</h4>
     <p style="white-space: pre-line;"><b>Cuối tháng 12/1944</b>: Tỉnh ủy lâm thời được thành lập lại tại Lò gạch Nước Năng .
<b>Ngày 10/3/1945</b>: Tỉnh ủy lâm thời họp bất thường tại nhà đồng chí Trần Quý Hai, quyết định khởi nghĩa giành chính quyền.
<b>Trưa 11/3/1945</b>: Tỉnh ủy lâm thời họp khẩn tại Chòi canh Suối Loa (xã Ba Động). Cuộc họp quyết định giành chính quyền ở châu lỵ Ba Tơ ngay trong đêm, lập Ban lãnh đạo khởi nghĩa và phân công nhiệm vụ.
<b>Đêm 11/3/1945</b>: quân khởi nghĩa do các đồng chí Phạm Kiệt, Nguyễn Đôn, Nguyễn Khoách chỉ huy, được đông đảo đồng bào Kinh, Thượng hưởng ứng, đã chiếm Nha Kiểm lý và đồn Ba Tơ .
<b>Rạng sáng 12/3/1945</b>: mít tinh lớn tại Sân vận động Ba Tơ. Ủy ban nhân dân cách mạng Ba Tơ ra mắt. Đây là chính quyền cấp huyện đầu tiên của tỉnh Quảng Ngãi và của cả nước trong thời kỳ tiền khởi nghĩa.
<b>Ngày 14/3/1945</b>: Đội du kích Ba Tơ tuyên thệ “Hy sinh vì Tổ quốc” tại Bãi Hang Én. Sau đó, Đội lui về núi Cao Muôn lập căn cứ chiến đấu .
Khởi nghĩa Ba Tơ nổ ra với 28 đội viên du kích . <b>Năm 2010</b>, nhân kỷ niệm 65 năm khởi nghĩa, Đội du kích Ba Tơ được Chủ tịch nước tặng danh hiệu Anh hùng Lực lượng vũ trang nhân dân.
Phong trào Ba Tơ đã đào tạo nên nhiều cán bộ, tướng lĩnh xuất sắc, như :
Bí thư Tỉnh ủy Trương Quang Giao
Thượng tướng Trần Nam Trung (Trần Lương)
Trung tướng Nguyễn Chánh
Trung tướng Nguyễn Đôn
Trung tướng Phạm Kiệt
Trung tướng Trần Quý Hai
Trung tướng Võ Thứ
</p>
     <h4>4. Giá trị pháp lý và công tác bảo tồn</h4>
     <p style="white-space: pre-line;"><b>Ngày 10/7/1980</b>: quần thể các địa điểm về cuộc khởi nghĩa Ba Tơ và Đội du kích Ba Tơ được Bộ Văn hóa Thông tin xếp hạng di tích lịch sử – văn hóa quốc gia theo Quyết định số 92-VHTT/QĐ.
<b>Ngày 25/12/2017</b>: Thủ tướng Chính phủ ban hành Quyết định số 2082/QĐ-TTg, xếp hạng các địa điểm về cuộc khởi nghĩa Ba Tơ là Di tích quốc gia đặc biệt.
<b>Di tích gồm 11 điểm</b>: Khúc sông Liêng, Lò gạch Nước Năng, Nhà đồng chí Trần Quý Hai, Chòi canh Suối Loa, Đồn Ba Tơ, Nha Kiểm lý, Sân vận động Ba Tơ, Bãi Hang Én, Bến Buôn, Chiến khu Nước Lá – Hang Voọt Rệp, Chiến khu Núi Cao Muôn.
Lễ đón nhận Bằng xếp hạng được tổ chức tối 9/3/2018 tại Quảng trường 11-3, Ba Tơ.
<b>Ngày 27/12/2024</b>: Phó Thủ tướng Lê Thành Long ký Quyết định số 1677/QĐ-TTg, phê duyệt nhiệm vụ lập quy hoạch bảo quản, tu bổ, phục hồi di tích giai đoạn 2021–2030, tầm nhìn đến năm 2050.
Di tích gắn với Bảo tàng Khởi nghĩa Ba Tơ. Bảo tàng lưu giữ hơn 400 hình ảnh, tư liệu, hiện vật về cuộc khởi nghĩa và Đội du kích Ba Tơ.
</p>
      `,
      sources: [
  { name: "1. UBND TP Quảng Ngãi – Tài liệu tuyên truyền kỷ niệm 80 năm Khởi nghĩa Ba Tơ", url: "https://phuongnguyennghiem.thanhpho.quangngai.gov.vn/upload/2006988/20250227/TUYEN_TRUYEN_80_NAM_GP_BA_TO_05c93.pdf" },
  { name: "2. Google Maps", url: "https://www.google.com/maps" },
  { name: "3. Báo Dân trí – 70 năm ngày khởi nghĩa Ba Tơ: 28 chiến sĩ và đội du kích anh hùng", url: "https://dantri.com.vn/thoi-su/70-nam-ngay-khoi-nghia-ba-to-28-chien-si-va-doi-du-kich-anh-hung-1426621240.htm" },
  { name: "4. Báo Văn hóa – Đi lên từ truyền thống hào hùng”",url:"https://baovanhoa.vn/doi-song/di-len-tu-truyen-thong-hao-hung-120940.html"},
  {name: "5. Thư viện tỉnh Quảng Ngãi – Trung tướng Phạm Kiệt, từ núi rừng Ba Tơ”",url:"https://thuvientinh.quangngai.gov.vn/trung-tuong-pham-kiet-tu-nui-rung-ba-to"},
  {name: "6. Báo Nhân Dân – Di tích “Địa điểm về cuộc khởi nghĩa Ba Tơ” đón nhận Bằng xếp hạng",url:"https://nhandan.vn/di-tich-lich-su-dia-diem-ve-cuoc-khoi-nghia-ba-to-don-nhan-bang-xep-hang-di-tich-quoc-gia-post318299.html"},
  {name: "7. Báo Nhân Dân – Xếp hạng Di tích quốc gia đặc biệt các địa điểm về cuộc khởi nghĩa Ba Tơ",url: "https://nhandan.vn/xep-hang-di-tich-quoc-gia-dac-biet-cac-dia-diem-ve-cuoc-khoi-nghia-ba-to-post318287.html"},
  {name: "8. Báo Pháp luật Việt Nam – Những “địa chỉ đỏ” trên quê hương cách mạng Quảng Ngãi",url: "https://baophapluat.vn/nhung-dia-chi-do-tren-que-huong-cach-mang-quang-ngai-post400598.html"},
  {name: "9. Báo Văn hóa – Quy hoạch Di tích quốc gia đặc biệt Địa điểm về cuộc khởi nghĩa Ba Tơ",url: "https://baovanhoa.vn/di-san/quy-hoach-di-tich-quoc-gia-dac-biet-dia-diem-ve-cuoc-khoi-nghia-ba-to-thanh-diem-du-lich-tham-quan-ve-nguon-dac-sac-117089.html"},
  {name: "10. Thư viện Pháp luật – Nghị quyết 1677/NQ-UBTVQH15 về sắp xếp đơn vị hành chính cấp xã tỉnh Quảng Ngãi năm 2025",url: "https://thuvienphapluat.vn/hoi-dap-phap-luat/xa-ba-to-tinh-quang-ngai-gom-nhung-xa-nao-hinh-thanh-tu-0172025-138073884.html"},
  {name: "11. Báo Sài Gòn Giải Phóng – Quảng Ngãi đón nhận bằng di tích quốc gia đặc biệt Địa điểm cuộc khởi nghĩa Ba Tơ",url: "https://www.sggp.org.vn/quang-ngai-don-nhan-bang-cong-nhan-di-tich-quoc-gia-dac-biet-dia-diem-cuoc-khoi-nghia-ba-to-post468725.html"},
]
    },
    {
      id: "nha-tran-quy-hai",
      name: "Nhà đồng chí Trần Quý Hai",
      category: "khoi-nghia",
      address: "Xã Ba Tơ, tỉnh Quảng Ngãi",
      coords: [14.7673056, 108.7358889], 
      needsCheck: false,
      date: "10/3/1945",
      sortKey: 19450310,
      summary: "Tỉnh ủy lâm thời Quảng Ngãi tổ chức cuộc họp bất thường vào ngày 10/3/1945 để hạ quyết tâm phát động cuộc Khởi nghĩa Ba Tơ.",
      findPrompt: "Nơi Tỉnh ủy lâm thời Quảng Ngãi họp bất thường ngày 10/3/1945, hạ quyết tâm phát động khởi nghĩa.",
      images: ["https://cdn.upanhlaylink.com/i/dA8KUe2u.jpg","https://cdn.upanhlaylink.com/i/1ijxsbQt.jpg","https://cdn.upanhlaylink.com/i/NuEIALR9.jpg","https://cdn.upanhlaylink.com/i/bQK8aGxT.jpg"],
      detail: `
            <h4>Vị trí</h4>
      <p style="white-space: pre-line;">Nhà đồng chí Trần Quý Hai nằm ở thôn Tài Năng, thị trấn Ba Tơ (nay thuộc xã Ba Tơ, tỉnh Quảng Ngãi), trong khu vực vườn nhà ông Tài.
Đây là một trong 11 điểm của Di tích quốc gia đặc biệt “Địa điểm về cuộc khởi nghĩa Ba Tơ”, được xếp hạng theo <b>Quyết định số 2082/QĐ-TTg ngày 25/12/2017</b> của Thủ tướng Chính phủ.
</p>
      <h4>1. Bối cảnh</h4>
      <p style="white-space: pre-line;"><b>Cuối năm 1940, đầu năm 1941,</b> thực dân Pháp chuyển nhà tù ở Ba Tơ thành Căng an trí để giam giữ tù chính trị đã mãn hạn.
<b>Giữa năm 1944</b>, khi mãn hạn tù, đồng chí Trần Quý Hai (tên khai sinh Bùi Chấn) bị đưa về quản thúc tại đây. <b>Tháng 11/1944</b>, các chiến sĩ cách mạng bị an trí đã dựng ngôi nhà này.
<b>Tháng 12/1944</b>, Tỉnh ủy lâm thời Quảng Ngãi được thành lập tại Lò gạch Nước Năng, do đồng chí Trương Quang Giao làm Bí thư.
</p>
      <h4>2. Diễn biến: Cuộc họp đêm 10/3/1945</h4>
      <p style="white-space: pre-line;"><b>Ngày 9/3/1945</b>, Nhật đảo chính Pháp. Nhận được tin,<b> đêm 10/3/1945</b>, Tỉnh ủy lâm thời Quảng Ngãi triệu tập cuộc họp khẩn cấp tại nhà đồng chí Trần Quý Hai.
Đồng chí Trương Quang Giao chủ trì, cùng dự có các đồng chí Trần Lương, Trần Quý Hai, Phạm Kiệt, Nguyễn Đôn và Nguyễn Khoách.
Hội nghị quyết định giành chính quyền tại châu lỵ Ba Tơ bằng “biện pháp kỳ tập”: bất ngờ nổi dậy cướp đồn Khố Xanh, rồi đánh chiếm Nha Kiểm lý.
</p>
      <h4>3. Kết quả</h4>
      <p style="white-space: pre-line;"><b>Ngày 11/3/1945</b>, khởi nghĩa Ba Tơ nổ ra. Lực lượng khởi nghĩa chiếm Nha Kiểm lý và Đồn Khố Xanh. Bộ máy cai trị của thực dân tan rã, cuộc khởi nghĩa thắng lợi chỉ trong một ngày.
Trên thực tế, Nha Kiểm lý bị đánh chiếm trước, sau đó mới đến đồn Ba Tơ, ngược với thứ tự trong kế hoạch ban đầu.
<b>Ngày 12/3/1945</b>, chính quyền nhân dân cách mạng huyện Ba Tơ được thành lập, cùng với Đội du kích Ba Tơ gồm 28 chiến sĩ.
</p>
      <h4>4. Ý nghĩa</h4>
      <p style="white-space: pre-line;">- <b>Nơi ra quyết định khởi nghĩa</b>: ngôi nhà gắn với hội nghị lịch sử chuẩn bị tổ chức và lực lượng cho cuộc khởi nghĩa Ba Tơ.
- <b>Khởi nghĩa vũ trang từng phần đầu tiên thắng lợi</b>: quyết định tại đây dẫn tới Khởi nghĩa Ba Tơ, cuộc khởi nghĩa vũ trang từng phần đầu tiên trong cả nước do Đảng lãnh đạo và giành thắng lợi.
</p>
      <h4>Hiện trạng</h4>
      <p style="white-space: pre-line;"><b>Tháng 3/2023</b>, UBND tỉnh Quảng Ngãi phê duyệt dự án tu bổ, tôn tạo, chống xuống cấp Di tích quốc gia đặc biệt. Ba hạng mục chính gồm Chòi canh Suối Loa, Bãi Hang Én và Nhà đồng chí Trần Quý Hai, do Sở Văn hóa, Thể thao và Du lịch làm chủ đầu tư.
Tỉnh yêu cầu hoàn thành và đưa vào khai thác <b>trước ngày 1/3/2025</b>.
</p>
      <h4>Về đồng chí Trần Quý Hai</h4>
      <p style="white-space: pre-line;">Ông tên khai sinh là Bùi Chấn, bí danh Võ Văn Khế, sinh ngày 20/5/1913 tại xã Châu Sa, huyện Sơn Tịnh (nay là xã Tịnh Châu, thành phố Quảng Ngãi). Ông từng giữ các chức vụ:
- Bí thư Tỉnh ủy Quảng Ngãi.
- Phó Tổng Tham mưu trưởng Quân đội nhân dân Việt Nam.
- Thứ trưởng Bộ Quốc phòng.
- Trưởng Ban Cơ yếu Trung ương.
Ông được phong Trung tướng năm 1974 và được truy tặng Huân chương Sao Vàng năm 2008.
</p>
<iframe
  width="560"
  height="315"
  src="https://www.youtube.com/embed/ARfc95ZrvzU"
  title="Tôn tạo 03 di tích Khởi nghĩa Ba Tơ | PTQ"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  referrerpolicy="strict-origin-when-cross-origin"
  allowfullscreen>
</iframe>
      `,
     sources: [
  { name: "1. Báo Nhân Dân – “Xếp hạng Di tích quốc gia đặc biệt các địa điểm về cuộc khởi nghĩa Ba Tơ” (9/3/2018)", url: "https://nhandan.vn/xep-hang-di-tich-quoc-gia-dac-biet-cac-dia-diem-ve-cuoc-khoi-nghia-ba-to-post318287.html" },
  { name: "2. Google Maps", url: "https://www.google.com/maps" },
  { name: "3. Thế Giới Tiếp Thị (Dân Việt) – “Quảng Ngãi đốc thúc hoàn thành tu bổ, tôn tạo các hạng mục chính di tích quốc gia đặc biệt” (8/2/2025)", url: "https://thegioitiepthi.danviet.vn/quang-ngai-doc-thuc-hoan-thanh-tu-bo-ton-tao-cac-hang-muc-chinh-di-tich-quoc-gia-dac-biet-d137266.html" },
  { name: "4. Báo Văn hóa – “Đi lên từ truyền thống hào hùng” (12/2/2025)", url: "https://baovanhoa.vn/doi-song/di-len-tu-truyen-thong-hao-hung-120940.html" },
  { name: "5. Thông tấn xã Việt Nam – “80 năm Ngày Khởi nghĩa Ba Tơ: Vang mãi hào khí Ba Tơ” (10/3/2025)", url: "https://nvsk.vnanet.vn/80-nam-ngay-khoi-nghia-ba-to-vang-mai-hao-khi-ba-to-1-163178.vna" },
  { name: "6. Báo Văn hóa – “Quảng Ngãi: Kỷ niệm 110 năm Ngày sinh Trung tướng Trần Quý Hai” (20/5/2023)", url: "https://baovanhoa.vn/doi-song/quang-ngai-ky-niem-110-nam-ngay-sinh-trung-tuong-tran-quy-hai-56675.html" },
  { name: "7. Báo Đắk Lắk – “Thăm Di tích quốc gia đặc biệt Khởi nghĩa Ba Tơ” (2/6/2024)", url: "https://baodaklak.vn/chinh-tri/lich-su-truyen-thong/202406/tham-di-tich-quoc-gia-dac-bietkhoi-nghia-ba-to-5861ce8/" },
    ],    
  },
    
    {
      id: "don-ba-to",
      name: "Đồn Ba Tơ",
      category: "khoi-nghia",
      address: "Xã Ba Tơ, tỉnh Quảng Ngãi",
      coords: [14.76306, 108.73025],  
      needsCheck: false,
      date: "Đêm 11/3/1945",
      sortKey: 19450311.2,
      summary: "Vào đêm 11/3/1945, đội quân khởi nghĩa do Phạm Kiệt, Nguyễn Đôn, Nguyễn Khoách chỉ huy, được sự hưởng ứng của đông đảo đồng bào Kinh, Thượng, đã chiếm đồn Ba Tơ.",
      findPrompt: "Nơi đội quân khởi nghĩa do Phạm Kiệt, Nguyễn Đôn, Nguyễn Khoách chỉ huy tiến chiếm vào đêm 11/3/1945.",
      images: ["https://cdn.upanhlaylink.com/i/J0ByFsS5.jpg","https://cdn.upanhlaylink.com/i/eJXoCRWS.jpg"],
      detail: `
            <h4>Vị trí</h4>
      <p style="white-space: pre-line;">Đồn Ba Tơ, còn gọi là Đồn Khố Xanh, nằm trên địa bàn thị trấn Ba Tơ trước đây, nay thuộc xã Ba Tơ, tỉnh Quảng Ngãi. Phía sau đồn là khúc sông Liêng.
Đồn nằm trong quần thể Di tích quốc gia đặc biệt Địa điểm về cuộc Khởi nghĩa Ba Tơ, cách thành phố Quảng Ngãi khoảng 60 km về phía Tây Nam.
</p>
      <h4>1. Bối cảnh</h4>
      <p style="white-space: pre-line;">Đồn Ba Tơ là nơi đóng quân của đội lính khố xanh do một viên đồn trưởng người Pháp chỉ huy, có nhiệm vụ kiểm soát châu Ba Tơ.
<b>Cuối năm 1940, đầu năm 1941</b>, thực dân Pháp chuyển nhà tù ở Ba Tơ thành Căng an trí nhằm giam giữ các chiến sĩ cách mạng đã mãn hạn tù. Mặc dù bị quản lý và kiểm soát nghiêm ngặt, những người cách mạng vẫn tìm cách hoạt động, tuyên truyền và xây dựng cơ sở cách mạng. Việc tập trung nhiều chiến sĩ cách mạng tại Ba Tơ đã góp phần biến nơi đây thành địa bàn quan trọng của phong trào cách mạng ở Quảng Ngãi.
<b>Tháng 12/1944</b>, Tỉnh ủy lâm thời Quảng Ngãi được thành lập tại khu vực suối Nước Năng, do đồng chí Trương Quang Giao làm Bí thư.
<b>Ngày 9/3/1945</b>, Nhật đảo chính Pháp. Trước tình hình đó, đêm 10/3/1945, Tỉnh ủy lâm thời Quảng Ngãi họp khẩn cấp tại nhà đồng chí Trần Quý Hai và quyết định phát động khởi nghĩa giành chính quyền tại Ba Tơ.
<b>Trưa ngày 11/3/1945</b>, tại chòi canh suối Loa, Tỉnh ủy tiếp tục họp, quyết định giành chính quyền tại châu lỵ Ba Tơ, thành lập Ban lãnh đạo khởi nghĩa gồm các đồng chí Phạm Kiệt, Nguyễn Đôn, Nguyễn Khoách và phân công nhiệm vụ cho từng bộ phận.
</p>
      <h4>2. Diễn biến</h4>
      <p style="white-space: pre-line;"><b>Ngày 11/3/1945</b>, dưới sự chỉ huy của các đồng chí Phạm Kiệt, Nguyễn Đôn và Nguyễn Khoách, lực lượng khởi nghĩa cùng sự hỗ trợ của đồng bào Kinh và đồng bào dân tộc thiểu số đã tiến công, đánh chiếm các cơ quan đầu não của chính quyền thực dân tại châu lỵ Ba Tơ, trong đó có Nha Kiểm lý và Đồn Ba Tơ.
Trước hết, lực lượng khởi nghĩa đánh chiếm Nha Kiểm lý, bắt sống viên kiểm lý Bùi Danh Ngũ, buộc bộ máy nha lại giao nộp vũ khí, thu giữ ấn triện, hồ sơ và tài liệu.
Sau đó, lực lượng tiếp tục tiến công Đồn Ba Tơ. Toàn bộ lính khố xanh trong đồn đã đầu hàng.
Về thời điểm đánh chiếm Đồn Ba Tơ, các nguồn ghi nhận khác nhau: Báo Nhân Dân, Báo Văn hóa và Báo Đắk Lắk ghi sự kiện diễn ra vào <b>đêm 11/3/1945</b>; VietnamPlus và TTXVN ghi chiều 11/3/1945.
</p>
      <h4>3. Kết quả</h4>
      <p style="white-space: pre-line;">Cuộc khởi nghĩa giành thắng lợi, toàn bộ lính khố xanh trong Đồn Ba Tơ đầu hàng. Lực lượng khởi nghĩa bắt giữ 28 lính khố xanh, thu 17 khẩu súng, 50 hòm đạn cùng nhiều quân trang, quân dụng khác.
Du kích địa phương dùng thuyền chở vũ khí và chiến lợi phẩm từ đồn theo khúc sông Liêng về căn cứ. Về thời điểm vận chuyển, các nguồn ghi nhận<b> khác nhau</b>: Báo Nhân Dân (2018) ghi đêm 14/3/1945, chở về căn cứ Cao Muôn; Báo Đắk Lắk ghi đêm 11/3/1945.
Sau thắng lợi, <b>ngày 12/3/1945</b>, chính quyền nhân dân cách mạng huyện Ba Tơ được thành lập, đánh dấu sự tan rã của bộ máy chính quyền thực dân và phong kiến tại địa phương.
Đội du kích Ba Tơ gồm 28 chiến sĩ được thành lập, do đồng chí Phạm Kiệt làm Đội trưởng và đồng chí Nguyễn Đôn làm Chính trị viên. Đội là tiền thân của lực lượng vũ trang Liên khu V.
</p>
      <h4>4. Ý nghĩa</h4>
      <p style="white-space: pre-line;"><b>Cuộc khởi nghĩa vũ trang từng phần đầu tiên giành thắng lợi</b>: Khởi nghĩa Ba Tơ là cuộc khởi nghĩa vũ trang từng phần đầu tiên trong cả nước do Đảng lãnh đạo và giành thắng lợi, tạo dấu mốc quan trọng trong quá trình chuẩn bị cho Tổng khởi nghĩa tháng Tám năm 1945.
<b>Tạo tiền đề cho Cách mạng Tháng Tám</b>: Thắng lợi của cuộc khởi nghĩa mở đường cho Cách mạng Tháng Tám ở Quảng Ngãi và tác động đến phong trào cách mạng các tỉnh Nam Trung Bộ.
<b>Đặt nền móng cho lực lượng vũ trang cách mạng</b>: Sự ra đời của Đội du kích Ba Tơ, tiền thân của lực lượng vũ trang Liên khu V, đánh dấu bước phát triển quan trọng của lực lượng vũ trang cách mạng.
<b>Biểu tượng của sự gắn kết giữa Đảng và quần chúng</b>: Khởi nghĩa Ba Tơ là biểu tượng của sự gắn kết, thống nhất giữa đường lối cách mạng của Đảng với sức mạnh của quần chúng nhân dân.
</p>
      <h4>5. Di tích hiện nay</h4>
      <p style="white-space: pre-line;">Đồn Ba Tơ là một trong 11 địa điểm thuộc Di tích quốc gia đặc biệt "Địa điểm về cuộc khởi nghĩa Ba Tơ", được Thủ tướng Chính phủ xếp hạng theo <b>Quyết định số 2082/QĐ-TTg ngày 25/12/2017</b>.
Trước đó, <b>năm 1980</b>, các địa điểm thuộc quần thể di tích đã được Bộ Văn hóa – Thông tin xếp hạng di tích lịch sử – văn hóa cấp quốc gia theo <b>Quyết định số 92-VHTT/QĐ ngày 10/7/1980</b>.
<b>Từ năm 1985</b>, tượng đài kỷ niệm và Bảo tàng Khởi nghĩa Ba Tơ được xây dựng liền kề với địa điểm trước đây là sân vận động và Đồn Ba Tơ. Đây là nơi lưu giữ, trưng bày nhiều hình ảnh, tư liệu và hiện vật liên quan đến cuộc khởi nghĩa.
<b>Năm 2025</b>, Bảo tàng Khởi nghĩa Ba Tơ hoàn thành khu trưng bày các hiện vật Ban khởi nghĩa thu được khi đánh chiếm Đồn Ba Tơ. Ngày nay, nơi đây là địa chỉ đỏ giáo dục truyền thống yêu nước và là điểm tham quan có giá trị lịch sử, văn hóa của tỉnh Quảng Ngãi.
</p>
      `,
     sources: [
  { name: "1. Thông tấn xã Việt Nam – “80 năm Ngày Khởi nghĩa Ba Tơ: Vang mãi hào khí Ba Tơ” (10/3/2025)", url: "https://nvsk.vnanet.vn/80-nam-ngay-khoi-nghia-ba-to-vang-mai-hao-khi-ba-to-1-163178.vna" },
  { name: "2. Google Maps", url: "https://www.google.com/maps" },
  { name: "3. Báo Nhân Dân – “Xếp hạng Di tích quốc gia đặc biệt các địa điểm về cuộc khởi nghĩa Ba Tơ” (9/3/2018)", url: "https://nhandan.vn/xep-hang-di-tich-quoc-gia-dac-biet-cac-dia-diem-ve-cuoc-khoi-nghia-ba-to-post318287.html" },
  { name: "4. Báo Nhân Dân – “Ba Tơ – Mảnh đất thánh của phong trào cách mạng” (7/3/2025)", url: "https://special.nhandan.vn/Ba_To_manh_dat_cua_phong_trao_cach_mang/index.html" },
  { name: "5. Báo Sài Gòn Giải Phóng – “Quảng Ngãi đón nhận bằng công nhận di tích quốc gia đặc biệt địa điểm cuộc khởi nghĩa Ba Tơ” (9/3/2018)", url: "https://www.sggp.org.vn/quang-ngai-don-nhan-bang-cong-nhan-di-tich-quoc-gia-dac-biet-dia-diem-cuoc-khoi-nghia-ba-to-post468725.html" },
  { name: "6. Báo Đắk Lắk – “Thăm Di tích quốc gia đặc biệt Khởi nghĩa Ba Tơ” (2/6/2024)", url: "https://baodaklak.vn/chinh-tri/lich-su-truyen-thong/202406/tham-di-tich-quoc-gia-dac-bietkhoi-nghia-ba-to-5861ce8/" },
  { name: "7. Du lịch Quảng Ngãi – “Quần thể di tích cuộc khởi nghĩa Ba Tơ”", url: "https://dulichquangngai.vn/diem-du-lich/quan-the-di-tich-cuoc-khoi-nghia-ba-to-54.html" },
  { name: "8. Báo Văn hóa – “Đi lên từ truyền thống hào hùng” (12/2/2025)", url: "https://baovanhoa.vn/di-len-tu-truyen-thong-hao-hung-120940.html" },
  { name: "9. Sự kiện và Nhân chứng (Báo Quân đội nhân dân) – “Về nơi ra đời Đội du kích Ba Tơ”", url: "https://sknc.qdnd.vn/dia-chi-do/ve-noi-ra-doi-doi-du-kich-ba-to-503921" },
  { name: "10. VietnamPlus – “Phát huy truyền thống anh hùng cách mạng của Đội du kích Ba Tơ” (20/12/2014)", url: "https://www.vietnamplus.vn/phat-huy-truyen-thong-anh-hung-cach-mang-cua-doi-du-kich-ba-to-post297741.vnp" },
  { name: "11. Báo Điện tử Chính phủ – “Di tích khởi nghĩa Ba Tơ là di tích quốc gia đặc biệt”", url: "https://baochinhphu.vn/di-tich-khoi-nghia-ba-to-la-di-tich-quoc-gia-dac-biet-102235685.htm" },
  { name: "12. Báo Văn hóa – “Quy hoạch Di tích quốc gia đặc biệt Địa điểm về cuộc khởi nghĩa Ba Tơ thành điểm du lịch tham quan về nguồn đặc sắc” (27/12/2024)", url: "https://baovanhoa.vn/quy-hoach-di-tich-quoc-gia-dac-biet-dia-diem-ve-cuoc-khoi-nghia-ba-to-thanh-diem-du-lich-tham-quan-ve-nguon-dac-sac-117089.html" },
  { name: "13. Báo Sài Gòn Giải Phóng – “Kỷ niệm 50 năm ngày Giải phóng Ba Tơ (Quảng Ngãi)” (10/2022)", url: "https://www.sggp.org.vn/ky-niem-50-nam-ngay-giai-phong-ba-to-quang-ngai-post656782.html" },
  { name: "14. Báo Văn hóa – “Bảo tàng Khởi nghĩa Ba Tơ đón khách trở lại từ ngày 8.3” (6/3/2025)", url: "https://baovanhoa.vn/bao-tang-khoi-nghia-ba-to-don-khach-tro-lai-tu-ngay-83-122998.html" },
],  
    },
    {
      id: "nha-kiem-ly",
      name: "Nha Kiểm Lý",
      category: "khoi-nghia",
      address: "Gần Đồn Ba Tơ và bờ sông Liêng, xã Ba Tơ, tỉnh Quảng Ngãi",
      coords: [14.763583, 108.732333],  
      needsCheck: false,
      date: "Đêm 11/3/1945",
      sortKey: 19450311.1,
      summary: "Nha Kiểm Lý (thị trấn Ba Tơ ngày nay) là nơi vào đêm 11/3/1945 các lực lượng nổi dậy bắt tên kiểm lý Bùi Danh Ngũ, thu toàn bộ hồ sơ, tài liệu, vũ khí.",
      findPrompt: "Nơi lực lượng nổi dậy bắt tên kiểm lý Bùi Danh Ngũ, thu toàn bộ hồ sơ, tài liệu, vũ khí đêm 11/3/1945.",
      images: ["https://cdn.upanhlaylink.com/i/jDB3ZB2a.jpg","https://cdn.upanhlaylink.com/i/mI0rUObG.jpg"],
      detail: `
            <h4>1. Vị trí</h4>
      <p style="white-space: pre-line;">Nha Kiểm lý nằm ở trung tâm châu lỵ Ba Tơ xưa, nay thuộc xã Ba Tơ, tỉnh Quảng Ngãi. <b>Trước năm 1945</b>, đây là cơ quan cai trị của chính quyền thực dân – phong kiến tại châu Ba Tơ.
Hiện nay, Nha Kiểm lý là một trong 11 địa điểm thuộc Di tích quốc gia đặc biệt "Địa điểm về cuộc khởi nghĩa Ba Tơ". Di tích được xếp hạng theo <b>Quyết định số 2082/QĐ-TTg ngày 25/12/2017</b> của Thủ tướng Chính phủ.
</p>
      <h4>2. Bối cảnh lịch sử</h4>
      <p style="white-space: pre-line;">- <b>Cơ quan cai trị</b>: Nha Kiểm lý là nơi làm việc của viên kiểm lý, người đứng đầu bộ máy cai trị ở châu Ba Tơ.
- <b>Thời cơ</b>: Đêm 9/3/1945, Nhật đảo chính Pháp trên toàn Đông Dương. Bộ máy cai trị ở Ba Tơ rơi vào hoang mang, rệu rã.
- <b>Quyết định khởi nghĩa</b>: Tối 10/3/1945, Tỉnh ủy lâm thời Quảng Ngãi nhận được tin Nhật đảo chính và họp ngay. Trưa 11/3/1945, tại chòi canh Suối Loa, Tỉnh ủy quyết định giành chính quyền ở châu lỵ Ba Tơ ngay trong đêm, đồng thời thành lập Ban lãnh đạo khởi nghĩa. Dù chưa nhận được chỉ thị của Trung ương, Tỉnh ủy lâm thời và Chi bộ "Căng an trí" Ba Tơ đã chủ động nắm bắt thời cơ, lãnh đạo khởi nghĩa.
</p>
      <h4>3. Diễn biến tại Nha Kiểm lý</h4>
      <p style="white-space: pre-line;">- <b>Đánh chiếm</b>: Đêm 11/3/1945, lực lượng khởi nghĩa gồm 17 đồng chí cùng đông đảo quần chúng người Kinh và đồng bào Hrê tiến vào Nha Kiểm lý.
- <b>Khống chế bộ máy cai trị</b>: Quân khởi nghĩa bắt sống viên kiểm lý Bùi Danh Ngũ cùng các nha lại, tịch thu toàn bộ vũ khí, hồ sơ, tài liệu và con dấu. Chính quyền cũ ở châu lỵ nhanh chóng tan rã.
- <b>Tiến sang đồn Ba Tơ</b>: Quân khởi nghĩa chia ba cánh bao vây đồn Khố Xanh, vừa bắn chỉ thiên vừa kêu gọi đầu hàng. Cơ sở cách mạng bên trong thuyết phục binh lính, quần chúng bên ngoài hô khẩu hiệu. Khi cổng đồn mở, quân khởi nghĩa vào thu súng đạn, hạ cờ tam tài và kéo cờ đỏ sao vàng.
</p>
      <h4>4. Kết quả</h4>
      <p style="white-space: pre-line;">- <b>Chính quyền cũ bị xóa bỏ</b>: Toàn bộ bộ máy cai trị ở châu lỵ Ba Tơ, gồm Nha Kiểm lý và đồn Khố Xanh, bị đập tan.
- <b>Chính quyền mới ra đời</b>: Rạng sáng 12/3/1945, mít tinh lớn diễn ra trước đồn Ba Tơ. Đồng chí Nguyễn Đôn đọc tuyên cáo và Ủy ban nhân dân cách mạng Ba Tơ ra mắt đồng bào.
- <b>Đội du kích Ba Tơ thành lập</b>: Đội gồm 28 đồng chí, do đồng chí Phạm Kiệt làm Đội trưởng và đồng chí Nguyễn Đôn làm Chính trị viên. Đây là đội vũ trang tập trung đầu tiên của Đảng ở tỉnh Quảng Ngãi và Nam Trung Bộ.
</p>
      <h4>5. Ý nghĩa lịch sử</h4>
      <p style="white-space: pre-line;"><b>Phát súng mở đầu</b>: Việc đánh chiếm Nha Kiểm lý và đồn Ba Tơ đưa cuộc khởi nghĩa Ba Tơ đến thắng lợi. Đây là phát súng báo hiệu đầu tiên cho cao trào tiền khởi nghĩa năm 1945, không chỉ của tỉnh Quảng Ngãi mà của cả Nam Trung Bộ.
- <b>Tiền đề cho Cách mạng Tháng Tám</b>: Thắng lợi chứng minh chủ trương của Hội nghị Trung ương 8 là đúng đắn. Cuộc khởi nghĩa xây dựng được lực lượng nòng cốt là Đội du kích Ba Tơ. Ngày 14/8/1945, Đội du kích Ba Tơ tiến về thị xã Quảng Ngãi, cùng nhân dân khởi nghĩa giành chính quyền.
- <b>Giá trị giáo dục</b>: Là một điểm của Di tích quốc gia đặc biệt, Nha Kiểm lý là địa chỉ giáo dục truyền thống yêu nước và tinh thần đoàn kết Kinh – Thượng cho các thế hệ sau.
</p>
     
      `,
     sources: [
  { name: "1. Thủ tướng Chính phủ – Quyết định số 2082/QĐ-TTg ngày 25/12/2017 về việc xếp hạng di tích quốc gia đặc biệt", url: "https://thuvienphapluat.vn/van-ban/Van-hoa-Xa-hoi/Quyet-dinh-2082-QD-TTg-2017-Xep-hang-di-tich-quoc-gia-dac-biet-683294.aspx" },
  { name: "2. Google Maps", url: "https://www.google.com/maps" },
  { name: "3. Báo Sài Gòn Giải Phóng – “Quảng Ngãi đón nhận bằng công nhận di tích quốc gia đặc biệt địa điểm cuộc khởi nghĩa Ba Tơ”", url: "https://www.sggp.org.vn/quang-ngai-don-nhan-bang-cong-nhan-di-tich-quoc-gia-dac-biet-dia-diem-cuoc-khoi-nghia-ba-to-post468725.html" },
  { name: "4. Báo Nhân Dân – “Ba Tơ – Mảnh đất thánh của phong trào cách mạng”", url: "https://special.nhandan.vn/Ba_To_manh_dat_cua_phong_trao_cach_mang/index.html" },
  { name: "5. Báo Pháp luật Việt Nam – “Khởi nghĩa Ba Tơ – Giá trị lịch sử và bài học kinh nghiệm” (11/3/2025)", url: "https://baophapluat.vn/khoi-nghia-ba-to-gia-tri-lich-su-va-bai-hoc-kinh-nghiem-post542056.html" },
  { name: "6. Báo Pháp luật Việt Nam – “Những địa chỉ đỏ trên quê hương Cách mạng Quảng Ngãi”", url: "https://baophapluat.vn/nhung-dia-chi-do-tren-que-huong-cach-mang-quang-ngai-post400598.html" },
  { name: "7. Báo Sài Gòn Giải Phóng – “Triển lãm chuyên đề lịch sử về Khởi nghĩa Ba Tơ” (3/2025)", url: "https://www.sggp.org.vn/trien-lam-chuyen-de-lich-su-ve-khoi-nghia-ba-to-post785341.html" },
  { name: "8. Báo Sài Gòn Giải Phóng – “Kỷ niệm 80 năm Ngày Khởi nghĩa Ba Tơ và 50 năm Ngày Giải phóng tỉnh Quảng Ngãi”", url: "https://www.sggp.org.vn/ky-niem-80-nam-ngay-khoi-nghia-ba-to-va-50-nam-ngay-giai-phong-tinh-quang-ngai-post785715.html" },
   ],   
 },
    {
      id:"san-van-dong",
      name: "Sân vận động Ba Tơ",
      category: "khoi-nghia",
      address: "Xã Ba Tơ, tỉnh Quảng Ngãi",
      coords: [14.75942, 108.73332],
      needsCheck: false,
      date: "Sáng 12/3/1945",
      sortKey: 19450312,
      summary: "Sáng ngày 12/3/1945, một cuộc mít tinh lớn được tổ chức tại sân vận động Ba Tơ, tuyên bố thành lập chính quyền cách mạng.",
      findPrompt: "Nơi tổ chức cuộc mít tinh lớn sáng 12/3/1945, tuyên bố thành lập chính quyền cách mạng.",
      images: ["https://cdn.upanhlaylink.com/i/EEbbKPTN.jpg","https://cdn.upanhlaylink.com/i/XNbJRL4c.jpg"],
      detail: `
            <h4>1. Vị trí</h4>
      <p style="white-space: pre-line;">Sân vận động Ba Tơ nằm trên đường 30/10, xã Ba Tơ, tỉnh Quảng Ngãi. Trước đây, khu vực này thuộc thị trấn Ba Tơ, huyện Ba Tơ, cách trung tâm tỉnh Quảng Ngãi khoảng 60 km về phía Tây Nam.
Thời Pháp thuộc, đây là khu vực châu lỵ Ba Tơ.
</p>
      <h4>2. Bối cảnh lịch sử</h4>
      <p style="white-space: pre-line;">- <b>Căng an trí Ba Tơ</b>: Thực dân Pháp lập Căng an trí Ba Tơ để quản thúc các chiến sĩ cách mạng. Dù bị kiểm soát gắt gao, các chiến sĩ vẫn bí mật hoạt động. Đầu năm 1942, chi bộ Đảng trong Căng an trí được thành lập, gồm 5 đảng viên, đồng chí Huỳnh Tấu làm Bí thư.
- <b>Thời cơ khởi nghĩa</b>: Đêm 9/3/1945, Nhật đảo chính Pháp trên toàn Đông Dương. Tối 10/3/1945, Tỉnh ủy lâm thời Quảng Ngãi nhận được tin và họp khẩn. Trưa 11/3/1945, tại chòi canh Suối Loa, Tỉnh ủy quyết định giành chính quyền ở châu lỵ Ba Tơ ngay trong đêm.
</p>
      <h4>3. Diễn biến</h4>
      <p style="white-space: pre-line;">- <b>Đêm 11/3/1945</b>: Lực lượng khởi nghĩa do các đồng chí Phạm Kiệt, Nguyễn Đôn, Nguyễn Khoách chỉ huy, được đông đảo đồng bào Kinh và Hrê hưởng ứng, chiếm Nha Kiểm lý rồi bao vây đồn Ba Tơ. Cơ sở cách mạng bên trong đồn vận động binh lính, cổng đồn được mở. Quân khởi nghĩa vào thu súng đạn, hạ cờ tam tài và kéo cờ đỏ sao vàng.
- <b>Cuộc mít tinh tại sân vận động</b>: Hàng nghìn đồng bào Kinh – Thượng tập trung tại Sân vận động Ba Tơ dự cuộc mít tinh lớn. Cuộc mít tinh do đồng chí Phạm Kiệt chủ trì, mọi người cùng thề quyết tâm bảo vệ thành quả cách mạng. (Báo Văn hóa ghi cuộc mít tinh diễn ra đêm 11/3/1945, một số nguồn khác ghi sáng 12/3/1945.)
</p>
      <h4>4. Kết quả</h4>
      <p style="white-space: pre-line;">- <b>Chính quyền cách mạng ra đời</b>: Rạng sáng 12/3/1945, Ủy ban nhân dân cách mạng Ba Tơ ra mắt đồng bào. Đây là chính quyền cách mạng cấp huyện đầu tiên ở Quảng Ngãi.
- <b>Đội du kích Ba Tơ thành lập</b>: Sáng 12/3/1945, Đội du kích Ba Tơ ra đời với 28 đồng chí và 24 khẩu súng. Đồng chí Phạm Kiệt làm Đội trưởng, đồng chí Nguyễn Đôn làm Chính trị viên. Đây là đội du kích đầu tiên do Đảng thành lập ở Nam Trung Bộ.
-<b> Lễ tuyên thệ tại Bãi Hang Én</b>: Sự kiện này khác với buổi ra mắt tại sân vận động. Chiều 14/3/1945, sau khi rời châu lỵ lên căn cứ, Đội du kích làm lễ tuyên thệ "Hy sinh vì Tổ quốc" tại Bãi Hang Én.
- <b>Lực lượng lớn mạnh nhanh chóng</b>: Từ 28 chiến sĩ ban đầu, Đội du kích phát triển lên hàng nghìn đội viên. Đội trở thành lực lượng nòng cốt trong Tổng khởi nghĩa tháng 8/1945 ở Quảng Ngãi và là tiền thân của lực lượng vũ trang Quân khu 5.
</p>
      <h4>5. Ý nghĩa và giá trị di tích</h4>
      <p style="white-space: pre-line;">- <b>Ý nghĩa lịch sử</b>: Sân vận động Ba Tơ ghi dấu sự ra mắt của chính quyền cách mạng và Đội du kích Ba Tơ. Thắng lợi của cuộc khởi nghĩa cổ vũ mạnh mẽ phong trào cách mạng ở Quảng Ngãi và Nam Trung Bộ, góp phần chuẩn bị cho Tổng khởi nghĩa tháng Tám năm 1945.
- <b>Giá trị giáo dục</b>: Đây là địa chỉ đỏ giáo dục truyền thống yêu nước và tinh thần đoàn kết Kinh – Hrê cho thế hệ trẻ.
- <b>Xếp hạng di tích</b>: Ngày 25/12/2017, Thủ tướng Chính phủ ban hành Quyết định số 2082/QĐ-TTg (đợt 8). Theo quyết định này, Sân vận động Ba Tơ là một trong 11 địa điểm thuộc Di tích quốc gia đặc biệt "Địa điểm về cuộc khởi nghĩa Ba Tơ".
</p>
      `,
     sources: [
  { name: "1. Báo Văn hóa – “Quy hoạch Di tích quốc gia đặc biệt Địa điểm về cuộc khởi nghĩa Ba Tơ thành điểm du lịch tham quan về nguồn đặc sắc” (27/12/2024)", url: "https://baovanhoa.vn/di-san/quy-hoach-di-tich-quoc-gia-dac-biet-dia-diem-ve-cuoc-khoi-nghia-ba-to-thanh-diem-du-lich-tham-quan-ve-nguon-dac-sac-117089.html" },
  { name: "2. Google Maps", url: "https://www.google.com/maps" },
  { name: "3. Báo Nhân Dân – “Đội du kích Ba Tơ ngày ấy...”", url: "https://nhandan.vn/doi-du-kich-ba-to-ngay-ay-post218986.html" },
  { name: "4. Báo Pháp luật Việt Nam – “Khởi nghĩa Ba Tơ – Giá trị lịch sử và bài học kinh nghiệm” (11/3/2025)", url: "https://baophapluat.vn/khoi-nghia-ba-to-gia-tri-lich-su-va-bai-hoc-kinh-nghiem-post542056.html" },
  { name: "5. Báo Pháp luật Việt Nam – “Những địa chỉ đỏ trên quê hương Cách mạng Quảng Ngãi”", url: "https://baophapluat.vn/nhung-dia-chi-do-tren-que-huong-cach-mang-quang-ngai-post400598.html" },
  { name: "6. Báo Đắk Lắk – “Thăm Di tích quốc gia đặc biệt Khởi nghĩa Ba Tơ” (2/6/2024)", url: "https://baodaklak.vn/chinh-tri/lich-su-truyen-thong/202406/tham-di-tich-quoc-gia-dac-bietkhoi-nghia-ba-to-5861ce8/" },
  { name: "7. Báo Sài Gòn Giải Phóng – “Quảng Ngãi đón nhận bằng công nhận di tích quốc gia đặc biệt địa điểm cuộc khởi nghĩa Ba Tơ” (9/3/2018)", url: "https://www.sggp.org.vn/quang-ngai-don-nhan-bang-cong-nhan-di-tich-quoc-gia-dac-biet-dia-diem-cuoc-khoi-nghia-ba-to-post468725.html" },
],
    },
    {
      id: "song-lieng",
      name: "Sông Liêng",
      category: "can-cu",
      address: "Xã Ba Tơ, tỉnh Quảng Ngãi",
      coords: [14.75955, 108.72851],
      needsCheck: false,
      date: "Tháng 3/1945",
      sortKey: 19450312.5,
      summary: "Khúc sông Liêng phía sau đồn Ba Tơ là nơi các chiến sĩ cách mạng in ấn truyền đơn, tài liệu chương trình Mặt trận Việt Minh, lời hiệu triệu của lãnh tụ Nguyễn Ái Quốc để tuyên truyền, vận động cách mạng.",
      findPrompt: "Khúc sông phía sau đồn, nơi các chiến sĩ cách mạng in ấn truyền đơn, tài liệu của Mặt trận Việt Minh.",
      images: ["https://cdn.upanhlaylink.com/i/mfGJeDL6.jpeg","https://cdn.upanhlaylink.com/i/Hu4X1q4A.jpeg"],
      detail: `       
<h4>1. Vị trí</h4>
<p style="white-space: pre-line;">Khúc sông Liêng nằm trên địa bàn xã Ba Tơ, tỉnh Quảng Ngãi. Sông Liêng dài khoảng 30 km. Xã Ba Tơ được thành lập từ <b>ngày 1/7/2025</b> trên cơ sở thị trấn Ba Tơ, xã Ba Cung và xã Ba Bích, theo <b>Nghị quyết số 1677/NQ-UBTVQH15</b> của Ủy ban Thường vụ Quốc hội.
Sông Liêng chảy qua khu vực châu lỵ Ba Tơ xưa, nơi diễn ra cuộc Khởi nghĩa Ba Tơ năm 1945.
Hiện nay, Khúc sông Liêng là một trong 11 địa điểm thuộc Di tích quốc gia đặc biệt "Địa điểm về cuộc khởi nghĩa Ba Tơ". Di tích được xếp hạng theo <b>Quyết định số 2082/QĐ-TTg ngày 25/12/2017</b> của Thủ tướng Chính phủ.</p>
<h4>2. Bối cảnh lịch sử</h4>
<p style="white-space: pre-line;"><b>Từ cuối năm 1940 đến đầu năm 1941</b>, thực dân Pháp biến nhà lao Ba Tơ thành Căng an trí, nơi quản thúc các chiến sĩ cách mạng đã mãn hạn tù. Tại đây, các chiến sĩ vẫn bí mật gây dựng tổ chức. <b>Đầu năm 1942</b>, chi bộ Đảng trong Căng an trí được thành lập.
Trong thời kỳ chuẩn bị lực lượng, sông Liêng gắn với hoạt động tuyên truyền của cách mạng. Theo Đề cương tuyên truyền của tỉnh Quảng Ngãi, cách mạng đã sử dụng một cơ quan ấn loát (in ấn) lưu động trên sông Liêng.</p>

<h4>3. Sự kiện gắn với Khúc sông Liêng</h4>
<p style="white-space: pre-line;">- <b>Hoạt động ấn loát</b>: Cơ quan ấn loát lưu động trên sông Liêng phục vụ công tác tuyên truyền, vận động quần chúng của tổ chức cách mạng.
- <b>Sau khởi nghĩa</b>: Ngày 11/3/1945, Khởi nghĩa Ba Tơ thắng lợi. Sáng 12/3/1945, Đội du kích Ba Tơ ra đời. Chiều 14/3/1945, Đội du kích vượt sang phía bắc sông Liêng để hành quân lên căn cứ như kế hoạch đã định. Đến Bãi Hang Én, đội dừng lại làm lễ tuyên thệ dưới cờ, thề "Hy sinh vì Tổ quốc".</p>
<h4>4. Ý nghĩa lịch sử</h4>
<p style="white-space: pre-line;">- <b>Chứng tích của thời kỳ chuẩn bị khởi nghĩa</b>: Khúc sông Liêng gắn với hoạt động tuyên truyền bí mật của cách mạng trong vòng kiểm soát của kẻ thù.
- <b>Nơi bắt đầu chặng đường lên căn cứ</b>: Đây là nơi Đội du kích Ba Tơ vượt sông để lên căn cứ, ngay trước lễ tuyên thệ tại Bãi Hang Én.
- <b>Giá trị di sản</b>: Là một trong 11 địa điểm của Di tích quốc gia đặc biệt, Khúc sông Liêng góp phần giáo dục truyền thống cách mạng cho thế hệ hôm nay.</p>
      `,
      sources: [
  { name: "1. Báo Sài Gòn Giải Phóng – “Quảng Ngãi đón nhận bằng công nhận di tích quốc gia đặc biệt địa điểm cuộc khởi nghĩa Ba Tơ”", url: "https://www.sggp.org.vn/quang-ngai-don-nhan-bang-cong-nhan-di-tich-quoc-gia-dac-biet-dia-diem-cuoc-khoi-nghia-ba-to-post468725.html" },
  { name: "2. Google Maps", url: "https://www.google.com/maps" },
  { name: "3. Thủ tướng Chính phủ – Quyết định số 2082/QĐ-TTg ngày 25/12/2017 về việc xếp hạng di tích quốc gia đặc biệt", url: "https://thuvienphapluat.vn/van-ban/Van-hoa-Xa-hoi/Quyet-dinh-2082-QD-TTg-2017-Xep-hang-di-tich-quoc-gia-dac-biet-683294.aspx" },
  { name: "4. Báo Sài Gòn Giải Phóng – “Chi tiết 96 xã, phường, đặc khu của tỉnh Quảng Ngãi từ 1/7/2025”", url: "https://www.sggp.org.vn/chi-tiet-96-xa-phuong-dac-khu-cua-tinh-quang-ngai-tu-1-7-2025-post802095.html" },
  { name: "5. Báo Nhân Dân – “Đội du kích Ba Tơ ngày ấy...”", url: "https://nhandan.vn/doi-du-kich-ba-to-ngay-ay-post218986.html" },
  { name: "6. Báo Nhân Dân – “Sừng sững Cao Muôn”", url: "https://nhandan.vn/sung-sung-cao-muon-post863301.html" },
   ],
    },
    {
      id: "bai-hang-en",
      name: "Bãi Hang Én",
      category: "khoi-nghia",
      address: "Xã Ba Tơ, tỉnh Quảng Ngãi",
      coords: [14.76775, 108.72936],   
      needsCheck: false,
      date: "Khuya 14/3/1945",
      sortKey: 19450314,
      summary: "Bãi Hang Én là nơi đội Du kích Ba Tơ, trên đường hành quân về núi Cao Muôn xây dựng căn cứ, dừng chân vào khuya 14/3/1945 và tổ chức tuyên thệ \"Hy sinh vì Tổ quốc!\", thề làm tròn 3 nhiệm vụ: ra sức vận động nhân dân tham gia cách mạng, xây dựng chiến khu kháng Nhật cứu nước; không ngừng củng cố và phát triển lực lượng vũ trang cách mạng; sẵn sàng hoàn thành mọi nhiệm vụ chiến đấu khi có lệnh.",
      findPrompt: "Nơi đội du kích Ba Tơ dừng chân khuya 14/3/1945 và tuyên thệ \"Hy sinh vì Tổ quốc!\".",
      images: ["https://cdn.upanhlaylink.com/i/DW0oUlkg.jpg","https://cdn.upanhlaylink.com/i/lGpEOvHk.jpg"],
      detail: `
            <h4>Vị trí</h4>
      <p style="white-space: pre-line;">Bãi Hang Én nằm ở tổ dân phố Bắc Hoàn Đồn, thị trấn Ba Tơ, nay thuộc xã Ba Tơ, tỉnh Quảng Ngãi. Đây là một trong 11 địa điểm thuộc Di tích quốc gia đặc biệt “Địa điểm về cuộc khởi nghĩa Ba Tơ”.
11 địa điểm gồm: Khúc sông Liêng, Lò gạch Nước Năng, Nhà đồng chí Trần Quý Hai, Chòi canh suối Loa, Đồn Ba Tơ, Nha Kiểm lý, Sân vận động Ba Tơ, Bãi Hang Én, Bến Buôn, Chiến khu Nước Lá – hang Voọt Rệp và Chiến khu Cao Muôn.
Di tích được Thủ tướng Chính phủ xếp hạng di tích quốc gia đặc biệt theo <b>Quyết định số 2082/QĐ-TTg ngày 25/12/2017</b>.
</p>
      <h4>1. Bối cảnh</h4>
      <p style="white-space: pre-line;"><b>Ngày 9/3/1945</b>, Nhật đảo chính Pháp. Đêm 10/3/1945, Tỉnh ủy lâm thời Quảng Ngãi họp và quyết định khởi nghĩa ngay.
<b>Ngày 11/3/1945</b>, lực lượng khởi nghĩa chiếm Nha Kiểm lý và Đồn Khố Xanh, bộ máy cai trị của thực dân ở Ba Tơ sụp đổ. Cuộc khởi nghĩa thắng lợi chỉ trong một ngày.
<b>Sáng 12/3/1945</b>, tại cuộc mít tinh ở sân vận động Ba Tơ, Đội du kích Ba Tơ chính thức ra mắt cùng Ủy ban nhân dân cách mạng lâm thời. Đội có 28 chiến sĩ, do Phạm Kiệt làm Đội trưởng và Nguyễn Đôn làm Chính trị viên.
</p>
      <h4>2. Diễn biến: Lễ tuyên thệ (khuya 14/3/1945)</h4>
      <p style="white-space: pre-line;"><b>Khuya ngày 14/3/1945</b>, tại Bãi Hang Én, Đội du kích Ba Tơ tổ chức lễ tuyên thệ. Đội có 28 thành viên, do các đồng chí Phạm Kiệt và Nguyễn Đôn chỉ huy.
Chính trị viên Nguyễn Đôn thay mặt Ban chỉ huy đọc lời tuyên bố. Ông kêu gọi đồng đội: “Các đồng chí hãy nhìn lấy núi cao, sông rộng, thác chảy bên chân ta.”
Toàn đội tuyên thệ “Hy sinh vì Tổ quốc”. Sau lễ, đội dùng lời thề này thay cho lời chào khi gặp nhau.
</p>
      <h4>3. Kết quả</h4>
      <p style="white-space: pre-line;">Sau lễ tuyên thệ, Đội du kích Ba Tơ lùi về vùng Cơ Nhất thuộc núi Cao Muôn (xã Ba Vinh) để xây dựng chiến khu. Đến tháng 5/1945, đội chia thành hai đại đội:
- Đại đội Phan Đình Phùng xây dựng chiến khu ở Vĩnh Sơn (Sơn Tịnh).
- Đại đội Hoàng Hoa Thám xây dựng chiến khu ở núi Lớn (Mộ Đức).
Từ căn cứ núi Cao Muôn, đội tích cực tập luyện rồi tiến về đồng bằng, trở thành lực lượng nòng cốt của <b>cuộc khởi nghĩa tháng 8/1945 ở Quảng Ngãi</b>.
</p>
      <h4>4. Ý nghĩa</h4>
      <p style="white-space: pre-line;">- <b>Động lực cho cuộc đấu tranh</b>: lời thề “Hy sinh vì Tổ quốc” tại Bãi Hang Én trở thành động lực cho cán bộ, chiến sĩ và nhân dân Quảng Ngãi trong cuộc đấu tranh giải phóng dân tộc.
- <b>Nòng cốt của Cách mạng Tháng Tám ở Quảng Ngãi</b>: đội du kích tuyên thệ tại Bãi Hang Én là lực lượng nòng cốt giành chính quyền ở địa phương. Thắng lợi của Khởi nghĩa Ba Tơ mở đường cho Cách mạng Tháng Tám ở Quảng Ngãi và tác động đến phong trào cách mạng khắp Nam Trung Bộ.
- <b>Tiền thân của lực lượng vũ trang Liên khu V</b>: Đội du kích Ba Tơ là tiền thân của lực lượng vũ trang Liên khu V.
</p>
     <iframe
  width="560"
  height="315"
  src="https://www.youtube.com/embed/ARfc95ZrvzU?start=80"
  title="Tôn tạo 03 di tích Khởi nghĩa Ba Tơ | PTQ"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  referrerpolicy="strict-origin-when-cross-origin"
  allowfullscreen>
     </iframe>
      `,
      sources: [
  { name: "1. Báo Tuyên Quang – “Vang mãi hào khí tháng Ba – Kỳ 2: Những con người làm nên lịch sử” (10/3/2025)", url: "https://baotuyenquang.com.vn/vang-mai-hao-khi-thang-ba-ky-2-nhung-con-nguoi-lam-nen-lich-su-207956.html" },
  { name: "2. Google Maps", url: "https://www.google.com/maps" },
  { name: "3. Báo Lâm Đồng – “Vang mãi hào khí tháng Ba – Kỳ 2: Những con người làm nên lịch sử” (7/3/2025)", url: "https://baolamdong.vn/vang-mai-hao-khi-thang-ba-ky-2-nhung-con-nguoi-lam-nen-lich-su-277850.html" },
  { name: "4. Báo Tin tức (TTXVN) – “Ba Tơ phát huy truyền thống anh hùng” (20/12/2014)", url: "https://baotintuc.vn/ba-to-phat-huy-truyen-thong-anh-hung-post418330.html" },
  { name: "5. Thông tấn xã Việt Nam – “80 năm Ngày Khởi nghĩa Ba Tơ: Vang mãi hào khí Ba Tơ” (10/3/2025)", url: "https://nvsk.vnanet.vn/80-nam-ngay-khoi-nghia-ba-to-vang-mai-hao-khi-ba-to-1-163178.vna" },
  { name: "6. VietnamPlus – “Phát huy truyền thống anh hùng cách mạng của Đội du kích Ba Tơ” (20/12/2014)", url: "https://www.vietnamplus.vn/phat-huy-truyen-thong-anh-hung-cach-mang-cua-doi-du-kich-ba-to-post297741.vnp" },
  { name: "7. Báo Nhân Dân – “Xếp hạng Di tích quốc gia đặc biệt các địa điểm về cuộc khởi nghĩa Ba Tơ” (9/3/2018)", url: "https://nhandan.vn/xep-hang-di-tich-quoc-gia-dac-biet-cac-dia-diem-ve-cuoc-khoi-nghia-ba-to-post318287.html" },
  { name: "8. Báo Sài Gòn Giải Phóng – “Quảng Ngãi đón nhận bằng công nhận di tích quốc gia đặc biệt địa điểm cuộc khởi nghĩa Ba Tơ” (9/3/2018)", url: "https://www.sggp.org.vn/quang-ngai-don-nhan-bang-cong-nhan-di-tich-quoc-gia-dac-biet-dia-diem-cuoc-khoi-nghia-ba-to-post468725.html" },
  { name: "9. Báo Dân trí – “Địa điểm khởi nghĩa Ba Tơ được xếp hạng di tích quốc gia đặc biệt” (10/3/2018)", url: "https://dantri.com.vn/thoi-su/dia-diem-khoi-nghia-ba-to-duoc-xep-hang-di-tich-quoc-gia-dac-biet-20180310105020403.htm" },
  { name: "10. Báo Điện tử Chính phủ – “Di tích khởi nghĩa Ba Tơ là di tích quốc gia đặc biệt”", url: "https://baochinhphu.vn/di-tich-khoi-nghia-ba-to-la-di-tich-quoc-gia-dac-biet-102235685.htm" },
   ],  
    },

    {
      id: "bao-tang",
      name: "Bảo tàng Khởi nghĩa Ba Tơ",
      category: "tuong-niem",
      address: "Khu vực đồn Ba Tơ và quảng trường, xã Ba Tơ, tỉnh Quảng Ngãi",
      coords: [14.76458, 108.73065],
      needsCheck: false,
      date: "Xây dựng 1985, khánh thành 1987",
      sortKey: 19850101,
      summary: "Bảo tàng Khởi nghĩa Ba Tơ được xây dựng năm 1985 và chính thức khánh thành năm 1987, nơi trưng bày tư liệu, hiện vật về cuộc khởi nghĩa.",
      findPrompt: "Công trình trưng bày tư liệu, hiện vật về cuộc khởi nghĩa, xây dựng năm 1985, khánh thành năm 1987.",
      images: ["https://cdn.upanhlaylink.com/i/dUENU7hm.jpg","https://cdn.upanhlaylink.com/i/K40o4scw.jpg","https://cdn.upanhlaylink.com/i/5KDdcEj0.jpg","https://cdn.upanhlaylink.com/i/ZuuzHwkx.jpg","https://cdn.upanhlaylink.com/i/OGEgTprA.jpg"],
      detail: `
      <h4>1. Thông tin chung:</h4>
      <p style="white-space: pre-line;"> <b>Tên gọi</b>: Bảo tàng Khởi nghĩa Ba Tơ
<b>Địa chỉ</b>: Xã Ba Tơ, tỉnh Quảng Ngãi (trước ngày 1/7/2025 là thị trấn Ba Tơ, huyện Ba Tơ). Bảo tàng nằm trong quần thể Di tích quốc gia đặc biệt “Địa điểm về cuộc Khởi nghĩa Ba Tơ”, cách trung tâm thành phố Quảng Ngãi khoảng 60 km về phía Tây Nam, đi theo Quốc lộ 24.
<b>Diện tích</b>: Tổng diện tích khuôn viên 22.000 m².
<b>Đơn vị quản lý</b>: UBND xã Ba Tơ (Trung tâm Cung ứng dịch vụ công xã Ba Tơ).
<b>Giờ mở cửa</b>:
Từ thứ Hai đến Chủ Nhật: 07:30–11:30, 13:30–16:30 
(giờ mở cửa có thể thay đổi vào các ngày lễ)
<b>Xếp hạng di tích</b>: Địa điểm về cuộc Khởi nghĩa Ba Tơ được xếp hạng Di tích lịch sử cấp quốc gia năm 1980 và được Thủ tướng Chính phủ công nhận là Di tích quốc gia đặc biệt theo <b>Quyết định số 2082/QĐ-TTg ngày 25/12/2017</b>.
</p>
     <h4>2. Bối cảnh lịch sử:</h4>
     <p style="white-space: pre-line;"><b>Đêm 11/3/1945</b>, dưới sự lãnh đạo của Tỉnh ủy Quảng Ngãi, các chiến sĩ cách mạng bị giam giữ tại “Căng an trí” Ba Tơ cùng đồng bào Kinh, Hrê đã nổi dậy đánh chiếm đồn Ba Tơ, lật đổ bộ máy cai trị của thực dân – phong kiến tại châu lỵ Ba Tơ và thành lập chính quyền cách mạng. <b>Ngay sáng 12/3/1945</b>, Đội du kích Ba Tơ ra đời với 28 đội viên, trở thành lực lượng vũ trang nòng cốt của Cách mạng Tháng Tám năm 1945 ở Quảng Ngãi và là tiền thân của lực lượng vũ trang Quân khu 5. <b>Năm 2010</b>, Đội du kích Ba Tơ được Nhà nước phong tặng danh hiệu Anh hùng Lực lượng vũ trang nhân dân.
</p>
     <h4>3. Lịch sử hình thành và kiến trúc:</h4>
     <p style="white-space: pre-line;"><b>Xây dựng</b>: Bảo tàng được xây dựng từ năm 1985 và hoàn thành năm 1987, cùng thời điểm với việc tôn tạo hệ thống bia, bảng chỉ dẫn tại các điểm di tích. Công trình đã qua nhiều lần trùng tu; đợt gần nhất được thực hiện đầu năm 2025 nhân kỷ niệm 80 năm Khởi nghĩa Ba Tơ với kinh phí 1,1 tỷ đồng từ ngân sách nhà nước, gồm cải tạo hệ thống chống nóng, chống thấm, chỉnh trang toàn bộ không gian trưng bày và làm mới sa bàn diễn biến khởi nghĩa. Bảo tàng mở cửa đón khách trở lại từ ngày 8/3/2025.
<b>Ý nghĩa vị trí</b>: Bảo tàng được xây dựng tại khu vực đồn Ba Tơ cũ và quảng trường – nơi diễn ra cuộc khởi nghĩa đêm 11/3/1945, liền kề sân vận động nơi thành lập Đội du kích Ba Tơ. Trong cùng khuôn viên là Tượng đài Khởi nghĩa Ba Tơ tại Quảng trường 11/3 (xây dựng 2010–2012). Nhờ đó, du khách không chỉ xem hiện vật mà còn đứng trong chính không gian lịch sử nơi sự kiện đã diễn ra.
<b>Kiến trúc</b>: Tòa nhà trưng bày mang lối kiến trúc nhà sàn truyền thống của dân tộc Hrê – cộng đồng dân cư bản địa chiếm đa số ở Ba Tơ.
</p>
     <h4>4. Hệ thống trưng bày và hiện vật tiêu biểu:</h4>
     <p style="white-space: pre-line;"><b>Số lượng hiện vật</b>: Theo số liệu công bố tháng 3/2025, bảo tàng đang lưu giữ và trưng bày hơn 260 đơn vị, gồm 150 hiện vật, 85 hình ảnh và 26 tư liệu quý gắn liền với cuộc Khởi nghĩa Ba Tơ và Đội du kích Ba Tơ. Số lượng này thay đổi qua các thời kỳ do công tác sưu tầm, kiểm kê và chỉnh lý trưng bày (các năm trước ghi nhận từ 200 đến khoảng 400 đơn vị hình ảnh, tư liệu, hiện vật).
<b>Các khu trưng bày chính</b>:
Khu trưng bày lịch sử: Tái hiện diễn biến cuộc Khởi nghĩa Ba Tơ, sự ra đời và hoạt động của Đội du kích Ba Tơ, cùng truyền thống cách mạng của quân và dân Ba Tơ qua các thời kỳ, thông qua sa bàn, hình ảnh (trong đó có hình ảnh các đồng chí Tỉnh ủy lâm thời Quảng Ngãi thành lập tháng 12/1944), tư liệu và hiện vật.
Không gian văn hóa Hrê: Tái hiện bản làng thu nhỏ của người Hrê với nhà sàn, lũy tre, con suối, thác nước. Phía tây nhà trưng bày bảo tồn nguyên trạng một ngôi nhà sàn truyền thống của đồng bào Hrê. Tại đây có gian giới thiệu sản phẩm thổ cẩm, mây tre đan và không gian trình diễn dệt thổ cẩm.
<b>Hiện vật tiêu biểu</b>:
Khẩu súng ngắn Browning của đội trưởng Phạm Kiệt – người chỉ huy Đội du kích Ba Tơ trong trận đánh chiếm đồn Ba Tơ.
Bộ sưu tập vũ khí thô sơ, tự tạo của quân dân Ba Tơ: mác vót, lao, cung nỏ, bẫy, súng ống, cùng vũ khí và trang thiết bị thu được của địch khi đánh chiếm đồn.
Chiếc bàn gỗ dùng để làm tài liệu bằng chất liệu đông sương – minh chứng cho công tác tuyên truyền bí mật trước khởi nghĩa.
Bức phù điêu khắc họa hình ảnh các du kích Ba Tơ với gậy gộc, giáo mác, cuốc xẻng và cồng chiêng xung trận – tác phẩm nghệ thuật giàu giá trị biểu tượng và giáo dục.
</p>
     <h4>5. Giá trị giáo dục và hoạt động:</h4>
     <p style="white-space: pre-line;"><b>“Địa chỉ đỏ” giáo dục truyền thống</b>: Bảo tàng Khởi nghĩa Ba Tơ là “địa chỉ đỏ” giáo dục truyền thống yêu nước và lòng tự hào dân tộc, đặc biệt cho thế hệ trẻ. Mỗi năm bảo tàng đón khoảng 20.000 lượt khách, phần lớn là học sinh các trường trong tỉnh tìm hiểu lịch sử địa phương; chỉ riêng từ đầu năm 2026 đến đầu tháng 5/2026 đã đón hơn 7.000 lượt khách. Nhiều trường học chọn nơi đây làm điểm đến cho các chương trình “hành trình về địa chỉ đỏ”.
<b>Đón tiếp và thuyết minh</b>: Bảo tàng có đội ngũ thuyết minh viên phục vụ thường xuyên, được tăng cường theo ca vào các dịp lễ lớn. Đối tượng khách đa dạng: cán bộ, chiến sĩ lực lượng vũ trang, cựu chiến binh, học sinh, sinh viên và nhân dân.
<b>Trưng bày chuyên đề</b>: Nhân kỷ niệm 80 năm Khởi nghĩa Ba Tơ, ngày 10/3/2025 Sở Văn hóa, Thể thao và Du lịch tỉnh Quảng Ngãi đã tổ chức tại bảo tàng trưng bày chuyên đề “Cuộc khởi nghĩa Ba Tơ – Những con người làm nên lịch sử”, giới thiệu hơn 200 hình ảnh, hiện vật, tư liệu và chân dung 20 cán bộ, chiến sĩ tiêu biểu, với hai phần nội dung: “Cuộc Khởi nghĩa Ba Tơ – Giá trị và lan tỏa” và “Những con người làm nên lịch sử”.

</p>
    <iframe
  src="https://www.youtube.com/embed/H08kUMfoShc"
  width="100%"
  height="400"
  title="Thăm bảo tàng Khởi nghĩa Ba Tơ | PTQ"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  allowfullscreen>
     </iframe>
      `,
     sources: [
  { name: "1. Bộ Văn hóa, Thể thao và Du lịch – “Quảng Ngãi: Bảo tàng Khởi nghĩa Ba Tơ đón khách trở lại từ ngày 8.3” (7/3/2025)", url: "https://vtv.vn/doi-song/bao-tang-khoi-nghia-ba-to-don-khach-tro-lai-tu-ngay-8-3-20250307152944619.htm" },
  { name: "2. Google Maps", url: "https://www.google.com/maps" },
  { name: "3. Cổng Thông tin điện tử xã Ba Tơ – “Bảo tàng Khởi nghĩa Ba Tơ tăng cường phục vụ du khách dịp lễ 30/4 và 1/5” (7/5/2026)", url: "https://bato.quangngai.gov.vn/tin-tuc/thong-tin-chi-dao-dieu-hanh/bao-tang-khoi-nghia-ba-to-tang-cuong-phuc-vu-du-khach-dip-le-30-4-va-1-5.html" },
  { name: "4. Cổng Thông tin điện tử tỉnh Quảng Ngãi – Kế hoạch tổ chức các hoạt động kỷ niệm 80 năm Ngày Khởi nghĩa Ba Tơ (2025)",url:"https://quangngai.gov.vn/tin-tuc/van-hoa-xa-hoi/to-chuc-cac-hoat-dong-ky-niem-80-nam-ngay-khoi-nghia-ba-to-11-3-1945-11-3-2025-va-50-nam-ngay-giai-phong-tinh-quang-ngai.html"},
  { name: "5. Sở Văn hóa, Thể thao và Du lịch Quảng Ngãi (dulichquangngai.vn) – “Quần thể di tích cuộc khởi nghĩa Ba Tơ”",url: "https://dulichquangngai.vn/di-tich-van-hoa-lich-su/quan-the-di-tich-cuoc-khoi-nghia-ba-to-54.html"},
  { name: "6. Thông tấn xã Việt Nam – “Trưng bày hơn 200 hình ảnh, hiện vật về Cuộc khởi nghĩa Ba Tơ” (10/3/2025)",url:"https://dantocmiennui.baotintuc.vn/trung-bay-hon-200-hinh-anh-hien-vat-ve-cuoc-khoi-nghia-ba-to-post1378080.html"},
  { name: "7. Báo Tuổi Trẻ – “Quảng Ngãi tổ chức chương trình du lịch Ba Tơ” (15/12/2015)",url:"https://tuoitre.vn/quang-ngai-to-chuc-chuong-trinh-du-lich-ba-to-1020550.htm"},
  { name: "8. Báo Nhân Dân – “Đội du kích Ba Tơ ngày ấy...”",url:"https://nhandan.vn/doi-du-kich-ba-to-ngay-ay-post218986.html"},
  { name: "9. Báo Sài Gòn Giải Phóng – “Triển lãm chuyên đề lịch sử về Khởi nghĩa Ba Tơ” (10/3/2025); “ATK Ba Tơ – Bệ phóng từ lịch sử” (2015). Báo Nhân Dân – “Đội du kích Ba Tơ ngày ấy...”",url:"https://www.sggp.org.vn/trien-lam-chuyen-de-lich-su-ve-khoi-nghia-ba-to-post785341.html"},
  { name: "10. VOV – “Quảng Ngãi: Cải tạo nhiều công trình hướng tới Kỷ niệm 80 năm Ngày Khởi nghĩa Ba Tơ” (2/2025)",url:"https://vov.vn/chinh-tri/quang-ngai-huong-toi-le-ky-niem-80-nam-ngay-khoi-nghia-ba-to-post1157477.vov"},
     ]    
     },
    {
      id: "tuong-dai",
      name: "Tượng đài Khởi nghĩa Ba Tơ",
      category: "tuong-niem",
      address: "Quảng trường 11/3, xã Ba Tơ, tỉnh Quảng Ngãi",
      coords: [14.76314, 108.73109],
      needsCheck: false,
      date: "Khởi công 11/3/2010, khánh thành 30/10/2012",
      sortKey: 20100311,
      summary: "Tượng đài Khởi nghĩa Ba Tơ tại Quảng trường 11/3 được khởi công ngày 11/3/2010 và khánh thành năm 2012.",
      findPrompt: "Công trình tại Quảng trường 11/3, khởi công ngày 11/3/2010 và khánh thành năm 2012.",
      images: ["https://cdn.upanhlaylink.com/i/mx1JmfRP.jpg","https://cdn.upanhlaylink.com/i/d59GxKWL.jpg"],
      detail: `
            <h4>1. Địa chỉ và quy mô</h4>
      <p style="white-space: pre-line;">- <b>Địa chỉ</b>: Quảng trường 11/3, trung tâm xã Ba Tơ, tỉnh Quảng Ngãi (trước đây thuộc thị trấn Ba Tơ, huyện Ba Tơ). Năm 1985, tượng đài Khởi nghĩa Ba Tơ phiên bản đầu tiên được xây dựng bằng bê tông cốt thép trong khuôn viên Bảo tàng Khởi nghĩa Ba Tơ.
-<b> Quy mô</b>: Tượng đài được xây dựng theo kết cấu hình khối, gồm nhóm tượng 5 nhân vật và khối phụ trợ. Phần tượng làm bằng đá, đặt trên kết cấu lõi bê tông chịu lực, kích thước lớn gấp hai lần tượng đài cũ.
Công trình có diện tích 61,76 m². Chiều cao toàn bộ, tính từ mặt sân đến điểm cao nhất, là 17,9 m. Nhân vật cao nhất trong nhóm tượng cao 5,15 m. Khối phụ trợ gồm lá cờ, súng dài, giáo dài, áo choàng, kiếm dài, tù và và phù điêu bệ, thể hiện khí thế đấu tranh cách mạng.
</p>
      <h4>2. Bối cảnh và lịch sử xây dựng</h4>
      <p style="white-space: pre-line;">- <b>Bối cảnh ra đời</b>: Tượng đài tưởng niệm và tôn vinh chiến công của quân và dân Ba Tơ trong cuộc Khởi nghĩa Ba Tơ ngày 11/3/1945. Đây là một sự kiện quan trọng trong cao trào kháng Nhật cứu nước, đánh dấu thắng lợi của cuộc khởi nghĩa giành chính quyền ở Ba Tơ và sự ra đời của Đội du kích Ba Tơ. Cuộc khởi nghĩa tạo tiền đề quan trọng cho phong trào cách mạng ở Quảng Ngãi và Nam Trung Bộ trước Cách mạng Tháng Tám năm 1945.
Sau thắng lợi, rạng sáng ngày 12/3/1945, Ủy ban nhân dân cách mạng Ba Tơ ra mắt đồng bào và Đội du kích Ba Tơ ra đời. Đội du kích là tổ chức tiền thân của lực lượng vũ trang Quân khu 5.
- <b>Năm 1985</b>: Tượng đài kỷ niệm phiên bản đầu tiên được xây dựng bằng bê tông cốt thép, bên cạnh địa điểm trước đây là sân vận động và đồn Ba Tơ.
- <b>Giai đoạn 2010 – 2012</b>: Tượng đài được xây dựng mới tại Quảng trường 11/3 theo nguyên bản tượng cũ. Chất liệu được đổi từ bê tông cốt thép sang đá tự nhiên, kích thước phóng lớn gấp hai lần. Tổng kinh phí 12 tỷ đồng do Ngân hàng TMCP Bưu điện Liên Việt tài trợ.
- <b>Ngày 30/10/2012</b>: Tượng đài được khánh thành nhân kỷ niệm 40 năm Ngày giải phóng Ba Tơ (30/10/1972 – 30/10/2012).
</p>
      <h4>3. Đặc điểm và ý nghĩa nghệ thuật</h4>
      <p style="white-space: pre-line;">Tượng đài khắc họa hình tượng Đội du kích Ba Tơ qua 5 nhân vật, đại diện cho lực lượng du kích và đồng bào các dân tộc tham gia cuộc khởi nghĩa giành chính quyền ngày 11/3/1945.
Cụm tượng kết hợp với các hình tượng phụ trợ như lá cờ, súng, giáo, kiếm, tù và và phù điêu bệ, thể hiện khí thế đấu tranh và ý chí giành độc lập của quân và dân Ba Tơ.
Hình tượng các nhân vật thể hiện sự đoàn kết, gắn bó giữa người Kinh và đồng bào Hrê. Đây là một trong những yếu tố quan trọng làm nên thắng lợi của cuộc khởi nghĩa.
Với quy mô lớn, chất liệu đá và bố cục hình khối uy nghi, tượng đài vừa có giá trị nghệ thuật tạo hình, vừa là biểu tượng của truyền thống cách mạng và tinh thần đoàn kết dân tộc trên quê hương Ba Tơ.
</p>
      <h4>4. Giá trị lịch sử, văn hóa và hoạt động tiêu biểu</h4>
      <p style="white-space: pre-line;">- <b>Giá trị lịch sử</b>: Tượng đài ghi dấu cuộc Khởi nghĩa Ba Tơ ngày 11/3/1945, một sự kiện quan trọng trong lịch sử cách mạng của tỉnh Quảng Ngãi và cả nước, gắn với sự ra đời của Đội du kích Ba Tơ.
Tượng đài nằm tại Quảng trường 11/3, thuộc khu vực trung tâm gắn với các địa điểm lịch sử của cuộc khởi nghĩa Ba Tơ. Khu di tích quốc gia đặc biệt Địa điểm về cuộc khởi nghĩa Ba Tơ được công nhận theo Quyết định số 2082/QĐ-TTg ngày 25/12/2017, gồm 11 địa điểm gắn với diễn biến cuộc khởi nghĩa và hoạt động của Đội du kích Ba Tơ.
- <b>Hoạt động kỷ niệm hằng năm</b>: Vào dịp ngày 11/3 hằng năm, tại tượng đài diễn ra lễ dâng hoa, dâng hương kỷ niệm Ngày Khởi nghĩa Ba Tơ. Tiêu biểu, ngày 11/3/2026, lễ dâng hoa, dâng hương kỷ niệm 81 năm Khởi nghĩa Ba Tơ có sự tham dự của ông Nguyễn Cao Phúc, Phó Chủ tịch Thường trực HĐND tỉnh; bà Y Thị Bích Thọ, Phó Chủ tịch Thường trực Ủy ban MTTQ Việt Nam tỉnh; cùng cán bộ, chiến sĩ lực lượng vũ trang, cựu chiến binh và nhân dân địa phương.
- <b>Giá trị giáo dục truyền thống</b>: Tượng đài là địa chỉ đỏ trong giáo dục lịch sử, truyền thống yêu nước và tinh thần đoàn kết dân tộc cho học sinh, sinh viên, đoàn viên thanh niên, lực lượng vũ trang và du khách.
</p>
      <h4>Kết luận</h4>
      <p style="white-space: pre-line;">Tượng đài Khởi nghĩa Ba Tơ không chỉ là công trình nghệ thuật tưởng niệm mà còn là biểu tượng lịch sử, văn hóa của địa phương. Công trình góp phần bảo tồn và phát huy giá trị cuộc Khởi nghĩa Ba Tơ năm 1945, giáo dục truyền thống cách mạng và lan tỏa tinh thần đoàn kết giữa các dân tộc trên quê hương Quảng Ngãi.
</p>
      `,
     sources: [
  { name: "1. Báo Nhân Dân – “Kỷ niệm 40 năm Ngày giải phóng Ba Tơ” (30/10/2012)", url: "https://nhandan.vn/ky-niem-40-nam-ngay-giai-phong-ba-to-post388056.html" },
  { name: "2. Google Maps", url: "https://www.google.com/maps" },
  { name: "3. Báo Tiền Phong – “Khánh thành tượng đài khởi nghĩa Ba Tơ” (10/2012)", url: "https://tienphong.vn/khanh-thanh-tuong-dai-khoi-nghia-ba-to-post597911.tpo" },
  { name: "4. Báo Tuổi Trẻ – “Quảng Ngãi tổ chức chương trình du lịch Ba Tơ” (15/12/2015)", url: "https://tuoitre.vn/quang-ngai-to-chuc-chuong-trinh-du-lich-ba-to-1020550.htm" },
  { name: "5. Báo Nhân Dân – “Di tích lịch sử ‘Địa điểm về cuộc khởi nghĩa Ba Tơ’ đón nhận Bằng xếp hạng di tích quốc gia”", url: "https://nhandan.vn/di-tich-lich-su-dia-diem-ve-cuoc-khoi-nghia-ba-to-don-nhan-bang-xep-hang-di-tich-quoc-gia-post318299.html" },
  { name: "6. Báo Sài Gòn Giải Phóng – “Dâng hoa, dâng hương kỷ niệm 81 năm Khởi nghĩa Ba Tơ” (3/2026)", url: "https://www.sggp.org.vn/dang-hoa-dang-huong-ky-niem-81-nam-khoi-nghia-ba-to-post842373.html" },
   ],    
    },
    {
      id: "nghia-trang-liet-si",
      name: "Nghĩa trang liệt sĩ Ba Tơ",
      category: "tuong-niem",
      address: "Xã Ba Tơ, tỉnh Quảng Ngãi",
      coords: [14.7660, 108.7340],   
      needsCheck: false,
      date: "Chưa rõ năm xây dựng",
      sortKey: 20260913,
      summary: "Nơi an nghỉ của các anh hùng liệt sĩ đã hy sinh trên vùng đất Ba Tơ. Hằng năm vào dịp 11/3 và 27/7, chính quyền, học sinh và nhân dân địa phương đến dâng hương, thắp nến tri ân. Tháng 9/2026, trong đợt lấy mẫu giám định ADN, lực lượng chức năng đã phát hiện di vật trong một số phần mộ chưa xác định danh tính.",
      findPrompt: "Nơi an nghỉ của các anh hùng liệt sĩ tại xã Ba Tơ, được dâng hương, thắp nến tri ân vào dịp 11/3 và 27/7 hằng năm.",
      images: ["https://cdn.upanhlaylink.com/i/00NVghRm.jpg","https://cdn.upanhlaylink.com/i/w2EYXj4M.jpg","https://cdn.upanhlaylink.com/i/ZdiiVvoH.jpg"],
      detail: `
            <h4>1. Thông tin chung</h4>
      <p style="white-space: pre-line;">Nghĩa trang Liệt sĩ Ba Tơ nằm trên địa bàn xã Ba Tơ, tỉnh Quảng Ngãi, gồm Đài tưởng niệm và các phần mộ liệt sĩ được bố trí theo từng khu (A, B, C), hàng và số mộ. Đây là nơi tưởng niệm, tri ân các liệt sĩ đã hy sinh vì sự nghiệp đấu tranh giải phóng dân tộc. Hiện nay, công tác xác định danh tính hài cốt liệt sĩ đang được triển khai thông qua việc lấy mẫu sinh phẩm phục vụ giám định ADN. Trong khuôn khổ “Chiến dịch 500 ngày đêm”, Đội lấy mẫu số 5 thuộc Bộ Chỉ huy Quân sự tỉnh Quảng Ngãi đã khai quật, lấy mẫu tại 298/420 phần mộ chưa xác định được danh tính.
</p>
      <h4>2. Bối cảnh lịch sử</h4>
      <p style="white-space: pre-line;">- <b>11/3/1945</b>: Khởi nghĩa Ba Tơ thắng lợi.
- <b>12/3/1945</b>: Đội du kích Ba Tơ ra đời với 28 đồng chí, do Phạm Kiệt và Nguyễn Đôn chỉ huy.
- <b>22/6/1970</b>: bác sĩ Đặng Thùy Trâm, người phụ trách Bệnh xá Đức Phổ, hy sinh tại Khe Nước Lạnh.
- <b>15/9 – 30/10/1972</b>: sau 45 ngày đêm chiến đấu, quân và dân Ba Tơ tiêu diệt Trung tâm biệt kích Đá Bàn, giải phóng hoàn toàn huyện Ba Tơ.
- <b>2026</b>: cả nước triển khai Chiến dịch 500 ngày đêm tìm kiếm, quy tập và xác định danh tính liệt sĩ, kéo dài từ 15/3/2026 đến 27/7/2027.
</p>
      <h4>3. Di vật tìm thấy (tháng 9/2026)</h4>
      <p style="white-space: pre-line;">- Mộ 32, hàng 10, khu A: album ảnh, có dãy số "748903 TA 90" và ảnh một người phụ nữ.
- Mộ 12, hàng 1, khu B: ví da mang tên Đinh Xuân Mễ.
- Mộ 10, hàng 8, khu B: ví da có chữ "Trọng Thanh" và dãy số "20/3/70".
- Mộ 13, hàng 5, khu C: bút máy khắc tên "Ngô Sỹ Nghĩa".
Các tên và dãy số này mới chỉ là manh mối. Muốn xác định danh tính cần đối chiếu hồ sơ và có kết quả giám định ADN.
</p>
      <h4>4. Hoạt động tiêu biểu</h4>
      <p style="white-space: pre-line;">- <b>26/7/2025</b>: lễ thắp nến tri ân.
- <b>13–17/7/2026</b>: đợt cao điểm thu mẫu ADN thân nhân liệt sĩ.
- <b>30/10 – 2/11/2026</b>: quy tập 5 hài cốt tại khu vực Bệnh xá Đức Phổ.
- <b>13/11/2026</b>: truy điệu và an táng 5 hài cốt này tại nghĩa trang.
</p>
      <h4>5. Giá trị lịch sử và ý nghĩa giáo dục</h4>
      <p style="white-space: pre-line;">Nghĩa trang Liệt sĩ Ba Tơ mang ý nghĩa lịch sử, nhân văn và giáo dục sâu sắc đối với Đảng bộ, chính quyền và nhân dân địa phương.
- <b>Giá trị lịch sử</b>: Là nơi an nghỉ của các liệt sĩ đã hy sinh trong sự nghiệp đấu tranh giải phóng dân tộc và bảo vệ Tổ quốc, góp phần lưu giữ ký ức về những năm tháng chiến tranh và sự hy sinh của các thế hệ đi trước.
- <b>Giá trị tri ân</b>: Là địa điểm để nhân dân, thân nhân và đồng đội đến dâng hương, tưởng niệm, thể hiện lòng biết ơn đối với những người đã cống hiến tuổi trẻ và cuộc đời cho độc lập, tự do của đất nước.
- <b>Giá trị giáo dục truyền thống</b>: Góp phần giáo dục thế hệ trẻ về lòng yêu nước, tinh thần cách mạng, đạo lý "Uống nước nhớ nguồn", "Đền ơn đáp nghĩa" và trách nhiệm gìn giữ những giá trị lịch sử của quê hương.
- <b>Giá trị nhân văn trong công tác tìm kiếm danh tính liệt sĩ</b>: Những di vật được tìm thấy trong các phần mộ cùng hoạt động lấy mẫu sinh phẩm phục vụ giám định ADN thể hiện nỗ lực của Nhà nước và cộng đồng trong hành trình tìm lại danh tính cho các liệt sĩ chưa rõ tên tuổi, đưa thông tin về họ trở về với gia đình và quê hương.
Nghĩa trang không chỉ là nơi tưởng niệm những người đã khuất mà còn là lời nhắc nhở các thế hệ hôm nay về giá trị của hòa bình, độc lập và trách nhiệm tiếp nối truyền thống cách mạng của quê hương Ba Tơ.
</p>
  <iframe
  width="560"
  height="315"
  src="https://www.youtube.com/embed/KNJhdkLBlCk"
  title="Truy điệu, an táng hài cốt liệt sĩ tại Nghĩa trang liệt sĩ Ba Tơ | QNgTV"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  referrerpolicy="strict-origin-when-cross-origin"
  allowfullscreen>
</iframe>
      `,
     sources: [
  { name: "1. Cổng thông tin xã Ba Tơ – “Lễ thắp nến tri ân các anh hùng liệt sĩ tại Nghĩa trang Liệt sĩ xã Ba Tơ” (27/7/2025)", url: "https://bato.quangngai.gov.vn/tin-tuc/tin-tuc-tu-cac-don-vi/le-thap-nen-tri-an-ca-c-anh-hu-ng-lie-t-si-tai-nghia-trang-liet-si-xa-ba-to.html" },
  { name: "2. Google Maps", url: "https://www.google.com/maps" },
  { name: "3. Báo Nhân Dân – “Đội du kích Ba Tơ ngày ấy...”", url: "https://nhandan.vn/doi-du-kich-ba-to-ngay-ay-post218986.html" },
  { name: "4. Báo Sài Gòn Giải Phóng – “Kỷ niệm 50 năm ngày Giải phóng Ba Tơ (Quảng Ngãi)” (10/2022)", url: "https://www.sggp.org.vn/ky-niem-50-nam-ngay-giai-phong-ba-to-quang-ngai-post656782.html" },
  { name: "5. VTC News – “Tìm thấy chiếc ví có tên Đinh Xuân Mễ tại Nghĩa trang liệt sỹ Ba Tơ” (2/9/2026)", url: "https://vtcnews.vn/tim-thay-chiec-vi-co-ten-dinh-xuan-me-tai-nghia-trang-liet-sy-ba-to-ar1037667.html" },
  { name: "6. Báo Pháp luật Việt Nam – “Chiếc ví da có chữ ‘Trọng Thanh’ trong mộ liệt sĩ chưa xác định danh tính tại Ba Tơ” (7/9/2026)", url: "https://baophapluat.vn/chiec-vi-da-co-chu-trong-thanh-trong-mo-liet-si-chua-xac-dinh-danh-tinh-tai-ba-to.html" },
  { name: "7. Báo Pháp luật Việt Nam – “Cây bút khắc tên ‘Ngô Sỹ Nghĩa’ và những di vật trong mộ liệt sĩ” (9/2026)", url: "https://baophapluat.vn/cay-but-khac-ten-ngo-sy-nghia-va-nhung-di-vat-trong-mo-liet-si.html" },
  { name: "8. Báo Nông nghiệp và Môi trường – “Lưu giữ nguồn gen, nối dài hành trình tìm danh tính liệt sĩ” (17/7/2026)", url: "https://nongnghiepmoitruong.vn/luu-giu-nguon-gen-noi-dai-hanh-trinh-tim-danh-tinh-liet-si-d821787.html" },
  { name: "9. Báo Tuổi Trẻ – “Tìm thấy 5 hài cốt liệt sĩ tại khu vực bệnh xá bác sĩ Đặng Thùy Trâm từng công tác” (2/11/2026)", url: "https://tuoitre.vn/tim-thay-5-hai-cot-liet-si-tai-khu-vuc-benh-xa-bac-si-dang-thuy-tram-tung-cong-tac-100261102135401574.htm" },
  { name: "10. Báo Tiền Phong – “Quảng Ngãi vượt tiến độ 5 tháng trong lấy mẫu sinh phẩm hài cốt liệt sĩ” (14/11/2026)", url: "https://tienphong.vn/quang-ngai-vuot-tien-do-5-thang-trong-lay-mau-sinh-pham-hai-cot-liet-si-post1894357.tpo" },
],    },
    {
      id: "da-ban",
      name: "Chiến thắng Đá Bàn",
      category: "chong-my",
      address: "Xã Ba Tơ, tỉnh Quảng Ngãi",
      coords: [14.75968, 108.72734],
      needsCheck: false,
      date: "30/10/1972",
      sortKey: 19721030,
      summary: "Trong kháng chiến chống Mỹ, Đá Bàn (phía Tây thị trấn Ba Tơ, bên sông Liêng) là nơi địch đặt Trung tâm biệt kích, mục tiêu cuối cùng của chiến dịch giải phóng quận lỵ Ba Tơ năm 1972. Sau khi ta chiếm quận lỵ Ba Tơ vào giữa tháng 9/1972, địch cố thủ tại Đá Bàn, chiến sự diễn ra rất ác liệt. Trung đoàn 52, Đặc công Quân khu 5 cùng lực lượng vũ trang tỉnh và huyện Ba Tơ chia nhiều mũi tấn công; ngày 30/10/1972, cờ giải phóng tung bay trên Trung tâm biệt kích Đá Bàn, kết thúc 45 ngày đêm chiến dịch giải phóng Ba Tơ.",
      findPrompt: "Nơi địch đặt Trung tâm biệt kích thời chống Mỹ, mục tiêu cuối cùng của chiến dịch giải phóng Ba Tơ, được giải phóng ngày 30/10/1972.",
      images: ["https://cdn.upanhlaylink.com/i/zBRzZpe3.jpg","https://cdn.upanhlaylink.com/i/ATvOmr0j.jpg","https://cdn.upanhlaylink.com/i/t7ByC3Bg.jpg","https://cdn.upanhlaylink.com/i/Viqet7WU.jpg"],
      detail:  `
         <h4>1. Bối cảnh</h4>
         <p>Trong kháng chiến chống Mỹ, địch đặt tại Đá Bàn, thuộc thị trấn Ba Tơ (Quảng Ngãi), một trung tâm biệt kích gọi là “Trung tâm biệt kích Đá Bàn”. Theo cổng thông tin Quảng Ngãi, vào <b>tháng 5/1972</b>, lực lượng vũ trang tỉnh và huyện đã tấn công các ấp chiến lược ở quận lỵ. Đến 6 giờ 30 sáng, ta làm chủ 5 ấp; <b>đến ngày 23/5</b>, làm chủ cả 6 ấp với 5.089 dân. Sau đó, dựa vào chủ trương của Khu ủy phải giải phóng Ba Tơ trước các địa phương khác, Tỉnh ủy Quảng Ngãi chỉ đạo lực lượng vũ trang của tỉnh phối hợp với một bộ phận quân chủ lực của khu đánh dứt điểm, giải phóng quận lỵ Ba Tơ. Chiến dịch do Khu ủy Khu 5 và Tỉnh ủy Quảng Ngãi trực tiếp chỉ đạo. </p>
         <h4>2. Diễn biến</h4>
         <p style="white-space: pre-line;"><b>Chiến dịch mở màn ngày 15/9/1972</b>. Ngay từ đầu, mưa lớn và lũ lụt đã gây nhiều khó khăn. Lực lượng tham gia gồm Trung đoàn 52, đặc công Quân khu 5, đơn vị chủ lực tỉnh (D20) và toàn bộ lực lượng vũ trang, bán vũ trang của huyện, cùng du kích và nhân dân địa phương. Thanh niên địa phương tham gia dân công phục vụ mặt trận.
Chỉ sau 03 ngày tiến công, quân ta đã chiếm được quận Ba Tơ nhưng Khu biệt kích của địch ở Đá Bàn vẫn còn, ta tiếp tục bao vây và tấn công. Địch đưa Liên đoàn biệt động 11, Trung đoàn 4 và Trung đoàn 5 từ đồng bằng lên chi viện, đồng thời ném bom dữ dội. Cuối tháng 10, mưa lớn và lũ lụt khiến giao tranh càng thêm ác liệt. 
<b>Ngày 29/10</b>, pháo binh ta bắn xuống đèo Ông Huyện để khống chế địch tại đây, rồi tập trung toàn bộ lực lượng và hỏa lực vào Khu biệt kích Đá Bàn. Trận tiến công bắt đầu lúc 23 giờ 45 phút ngày 29/10. Trung đoàn 52 và Đặc công Quân khu 5, được các đơn vị vũ trang tỉnh và huyện Ba Tơ yểm trợ, chia nhiều mũi đánh chiếm trung tâm biệt kích. 
</p>
         <h4>3. Kết quả</h4>
         <p style="white-space: pre-line;"><b>Ngày 30/10/1972</b>, ta tiêu diệt trung tâm biệt kích Đá Bàn và Tiểu đoàn 69, đánh dạt một bộ phận nhỏ tàn quân về phía Minh Long. Cờ giải phóng tung bay trên sở chỉ huy Tiểu đoàn 69. Chiến thắng này kết thúc 45 ngày đêm của chiến dịch giải phóng quận lỵ Ba Tơ. Kết quả toàn chiến dịch, theo diễn văn kỷ niệm 50 năm của UBND tỉnh Quảng Ngãi:
Tiêu diệt 3 chốt cứ điểm cỡ đại đội và trung đội; toàn bộ cụm quận lỵ và chi khu quân sự, toàn bộ khu trung tâm biệt kích Đá Bàn. 
Diệt và bắt sống trên 1.800 tên địch, có 1 trung tá quận trưởng, 1 trung tá trung đoàn trưởng, 1 trung tá tiểu đoàn trưởng và tiểu đoàn phó. 
Diệt gọn và đánh thiệt hại 5 tiểu đoàn, 8 đại đội, 28 trung đội. 
Giải phóng hơn 5.000 đồng bào Ba Tơ khỏi bị kìm kẹp của kẻ thù. 
 </p>
        <h4>4. Ý nghĩa</h4>
        <p style="white-space: pre-line;"> Ba Tơ trở thành huyện đầu tiên trong tỉnh được giải phóng hoàn toàn. Chiến thắng góp phần đánh bại chiến lược “Việt Nam hóa chiến tranh” của Mỹ, cổ vũ tinh thần quân dân Quảng Ngãi và toàn Quân khu 5. Chiến thắng cũng tạo hành lang chiến lược để các binh đoàn quân chủ lực từ Trường Sơn Đông xuôi về đồng bằng giải phóng các tỉnh miền Trung, góp phần cho <b>chiến thắng mùa xuân năm 1975</b>. 
<b>Ngày 30/10</b> trở thành Ngày Giải phóng huyện Ba Tơ. Huyện Ba Tơ được tặng nhiều phần thưởng cao quý, trong đó có Huân chương Hồ Chí Minh và Huân chương Độc lập. 19 xã, thị trấn của huyện được phong tặng danh hiệu Anh hùng Lực lượng vũ trang nhân dân.
</p>
         <iframe
  src="https://www.youtube.com/embed/cdmXbz4DQa0"
  width="100%"
  height="400"
  title="Chiến thắng Đá Bàn"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  allowfullscreen>
</iframe>
       `,
      sources: [
  { name: "1. Báo Sài Gòn Giải Phóng, “Kỷ niệm 50 năm ngày Giải phóng Ba Tơ (Quảng Ngãi)”", url: "https://www.sggp.org.vn/ky-niem-50-nam-ngay-giai-phong-ba-to-quang-ngai-post656782.html" },
  { name: "2. Google Maps", url: "https://www.google.com/maps" },
  { name: "3. Đài PT-TH Quảng Ngãi, “Chiến thắng Ba Tơ làm thay đổi cục diện quân sự Khu 5”", url: "https://quangngaitv.vn/chien-thang-ba-to-lam-thay-doi-cuc-dien-quan-su-khu-5-1026279.html" },
  { name: "4. Đài PT-TH Quảng Ngãi, “Đổi thay ở chiến trường xưa Đá Bàn”",url:"https://quangngaitv.vn/doi-thay-o-chien-truong-xua-da-ban-1026260.html"},
  { name: "5. Cổng TTĐT tỉnh Quảng Ngãi, “Ba Tơ – Kỷ niệm 53 năm Ngày Giải phóng (30/10/1972 – 30/10/2025)”",url: "https://badinh.quangngai.gov.vn/tin-tuc/tin-tuc-tu-cac-don-vi/ba-to-ky-niem-53-nam-ngay-giai-phong-30-10-1972-30-10-2025-suc-manh-cua-dai-doan-ket-toan-dan-toc-va-trach-nhiem-viet-ti.html"},
  {name: "6. Báo Quân đội nhân dân (tiếng Anh), “Ceremony held to mark 50th anniversary of Ba To District Liberation Day”",url:"https://en.qdnd.vn/military/war-files/ceremony-held-to-mark-50th-anniversary-of-ba-to-district-liberation-day-546162"},
]
    },
  ],

  /* ============================================================
     NGÂN HÀNG CÂU HỎI TRẮC NGHIỆM
     ============================================================ */
  questions:
   [
    {
      id: "q01", topic: "Kháng chiến chống Mỹ", siteId: "da-ban",
      text: "Trung tâm biệt kích của địch tại Ba Tơ có tên gọi là gì?",
      options: ["Trung tâm biệt kích Đá Bàn", "Trung tâm biệt kích Ba Vì", "Trung tâm biệt kích Minh Long", "Trung tâm biệt kích Ông Huyện"],
      answer: 0,
      explain: "Đây là căn cứ biệt kích do địch xây dựng tại Đá Bàn, thuộc xã Ba Tơ."
    },
    {
      id: "q02", topic: "Kháng chiến chống Mỹ", siteId: "da-ban",
      text: "Chiến dịch giải phóng quận lỵ Ba Tơ mở màn vào ngày nào?",
      options: [
        "15/9/1972",
        "30/10/1972",
        "29/10/1972",
        "23/5/1972"
      ],
      answer: 0,
      explain: "Đây là ngày chiến dịch giải phóng quận lỵ Ba Tơ chính thức mở màn."
    },
    {
      id: "q03", topic: "Kháng chiến chống Mỹ", siteId: "da-ban",
      text: "Lực lượng nào tham gia chiến dịch giải phóng Ba Tơ?",
      options: ["Bộ đội chủ lực, lực lượng địa phương và nhân dân", "Chỉ có bộ đội chủ lực", "Chỉ có du kích địa phương", "Chỉ có lực lượng đặc công"],
      answer: 0,
      explain: "Chiến dịch có sự phối hợp của nhiều lực lượng, thể hiện sức mạnh đoàn kết quân dân."
    },
    {
      id: "q04", topic: "Kháng chiến chống Mỹ", siteId: "da-ban",
      text: "Sau 3 ngày tiến công, quân ta đã chiếm được địa điểm nào?",
      options: [
        "Quận Ba Tơ",
        "Huyện Minh Long",
        "Trung tâm biệt kích Đá Bàn",
        "Đèo Ông Huyện"
      ],
      answer: 0,
      explain: "Sau 3 ngày tiến công, quân ta đã chiếm được quận Ba Tơ, nhưng trung tâm biệt kích Đá Bàn vẫn chưa bị tiêu diệt."
    },
    {
      id: "q05", topic: "Kháng chiến chống Mỹ", siteId: "da-ban",
      text: "Ngày 29/10/1972, pháo binh ta bắn xuống địa điểm nào để khống chế địch?",
      options: [
        "Đèo Ông Huyện",
        "Núi Cao Muôn",
        "Đèo Eo Chim",
        "Đèo Violak"
      ],
      answer: 0,
      explain: "Ngày 29/10/1972, pháo binh ta bắn xuống khu vực này nhằm khống chế địch."
    },
    {
      id: "q06", topic: "Kháng chiến chống Mỹ", siteId: "da-ban",
      text: "Trận tiến công cuối cùng vào trung tâm biệt kích Đá Bàn bắt đầu lúc mấy giờ?",
      options: [
        "23 giờ 45 phút",
        "20 giờ 00 phút",
        "21 giờ 30 phút",
        "6 giờ 30 phút"
      ],
      answer: 0,
      explain: "Đây là thời điểm trận tiến công vào trung tâm biệt kích Đá Bàn bắt đầu, đêm 29/10/1972."
    },
    {
      id: "q07", topic: "Kháng chiến chống Mỹ", siteId: "da-ban",
      text: "Chiến thắng Đá Bàn diễn ra vào ngày nào?",
      options: ["30/10/1972", "29/10/1972", "23/5/1972", "28/10/1972"],
      answer: 0,
      explain: "Ngày này, quân ta tiêu diệt trung tâm biệt kích Đá Bàn, giành thắng lợi quyết định."
    },
    {
      id: "q08", topic: "Kháng chiến chống Mỹ", siteId: "da-ban",
      text: "Toàn chiến dịch giải phóng Ba Tơ đã diệt và bắt sống trên bao nhiêu tên địch?",
      options: ["Trên 1.800 tên", "Trên 500 tên", "Trên 1.000 tên", "Trên 3.000 tên"],
      answer: 0,
      explain: "Đây là số quân địch bị tiêu diệt và bắt sống trong toàn chiến dịch giải phóng Ba Tơ."
    },
   
   
    {
      id: "q09", topic: "Kháng chiến chống Mỹ", siteId: "da-ban",
      text: "Ba Tơ trở thành huyện thứ mấy của tỉnh Quảng Ngãi được giải phóng hoàn toàn?",
      options: ["Huyện đầu tiên", "Huyện thứ hai", "Huyện thứ ba", "Huyện cuối cùng"],
      answer: 0,
      explain: "Sau chiến thắng, Ba Tơ trở thành huyện đầu tiên của tỉnh Quảng Ngãi được giải phóng hoàn toàn."
    },
    {
      id: "q10", topic: "Kháng chiến chống Mỹ", siteId: "da-ban",
      text: "Ngày 30/10 hằng năm có ý nghĩa gì đối với Ba Tơ?",
      options: ["Ngày Giải phóng huyện Ba Tơ", "Ngày thành lập lực lượng du kích", "Ngày thành lập huyện", "Ngày mở màn chiến dịch"],
      answer: 0,
      explain: "Ngày 30/10 hằng năm được ghi nhớ là ngày giải phóng Ba Tơ, đánh dấu thắng lợi lịch sử quan trọng của địa phương."
    },
    
    {
      id: "q11", topic: "Chuẩn bị & lãnh đạo", siteId: "lo-gach-nuoc-nang",
      text: "Vì sao cuối tháng 12/1944, Tỉnh ủy lâm thời Quảng Ngãi được thành lập lại?",
      options: ["Vì phong trào cách mạng trong tỉnh ngày càng phát triển, đòi hỏi tổ chức Đảng lãnh đạo sâu sát hơn.", "Vì quân Pháp rút khỏi toàn bộ tỉnh Quảng Ngãi.", "Vì chính quyền cách mạng ở Ba Tơ đã được thành lập.", "Vì Đội du kích Ba Tơ đã chuyển căn cứ lên núi Cao Muôn."],
      answer: 0,
      explain: "Do phong trào cách mạng trong tỉnh ngày càng phát triển, cần có tổ chức Đảng lãnh đạo sâu sát hơn để đáp ứng tình hình mới."
    },
   
    {
      id: "q12", topic: "Căn cứ & hậu cần", siteId: "lo-gach-nuoc-nang",
      text: "Lò gạch Nước Năng nằm ở đâu?",
      options: ["Thuộc xã Ba Tơ, tỉnh Quảng Ngãi.", "Thuộc xã Ba Động, tỉnh Quảng Ngãi.", "Thuộc xã Đặng Thùy Trâm, tỉnh Quảng Ngãi.", "Thuộc xã Ba Vì, tỉnh Quảng Ngãi."],
      answer: 0,
      explain: "Lò gạch Nước Năng thuộc xã Ba Tơ, tỉnh Quảng Ngãi. Đây là nơi Tỉnh ủy lâm thời Quảng Ngãi được thành lập lại vào cuối tháng 12/1944."
    },
   {
      id: "q13", topic: "Chuẩn bị & lãnh đạo", siteId: "lo-gach-nuoc-nang",
      text: "Tỉnh ủy lâm thời Quảng Ngãi được thành lập lại tại Lò gạch Nước Năng vào thời gian nào?",
      options: ["Cuối tháng 12/1944.", "Đầu năm 1942.", "Ngày 10/3/1945.", "Ngày 14/3/1945"],
      answer: 0,
      explain: "Vào cuối tháng 12/1944, Tỉnh ủy lâm thời Quảng Ngãi được thành lập lại tại Lò gạch Nước Năng."
    },
    {
      id: "q14", topic: "Chuẩn bị & lãnh đạo", siteId: "lo-gach-nuoc-nang",
      text: "Ai được phân công làm Bí thư Tỉnh ủy lâm thời Quảng Ngãi khi thành lập lại tại Lò gạch Nước Năng?",
      options: ["Trương Quang Giao.", "Huỳnh Tấu.", "Phạm Kiệt.", "Nguyễn Đôn."],
      answer: 0,
      explain: "Đồng chí Trương Quang Giao được phân công giữ chức Bí thư Tỉnh ủy lâm thời, trực tiếp lãnh đạo phong trào cách mạng trong tỉnh."
    },
    {
      id: "q15", topic: "Chuẩn bị & lãnh đạo", siteId: "lo-gach-nuoc-nang",
      text: "Tỉnh ủy lâm thời được thành lập lại tại Lò gạch Nước Năng gồm bao nhiêu đồng chí?",
      options: ["5 đồng chí.", "3 đồng chí.", "7 đồng chí.", "10 đồng chí."],
      answer: 0,
      explain: "Tỉnh ủy lâm thời gồm 5 đồng chí: Trương Quang Giao, Trần Quý Hai, Trần Lương, Phạm Kiệt và Nguyễn Đôn."
    },
    {
      id: "q16", topic: "Chuẩn bị & lãnh đạo", siteId: "lo-gach-nuoc-nang",
      text: "Đồng chí nào được phân công phụ trách quân sự trong Tỉnh ủy lâm thời?",
      options: ["Phạm Kiệt.", "Trương Quang Giao.", "Trần Quý Hai.", "Trần Lương."],
      answer: 0,
      explain: "Đồng chí Phạm Kiệt được phân công phụ trách quân sự, đảm nhiệm công tác liên quan đến tổ chức và chỉ đạo lực lượng vũ trang."
    },
    {
      id: "q17", topic: "Chuẩn bị & lãnh đạo", siteId: "lo-gach-nuoc-nang",
      text: "Ngày 10/3/1945, Tỉnh ủy lâm thời họp bất thường tại đâu và quyết định việc gì?",
      options: ["Tại nhà đồng chí Trần Quý Hai, quyết định khởi nghĩa giành chính quyền.", "Tại Lò gạch Nước Năng, quyết định thành lập Đội du kích Ba Tơ.", "Tại Bãi Hang Én, quyết định chuyển căn cứ lên núi Cao Muôn.", "Tại Sân vận động Ba Tơ, quyết định thành lập Ủy ban nhân dân cách mạng."],
      answer: 0,
      explain: "Tỉnh ủy họp tại nhà đồng chí Trần Quý Hai và quyết định phát động khởi nghĩa giành chính quyền, chuẩn bị cho thắng lợi của Khởi nghĩa Ba Tơ."
    },
    {
      id: "q18", topic: "Chuẩn bị & lãnh đạo", siteId: "lo-gach-nuoc-nang",
      text: "Vì sao việc thành lập lại Tỉnh ủy lâm thời Quảng Ngãi tại Lò gạch Nước Năng có ý nghĩa quan trọng đối với phong trào cách mạng?",
      options: ["Giúp tăng cường sự lãnh đạo của tổ chức Đảng, trực tiếp lãnh đạo cuộc Khởi nghĩa Ba Tơ.", "Đánh dấu sự thành lập chính quyền cách mạng cấp huyện đầu tiên.", "Là nơi Đội du kích Ba Tơ tổ chức lễ tuyên thệ.", "Là nơi quân khởi nghĩa chiếm Nha Kiểm lý và đồn Ba Tơ."],
      answer: 0,
      explain: "Việc thành lập lại Tỉnh ủy giúp tổ chức Đảng lãnh đạo phong trào cách mạng sâu sát hơn, tạo sự chuẩn bị và chỉ đạo trực tiếp cho Khởi nghĩa Ba Tơ ngày 11/3/1945."
    },
    {
      id: "q19", topic: "Chuẩn bị & lãnh đạo", siteId: "lo-gach-nuoc-nang",
      text: "Khi Tỉnh ủy lâm thời được thành lập lại tại Lò gạch Nước Năng, ngoài chức Bí thư, đồng chí Trương Quang Giao còn lãnh đạo tổ chức nào?",
      options: ["Ủy ban Vận động Cứu quốc tỉnh.", "Ủy ban nhân dân cách mạng Ba Tơ.", "Đội du kích Ba Tơ.", "Ủy ban vận động cách mạng."],
      answer: 0,
      explain: "Theo sự phân công của Tỉnh ủy lâm thời thành lập lại tại Lò gạch Nước Năng, đồng chí Trương Quang Giao làm Bí thư, đồng thời lãnh đạo Ủy ban Vận động Cứu quốc tỉnh."
    },
    {
      id: "q20", topic: "Chuẩn bị & lãnh đạo", siteId: "lo-gach-nuoc-nang",
      text: "Đồng chí nào KHÔNG có trong 5 đồng chí của Tỉnh ủy lâm thời được thành lập lại tại Lò gạch Nước Năng?",
      options: ["Huỳnh Tấu.", "Trần Quý Hai.", "Trần Lương.", "Nguyễn Đôn."],
      answer: 0,
      explain: "Tỉnh ủy lâm thời thành lập lại cuối tháng 12/1944 gồm 5 đồng chí: Trương Quang Giao, Trần Quý Hai, Trần Lương, Phạm Kiệt và Nguyễn Đôn. Đồng chí Huỳnh Tấu là Bí thư chi bộ ở Căng an trí Ba Tơ năm 1942 và là Bí thư Tỉnh ủy lâm thời đầu tiên, không thuộc Tỉnh ủy thành lập lại này."
    },
      {
      id: "q21", topic: "Tìm hiểu bảo tàng", siteId: "bao-tang",
      text: "Bảo tàng Khởi nghĩa Ba Tơ nằm ở tỉnh nào?",
      options: ["Quảng Nam.", "Quảng Ngãi.", "Bình Định.", "Kon Tum."],
      answer: 1,
      explain: "Bảo tàng Khởi nghĩa Ba Tơ nằm ở xã Ba Tơ, tỉnh Quảng Ngãi, cách trung tâm thành phố Quảng Ngãi khoảng 60 km về phía Tây Nam, đi theo Quốc lộ 24."
    },
    {
      id: "q22", topic: "Tìm hiểu bảo tàng", siteId: "bao-tang",
      text: "Tòa nhà trưng bày của bảo tàng được xây theo kiểu nhà sàn của dân tộc nào?",
      options: ["Ê Đê.", "Thái.", "Hrê.", "Ba Na."],
      answer: 2,
      explain: "Tòa nhà trưng bày được xây theo lối nhà sàn truyền thống của người Hrê. Đây là dân tộc bản địa chiếm đa số ở Ba Tơ."
    },
    {
      id: "q23", topic: "Lịch sử khởi nghĩa", siteId: "bao-tang",
      text: "Cuộc Khởi nghĩa Ba Tơ diễn ra vào đêm nào?",
      options: ["19/8/1945.", "2/9/1945.", "30/4/1975.", "11/3/1945."],
      answer: 3,
      explain: "Cuộc Khởi nghĩa Ba Tơ nổ ra đêm 11/3/1945. Sáng hôm sau, 12/3/1945, Đội du kích Ba Tơ được thành lập với 28 đội viên."
    },
    {
      id: "q24", topic: "Lịch sử khởi nghĩa", siteId: "bao-tang",
      text: "Khẩu súng ngắn Browning trưng bày trong bảo tàng là của ai?",
      options: ["Đội trưởng Phạm Kiệt.", "Đồng chí Trần Lương.", "Đồng chí Nguyễn Đôn.", "Đồng chí Trần Quý Hai."],
      answer: 0,
      explain: "Khẩu súng ngắn Browning là của đội trưởng Phạm Kiệt. Ông là người chỉ huy Đội du kích Ba Tơ trong trận đánh chiếm đồn Ba Tơ."
    },
    {
      id: "q25", topic: "Tìm hiểu bảo tàng", siteId: "bao-tang",
      text: "Bảo tàng Khởi nghĩa Ba Tơ được xem là \"địa chỉ đỏ\" về điều gì?",
      options: ["Mua sắm, giải trí.", "Giáo dục truyền thống yêu nước.", "Ẩm thực đường phố.", "Thể thao mạo hiểm."],
      answer: 1,
      explain: "Bảo tàng là \"địa chỉ đỏ\" để giáo dục truyền thống yêu nước và lòng tự hào dân tộc, nhất là cho thế hệ trẻ. Mỗi năm bảo tàng đón khoảng 20.000 lượt khách, phần lớn là học sinh."
    },
        {
      id: "q26", topic: "Căn cứ & hậu cần", siteId: "don-ba-to",
      text: "Đồn Ba Tơ còn có tên gọi khác là gì?",
      options: ["Đồn Khố Đỏ.", "Đồn Khố Xanh.", "Đồn Biên Phòng.", "Đồn Sông Liêng."],
      answer: 1,
      explain: "Đồn Ba Tơ còn được gọi là Đồn Khố Xanh, vì đây là nơi đóng quân của đội lính khố xanh do một viên đồn trưởng người Pháp chỉ huy."
    },
    {
      id: "q27", topic: "Căn cứ & hậu cần", siteId: "don-ba-to",
      text: "Phía sau Đồn Ba Tơ là khúc sông nào?",
      options: ["Sông Trà Khúc.", "Sông Vệ.", "Sông Liêng.", "Sông Hồng."],
      answer: 2,
      explain: "Phía sau Đồn Ba Tơ là khúc sông Liêng. Sau khởi nghĩa, du kích địa phương đã dùng thuyền chở vũ khí và chiến lợi phẩm từ đồn theo khúc sông này về căn cứ."
    },
    {
      id: "q28", topic: "Diễn biến khởi nghĩa", siteId: "don-ba-to",
      text: "Khi lực lượng khởi nghĩa tiến công Đồn Ba Tơ, lính khố xanh trong đồn đã làm gì?",
      options: ["Bỏ chạy vào rừng.", "Đánh trả đến cùng.", "Gọi quân Pháp tới cứu.", "Đầu hàng toàn bộ."],
      answer: 3,
      explain: "Toàn bộ lính khố xanh trong Đồn Ba Tơ đã đầu hàng. Lực lượng khởi nghĩa bắt giữ 28 lính khố xanh, thu 17 khẩu súng, 50 hòm đạn cùng nhiều quân trang, quân dụng khác."
    },
    {
      id: "q29", topic: "Chuẩn bị & lãnh đạo", siteId: "don-ba-to",
      text: "Đội du kích Ba Tơ khi mới thành lập có bao nhiêu chiến sĩ?",
      options: ["28 chiến sĩ.", "5 chiến sĩ.", "100 chiến sĩ.", "1.000 chiến sĩ."],
      answer: 0,
      explain: "Đội du kích Ba Tơ gồm 28 chiến sĩ, do đồng chí Phạm Kiệt làm Đội trưởng và đồng chí Nguyễn Đôn làm Chính trị viên. Đội là tiền thân của lực lượng vũ trang Liên khu V."
    },
    {
      id: "q30", topic: "Căn cứ & hậu cần", siteId: "don-ba-to",
      text: "Ngày nay, công trình nào được xây dựng liền kề địa điểm Đồn Ba Tơ?",
      options: ["Chợ Ba Tơ.", "Bảo tàng Khởi nghĩa Ba Tơ.", "Bến xe Ba Tơ.", "Nhà văn hóa xã."],
      answer: 1,
      explain: "Từ năm 1985, tượng đài kỷ niệm và Bảo tàng Khởi nghĩa Ba Tơ được xây dựng liền kề địa điểm trước đây là sân vận động và Đồn Ba Tơ. Đây là nơi trưng bày nhiều hiện vật về cuộc khởi nghĩa."
    },
    {
      id: "q31", topic: "Căn cứ & hậu cần", siteId: "don-ba-to",
      text: "Đội lính khố xanh ở Đồn Ba Tơ do viên đồn trưởng người nước nào chỉ huy?",
      options: ["Người Nhật.", "Người Mỹ.", "Người Pháp.", "Người Anh."],
      answer: 2,
      explain: "Đồn Ba Tơ là nơi đóng quân của đội lính khố xanh do một viên đồn trưởng người Pháp chỉ huy, có nhiệm vụ kiểm soát châu Ba Tơ."
    },
    {
      id: "q32", topic: "Diễn biến khởi nghĩa", siteId: "don-ba-to",
      text: "Trước khi tiến công Đồn Ba Tơ, lực lượng khởi nghĩa đã đánh chiếm nơi nào trước?",
      options: ["Nha Kiểm lý.", "Bến Buôn.", "Bãi Hang Én.", "Núi Cao Muôn."],
      answer: 0,
      explain: "Lực lượng khởi nghĩa đánh chiếm Nha Kiểm lý trước, bắt sống viên kiểm lý Bùi Danh Ngũ, thu giữ vũ khí, ấn triện, hồ sơ và tài liệu. Sau đó mới tiến công Đồn Ba Tơ."
    },
    {
      id: "q33", topic: "Chuẩn bị & lãnh đạo", siteId: "don-ba-to",
      text: "Sự kiện nào xảy ra ngày 9/3/1945, ngay trước cuộc Khởi nghĩa Ba Tơ?",
      options: ["Pháp đầu hàng Mỹ.", "Chiến tranh kết thúc.", "Nhật rút khỏi Việt Nam.", "Nhật đảo chính Pháp."],
      answer: 3,
      explain: "Ngày 9/3/1945, Nhật đảo chính Pháp. Trước tình hình đó, Tỉnh ủy lâm thời Quảng Ngãi họp khẩn cấp tại nhà đồng chí Trần Quý Hai và quyết định phát động khởi nghĩa giành chính quyền tại Ba Tơ."
    },
    {
      id: "q34", topic: "Căn cứ & hậu cần", siteId: "don-ba-to",
      text: "Đồn Ba Tơ thuộc loại di tích nào?",
      options: ["Di tích cấp tỉnh.", "Di tích quốc gia đặc biệt.", "Di sản thế giới.", "Chưa được xếp hạng."],
      answer: 1,
      explain: "Đồn Ba Tơ là một trong 11 địa điểm thuộc Di tích quốc gia đặc biệt \"Địa điểm về cuộc khởi nghĩa Ba Tơ\", được xếp hạng theo Quyết định số 2082/QĐ-TTg ngày 25/12/2017."
    },
    {
      id: "q35", topic: "Diễn biến khởi nghĩa", siteId: "don-ba-to",
      text: "Khởi nghĩa Ba Tơ có ý nghĩa đặc biệt gì trong cả nước?",
      options: ["Là trận đánh lớn nhất lịch sử.", "Là cuộc khởi nghĩa cuối cùng năm 1945.", "Là cuộc khởi nghĩa vũ trang từng phần đầu tiên giành thắng lợi.", "Là nơi ký hiệp định hòa bình."],
      answer: 2,
      explain: "Khởi nghĩa Ba Tơ là cuộc khởi nghĩa vũ trang từng phần đầu tiên trong cả nước do Đảng lãnh đạo và giành thắng lợi, tạo dấu mốc quan trọng chuẩn bị cho Tổng khởi nghĩa tháng Tám năm 1945."
    },
      {
      id: "q36", topic: "Diễn biến khởi nghĩa", siteId: "bai-hang-en",
      text: "Bãi Hang Én gắn liền với sự kiện nào của Đội du kích Ba Tơ?",
      options: ["Lễ tuyên thệ của Đội du kích Ba Tơ.", "Trận đánh chiếm Đồn Ba Tơ.", "Lễ thành lập Tỉnh ủy lâm thời.", "Cuộc mít tinh ra mắt chính quyền."],
      answer: 0,
      explain: "Bãi Hang Én là nơi Đội du kích Ba Tơ tổ chức lễ tuyên thệ vào khuya ngày 14/3/1945, ba ngày sau khi khởi nghĩa thắng lợi."
    },
    {
      id: "q37", topic: "Diễn biến khởi nghĩa", siteId: "bai-hang-en",
      text: "Đội du kích Ba Tơ đã tuyên thệ lời thề nào tại Bãi Hang Én?",
      options: ["Quyết chiến quyết thắng.", "Đoàn kết là sức mạnh.", "Hy sinh vì Tổ quốc.", "Vì nhân dân phục vụ."],
      answer: 2,
      explain: "Tại Bãi Hang Én, toàn đội tuyên thệ “Hy sinh vì Tổ quốc”. Lời thề này trở thành động lực cho cán bộ, chiến sĩ và nhân dân Quảng Ngãi trong cuộc đấu tranh giải phóng dân tộc."
    },
    {
      id: "q38", topic: "Diễn biến khởi nghĩa", siteId: "bai-hang-en",
      text: "Sau lễ tuyên thệ, các chiến sĩ dùng lời thề “Hy sinh vì Tổ quốc” để làm gì?",
      options: ["Làm tên của đội.", "Viết lên cờ.", "Làm mật khẩu khi đánh trận.", "Thay cho lời chào khi gặp nhau."],
      answer: 3,
      explain: "Sau lễ tuyên thệ, Đội du kích Ba Tơ dùng lời thề “Hy sinh vì Tổ quốc” thay cho lời chào mỗi khi gặp nhau."
    },
    {
      id: "q39", topic: "Diễn biến khởi nghĩa", siteId: "bai-hang-en",
      text: "Lễ tuyên thệ tại Bãi Hang Én diễn ra vào thời gian nào?",
      options: ["Sáng 12/3/1945.", "Khuya 14/3/1945.", "Trưa 11/3/1945.", "Chiều 19/8/1945."],
      answer: 1,
      explain: "Lễ tuyên thệ diễn ra vào khuya ngày 14/3/1945. Trước đó, sáng 12/3/1945, Đội du kích Ba Tơ đã chính thức ra mắt tại sân vận động Ba Tơ."
    },
    {
      id: "q40", topic: "Chuẩn bị & lãnh đạo", siteId: "bai-hang-en",
      text: "Ai là người thay mặt Ban chỉ huy đọc lời tuyên bố trong lễ tuyên thệ?",
      options: ["Chính trị viên Nguyễn Đôn.", "Bí thư Trương Quang Giao.", "Đồng chí Trần Quý Hai.", "Đồng chí Huỳnh Tấu."],
      answer: 0,
      explain: "Chính trị viên Nguyễn Đôn đã thay mặt Ban chỉ huy đọc lời tuyên bố trong lễ tuyên thệ của Đội du kích Ba Tơ tại Bãi Hang Én."
    },
    {
      id: "q41", topic: "Căn cứ & hậu cần", siteId: "bai-hang-en",
      text: "Sau lễ tuyên thệ, Đội du kích Ba Tơ lùi về núi nào để xây dựng chiến khu?",
      options: ["Núi Bà Đen.", "Núi Ba Vì.", "Núi Cao Muôn.", "Núi Sam."],
      answer: 2,
      explain: "Sau lễ tuyên thệ, Đội du kích Ba Tơ lùi về vùng Cơ Nhất thuộc núi Cao Muôn (xã Ba Vinh) để xây dựng chiến khu, tích cực tập luyện rồi tiến về đồng bằng."
    },
    {
      id: "q42", topic: "Căn cứ & hậu cần", siteId: "bai-hang-en",
      text: "Đến tháng 5/1945, Đội du kích Ba Tơ chia thành mấy đại đội?",
      options: ["Một đại đội.", "Hai đại đội.", "Ba đại đội.", "Năm đại đội."],
      answer: 1,
      explain: "Tháng 5/1945, Đội du kích Ba Tơ chia thành hai đại đội: Đại đội Phan Đình Phùng xây dựng chiến khu ở Vĩnh Sơn (Sơn Tịnh) và Đại đội Hoàng Hoa Thám xây dựng chiến khu ở núi Lớn (Mộ Đức)."
    },
    {
      id: "q43", topic: "Căn cứ & hậu cần", siteId: "bai-hang-en",
      text: "Hai đại đội được tách ra từ Đội du kích Ba Tơ mang tên những ai?",
      options: ["Trần Hưng Đạo và Lê Lợi.", "Quang Trung và Lý Thường Kiệt.", "Bà Trưng và Bà Triệu.", "Phan Đình Phùng và Hoàng Hoa Thám."],
      answer: 3,
      explain: "Hai đại đội mang tên Phan Đình Phùng và Hoàng Hoa Thám, hai vị anh hùng nổi tiếng trong phong trào chống Pháp cuối thế kỷ XIX – đầu thế kỷ XX."
    },
    {
      id: "q44", topic: "Chuẩn bị & lãnh đạo", siteId: "bai-hang-en",
      text: "Trong lễ tuyên thệ, Chính trị viên Nguyễn Đôn kêu gọi đồng đội hãy nhìn những gì?",
      options: ["Núi cao, sông rộng, thác chảy.", "Biển xanh, cát trắng.", "Đồng lúa, cánh cò.", "Phố xá, đèn đường."],
      answer: 0,
      explain: "Nguyễn Đôn kêu gọi: “Các đồng chí hãy nhìn lấy núi cao, sông rộng, thác chảy bên chân ta.” Đây là cảnh núi sông hùng vĩ của Ba Tơ."
    },
    {
      id: "q45", topic: "Căn cứ & hậu cần", siteId: "bai-hang-en",
      text: "Bãi Hang Én là một trong bao nhiêu địa điểm thuộc Di tích quốc gia đặc biệt “Địa điểm về cuộc khởi nghĩa Ba Tơ”?",
      options: ["5 địa điểm.", "8 địa điểm.", "11 địa điểm.", "20 địa điểm."],
      answer: 2,
      explain: "Bãi Hang Én là một trong 11 địa điểm thuộc Di tích quốc gia đặc biệt “Địa điểm về cuộc khởi nghĩa Ba Tơ”, được xếp hạng theo Quyết định số 2082/QĐ-TTg ngày 25/12/2017."
    },
      {
      id: "q46", topic: "Diễn biến khởi nghĩa", siteId: "nha-tran-quy-hai",
      text: "Cuộc họp lịch sử của Tỉnh ủy lâm thời tại nhà đồng chí Trần Quý Hai diễn ra khi nào?",
      options: ["Sáng 12/3/1945.", "Đêm 10/3/1945.", "Khuya 14/3/1945.", "Ngày 2/9/1945."],
      answer: 1,
      explain: "Đêm 10/3/1945, ngay sau khi nhận tin Nhật đảo chính Pháp, Tỉnh ủy lâm thời Quảng Ngãi đã triệu tập cuộc họp khẩn cấp tại nhà đồng chí Trần Quý Hai."
    },
    {
      id: "q47", topic: "Chuẩn bị & lãnh đạo", siteId: "nha-tran-quy-hai",
      text: "Ai là người chủ trì cuộc họp khẩn cấp đêm 10/3/1945 tại nhà đồng chí Trần Quý Hai?",
      options: ["Đồng chí Phạm Kiệt.", "Đồng chí Nguyễn Đôn.", "Đồng chí Trương Quang Giao.", "Đồng chí Trần Quý Hai."],
      answer: 2,
      explain: "Đồng chí Trương Quang Giao, Bí thư Tỉnh ủy lâm thời, chủ trì cuộc họp. Cùng dự có các đồng chí Trần Lương, Trần Quý Hai, Phạm Kiệt, Nguyễn Đôn và Nguyễn Khoách."
    },
    {
      id: "q48", topic: "Chuẩn bị & lãnh đạo", siteId: "nha-tran-quy-hai",
      text: "Tên khai sinh của đồng chí Trần Quý Hai là gì?",
      options: ["Bùi Chấn.", "Trần Văn Hai.", "Nguyễn Văn Quý.", "Lê Văn Hai."],
      answer: 0,
      explain: "Đồng chí Trần Quý Hai có tên khai sinh là Bùi Chấn, bí danh Võ Văn Khế, sinh ngày 20/5/1913 tại xã Châu Sa, huyện Sơn Tịnh, Quảng Ngãi."
    },
    {
      id: "q49", topic: "Căn cứ & hậu cần", siteId: "nha-tran-quy-hai",
      text: "Ngôi nhà của đồng chí Trần Quý Hai ở Ba Tơ do ai dựng lên?",
      options: ["Thực dân Pháp.", "Quân Nhật.", "Chính quyền địa phương.", "Các chiến sĩ cách mạng bị an trí."],
      answer: 3,
      explain: "Tháng 11/1944, các chiến sĩ cách mạng bị an trí ở Ba Tơ đã cùng nhau dựng ngôi nhà này cho đồng chí Trần Quý Hai."
    },
    {
      id: "q50", topic: "Diễn biến khởi nghĩa", siteId: "nha-tran-quy-hai",
      text: "Cuộc họp tại nhà đồng chí Trần Quý Hai quyết định giành chính quyền bằng cách nào?",
      options: ["Đàm phán hòa bình với địch.", "Biện pháp kỳ tập (bất ngờ nổi dậy).", "Chờ quân Nhật rút đi.", "Bao vây lâu dài."],
      answer: 1,
      explain: "Hội nghị quyết định giành chính quyền tại châu lỵ Ba Tơ bằng “biện pháp kỳ tập”, tức là bất ngờ nổi dậy đánh chiếm đồn Khố Xanh và Nha Kiểm lý."
    },
    {
      id: "q51", topic: "Chuẩn bị & lãnh đạo", siteId: "nha-tran-quy-hai",
      text: "Năm 1974, đồng chí Trần Quý Hai được phong quân hàm gì?",
      options: ["Thiếu tướng.", "Đại tướng.", "Trung tướng.", "Thượng tướng."],
      answer: 2,
      explain: "Đồng chí Trần Quý Hai được phong quân hàm Trung tướng năm 1974 và được truy tặng Huân chương Sao Vàng năm 2008."
    },
    {
      id: "q52", topic: "Chuẩn bị & lãnh đạo", siteId: "nha-tran-quy-hai",
      text: "Đồng chí Trần Quý Hai từng giữ chức vụ nào dưới đây?",
      options: ["Thứ trưởng Bộ Quốc phòng.", "Bộ trưởng Bộ Giáo dục.", "Chủ tịch nước.", "Thủ tướng Chính phủ."],
      answer: 0,
      explain: "Đồng chí Trần Quý Hai từng giữ nhiều chức vụ quan trọng: Bí thư Tỉnh ủy Quảng Ngãi, Phó Tổng Tham mưu trưởng Quân đội nhân dân Việt Nam, Thứ trưởng Bộ Quốc phòng và Trưởng Ban Cơ yếu Trung ương."
    },
    {
      id: "q53", topic: "Tưởng niệm & tri ân", siteId: "nha-tran-quy-hai",
      text: "Năm 2023, tỉnh Quảng Ngãi phê duyệt dự án gì cho Nhà đồng chí Trần Quý Hai?",
      options: ["Phá bỏ để xây mới.", "Chuyển thành khách sạn.", "Chuyển đi nơi khác.", "Tu bổ, tôn tạo, chống xuống cấp."],
      answer: 3,
      explain: "Tháng 3/2023, UBND tỉnh Quảng Ngãi phê duyệt dự án tu bổ, tôn tạo, chống xuống cấp cho ba hạng mục: Chòi canh Suối Loa, Bãi Hang Én và Nhà đồng chí Trần Quý Hai."
    },
    {
      id: "q54", topic: "Căn cứ & hậu cần", siteId: "nha-tran-quy-hai",
      text: "Đồng chí Trần Quý Hai bị đưa về quản thúc tại Căng an trí Ba Tơ vào khoảng thời gian nào?",
      options: ["Năm 1930.", "Giữa năm 1944.", "Năm 1954.", "Năm 1975."],
      answer: 1,
      explain: "Giữa năm 1944, khi mãn hạn tù, đồng chí Trần Quý Hai bị thực dân Pháp đưa về quản thúc tại Căng an trí Ba Tơ."
    },
    {
      id: "q55", topic: "Diễn biến khởi nghĩa", siteId: "nha-tran-quy-hai",
      text: "Cuộc Khởi nghĩa Ba Tơ ngày 11/3/1945 giành thắng lợi trong bao lâu?",
      options: ["Chỉ trong một ngày.", "Một tuần.", "Một tháng.", "Một năm."],
      answer: 0,
      explain: "Ngày 11/3/1945, lực lượng khởi nghĩa chiếm Nha Kiểm lý và Đồn Khố Xanh, bộ máy cai trị của thực dân tan rã. Cuộc khởi nghĩa thắng lợi chỉ trong một ngày."
    },
      {
      id: "q56", topic: "Căn cứ & hậu cần", siteId: "nha-kiem-ly",
      text: "Trước năm 1945, Nha Kiểm lý ở Ba Tơ là nơi nào?",
      options: ["Trường học của làng.", "Chợ phiên của châu.", "Cơ quan cai trị của chính quyền thực dân – phong kiến.", "Bệnh viện của châu."],
      answer: 2,
      explain: "Trước năm 1945, Nha Kiểm lý là cơ quan cai trị của chính quyền thực dân – phong kiến tại châu Ba Tơ, nằm ở trung tâm châu lỵ Ba Tơ xưa."
    },
    {
      id: "q57", topic: "Căn cứ & hậu cần", siteId: "nha-kiem-ly",
      text: "Nha Kiểm lý là nơi làm việc của ai?",
      options: ["Viên kiểm lý.", "Vua triều Nguyễn.", "Toàn quyền Đông Dương.", "Đội trưởng du kích."],
      answer: 0,
      explain: "Nha Kiểm lý là nơi làm việc của viên kiểm lý, người đứng đầu bộ máy cai trị ở châu Ba Tơ."
    },
    {
      id: "q58", topic: "Diễn biến khởi nghĩa", siteId: "nha-kiem-ly",
      text: "Viên kiểm lý bị quân khởi nghĩa bắt sống tại Nha Kiểm lý tên là gì?",
      options: ["Trần Văn Tư.", "Lê Văn Năm.", "Nguyễn Văn Sáu.", "Bùi Danh Ngũ."],
      answer: 3,
      explain: "Quân khởi nghĩa bắt sống viên kiểm lý Bùi Danh Ngũ cùng các nha lại, khiến chính quyền cũ ở châu lỵ Ba Tơ nhanh chóng tan rã."
    },
    {
      id: "q59", topic: "Diễn biến khởi nghĩa", siteId: "nha-kiem-ly",
      text: "Lực lượng khởi nghĩa tiến vào Nha Kiểm lý ngày 11/3/1945 gồm bao nhiêu đồng chí (chưa kể quần chúng đi cùng)?",
      options: ["5 đồng chí.", "17 đồng chí.", "100 đồng chí.", "500 đồng chí."],
      answer: 1,
      explain: "Lực lượng khởi nghĩa gồm 17 đồng chí, cùng đông đảo quần chúng người Kinh và đồng bào Hrê, đã tiến vào Nha Kiểm lý trong đêm 11/3/1945."
    },
    {
      id: "q60", topic: "Diễn biến khởi nghĩa", siteId: "nha-kiem-ly",
      text: "Khi chiếm Nha Kiểm lý, quân khởi nghĩa đã tịch thu những gì?",
      options: ["Vũ khí, hồ sơ, tài liệu và con dấu.", "Lúa gạo và trâu bò.", "Vàng bạc châu báu.", "Xe cộ và tàu thuyền."],
      answer: 0,
      explain: "Quân khởi nghĩa tịch thu toàn bộ vũ khí, hồ sơ, tài liệu và con dấu của bộ máy cai trị, khống chế hoàn toàn chính quyền cũ ở châu lỵ."
    },
    {
      id: "q61", topic: "Diễn biến khởi nghĩa", siteId: "nha-kiem-ly",
      text: "Sau khi chiếm Nha Kiểm lý, quân khởi nghĩa chia thành mấy cánh để bao vây đồn Khố Xanh?",
      options: ["Một cánh.", "Hai cánh.", "Ba cánh.", "Năm cánh."],
      answer: 2,
      explain: "Quân khởi nghĩa chia ba cánh bao vây đồn Khố Xanh, vừa bắn chỉ thiên vừa kêu gọi đầu hàng, trong khi cơ sở cách mạng bên trong thuyết phục binh lính."
    },
    {
      id: "q62", topic: "Diễn biến khởi nghĩa", siteId: "nha-kiem-ly",
      text: "Khi cổng đồn Ba Tơ mở, quân khởi nghĩa đã kéo lên lá cờ nào?",
      options: ["Cờ tam tài.", "Cờ Nhật.", "Cờ trắng.", "Cờ đỏ sao vàng."],
      answer: 3,
      explain: "Khi cổng đồn mở, quân khởi nghĩa vào thu súng đạn, hạ cờ tam tài của Pháp xuống và kéo cờ đỏ sao vàng lên."
    },
    {
      id: "q63", topic: "Chuẩn bị & lãnh đạo", siteId: "nha-kiem-ly",
      text: "Dù chưa nhận được chỉ thị của Trung ương, Tỉnh ủy lâm thời Quảng Ngãi đã làm gì?",
      options: ["Chờ chỉ thị rồi mới hành động.", "Chủ động nắm bắt thời cơ, lãnh đạo khởi nghĩa.", "Hủy bỏ kế hoạch khởi nghĩa.", "Rút toàn bộ lực lượng vào rừng."],
      answer: 1,
      explain: "Dù chưa nhận được chỉ thị của Trung ương, Tỉnh ủy lâm thời và Chi bộ \"Căng an trí\" Ba Tơ đã chủ động nắm bắt thời cơ khi Nhật đảo chính Pháp và lãnh đạo khởi nghĩa."
    },
    {
      id: "q64", topic: "Chuẩn bị & lãnh đạo", siteId: "nha-kiem-ly",
      text: "Trưa 11/3/1945, Tỉnh ủy lâm thời họp và quyết định giành chính quyền ngay trong đêm tại địa điểm nào?",
      options: ["Chòi canh Suối Loa.", "Bãi Hang Én.", "Bến Buôn.", "Núi Cao Muôn."],
      answer: 0,
      explain: "Trưa 11/3/1945, tại chòi canh Suối Loa, Tỉnh ủy lâm thời quyết định giành chính quyền ở châu lỵ Ba Tơ ngay trong đêm và thành lập Ban lãnh đạo khởi nghĩa."
    },
    {
      id: "q65", topic: "Diễn biến khởi nghĩa", siteId: "nha-kiem-ly",
      text: "Ngày 14/8/1945, Đội du kích Ba Tơ tiến về đâu để cùng nhân dân khởi nghĩa giành chính quyền?",
      options: ["Hà Nội.", "Huế.", "Thị xã Quảng Ngãi.", "Sài Gòn."],
      answer: 2,
      explain: "Ngày 14/8/1945, Đội du kích Ba Tơ tiến về thị xã Quảng Ngãi, cùng nhân dân khởi nghĩa giành chính quyền trong Cách mạng Tháng Tám."
    },
      {
      id: "q66", topic: "Căn cứ & hậu cần", siteId: "song-lieng",
      text: "Trong thời kỳ chuẩn bị khởi nghĩa, cách mạng đã đặt cơ quan gì hoạt động lưu động trên sông Liêng?",
      options: ["Bệnh viện dã chiến.", "Cơ quan ấn loát (in ấn).", "Kho lương thực.", "Xưởng đóng thuyền."],
      answer: 1,
      explain: "Theo Đề cương tuyên truyền của tỉnh Quảng Ngãi, cách mạng đã sử dụng một cơ quan ấn loát (in ấn) lưu động trên sông Liêng để phục vụ công tác tuyên truyền."
    },
    {
      id: "q67", topic: "Chuẩn bị & lãnh đạo", siteId: "song-lieng",
      text: "Cơ quan ấn loát lưu động trên sông Liêng phục vụ cho công việc gì?",
      options: ["Buôn bán hàng hóa.", "Đánh bắt cá.", "Chở khách qua sông.", "Tuyên truyền, vận động quần chúng."],
      answer: 3,
      explain: "Cơ quan ấn loát lưu động trên sông Liêng phục vụ công tác tuyên truyền, vận động quần chúng của tổ chức cách mạng, ngay trong vòng kiểm soát của kẻ thù."
    },
    {
      id: "q68", topic: "Diễn biến khởi nghĩa", siteId: "song-lieng",
      text: "Chiều 14/3/1945, Đội du kích Ba Tơ vượt sang phía nào của sông Liêng?",
      options: ["Phía bắc.", "Phía nam.", "Phía đông.", "Phía tây."],
      answer: 0,
      explain: "Chiều 14/3/1945, Đội du kích Ba Tơ vượt sang phía bắc sông Liêng để hành quân lên căn cứ. Đến Bãi Hang Én, đội dừng lại làm lễ tuyên thệ."
    },
    {
      id: "q69", topic: "Căn cứ & hậu cần", siteId: "song-lieng",
      text: "Đội du kích Ba Tơ vượt sông Liêng ngày 14/3/1945 để làm gì?",
      options: ["Đi đánh đồn Ba Tơ.", "Về quê thăm gia đình.", "Hành quân lên căn cứ.", "Đi mua vũ khí."],
      answer: 2,
      explain: "Đội du kích Ba Tơ vượt sông Liêng để hành quân lên căn cứ như kế hoạch đã định. Vì vậy Khúc sông Liêng được xem là nơi bắt đầu chặng đường lên căn cứ của đội."
    },
    {
      id: "q70", topic: "Chuẩn bị & lãnh đạo", siteId: "song-lieng",
      text: "Chi bộ Đảng trong Căng an trí Ba Tơ được thành lập vào thời gian nào?",
      options: ["Năm 1930.", "Đầu năm 1942.", "Năm 1945.", "Năm 1954."],
      answer: 1,
      explain: "Dù bị thực dân Pháp quản thúc trong Căng an trí, các chiến sĩ cách mạng vẫn bí mật gây dựng tổ chức. Đầu năm 1942, chi bộ Đảng trong Căng an trí được thành lập."
    },
  
  {
  id: "q71", topic: "Vị trí & địa lý", siteId: "song-lieng",
  text: "Sông Liêng có chiều dài khoảng bao nhiêu km?",
  options: ["Khoảng 3 km.", "Khoảng 30 km.", "Khoảng 300 km.", "Khoảng 3.000 km."],
  answer: 1,
  explain: "Theo nội dung giới thiệu, Khúc sông Liêng có chiều dài khoảng 30 km."
  },
    {
      id: "q72", topic: "Vị trí & địa lý", siteId: "tuong-dai",
      text: "Tượng đài Khởi nghĩa Ba Tơ hiện nay nằm ở đâu?",
      options: ["Bến Buôn.", "Bãi Hang Én.", "Quảng trường 11/3.", "Núi Cao Muôn."],
      answer: 2,
      explain: "Tượng đài Khởi nghĩa Ba Tơ nằm tại Quảng trường 11/3, trung tâm xã Ba Tơ, tỉnh Quảng Ngãi. Tên quảng trường được đặt theo ngày nổ ra cuộc khởi nghĩa (11/3/1945)."
    },
    {
      id: "q73", topic: "Tìm hiểu bảo tàng", siteId: "tuong-dai",
      text: "Nhóm tượng chính của Tượng đài Khởi nghĩa Ba Tơ có bao nhiêu nhân vật?",
      options: ["5 nhân vật.", "2 nhân vật.", "10 nhân vật.", "28 nhân vật."],
      answer: 0,
      explain: "Tượng đài khắc họa Đội du kích Ba Tơ qua 5 nhân vật, đại diện cho lực lượng du kích và đồng bào các dân tộc tham gia khởi nghĩa, thể hiện sự đoàn kết giữa người Kinh và đồng bào Hrê."
    },
    {
      id: "q74", topic: "Tìm hiểu bảo tàng", siteId: "tuong-dai",
      text: "Tượng đài Khởi nghĩa Ba Tơ hiện nay được làm bằng chất liệu gì?",
      options: ["Gỗ.", "Đồng.", "Nhựa.", "Đá tự nhiên."],
      answer: 3,
      explain: "Tượng đài cũ năm 1985 làm bằng bê tông cốt thép. Khi xây mới giai đoạn 2010 – 2012, tượng được làm bằng đá tự nhiên và phóng lớn gấp hai lần. Toàn bộ công trình cao 17,9 m."
    },
    {
      id: "q75", topic: "Tìm hiểu bảo tàng", siteId: "tuong-dai",
      text: "Tượng đài Khởi nghĩa Ba Tơ bằng đá được khánh thành vào năm nào?",
      options: ["Năm 1945.", "Năm 2012.", "Năm 1975.", "Năm 2025."],
      answer: 1,
      explain: "Tượng đài được khánh thành ngày 30/10/2012, nhân kỷ niệm 40 năm Ngày giải phóng Ba Tơ (30/10/1972 – 30/10/2012)."
    },
    {
      id: "q76", topic: "Tưởng niệm & tri ân", siteId: "tuong-dai",
      text: "Hằng năm, lễ dâng hoa, dâng hương tại Tượng đài Khởi nghĩa Ba Tơ diễn ra vào ngày nào?",
      options: ["Ngày 2/9.", "Ngày 30/4.", "Ngày 11/3.", "Ngày 19/8."],
      answer: 2,
      explain: "Vào dịp ngày 11/3 hằng năm, Ngày Khởi nghĩa Ba Tơ, tại tượng đài diễn ra lễ dâng hoa, dâng hương. Ngày 11/3/2026 là lễ kỷ niệm 81 năm Khởi nghĩa Ba Tơ."
    },
    {
      id: "q77", topic: "Vị trí & địa lý", siteId: "san-van-dong",
      text: "Sân vận động Ba Tơ nằm trên con đường nào?",
      options: ["Đường 2/9.", "Đường 30/10.", "Đường 11/3.", "Đường 30/4."],
      answer: 1,
      explain: "Sân vận động Ba Tơ nằm trên đường 30/10, xã Ba Tơ, tỉnh Quảng Ngãi. Thời Pháp thuộc, đây là khu vực châu lỵ Ba Tơ."
    },
    {
      id: "q78", topic: "Vị trí & địa lý", siteId: "san-van-dong",
      text: "Sân vận động Ba Tơ cách trung tâm tỉnh Quảng Ngãi khoảng bao xa?",
      options: ["Khoảng 6 km.", "Khoảng 20 km.", "Khoảng 60 km.", "Khoảng 600 km."],
      answer: 2,
      explain: "Sân vận động Ba Tơ cách trung tâm tỉnh Quảng Ngãi khoảng 60 km về phía Tây Nam."
    },
    {
      id: "q79", topic: "Chuẩn bị & lãnh đạo", siteId: "san-van-dong",
      text: "Đầu năm 1942, ai làm Bí thư chi bộ Đảng trong Căng an trí Ba Tơ?",
      options: ["Đồng chí Huỳnh Tấu.", "Đồng chí Phạm Kiệt.", "Đồng chí Trần Quý Hai.", "Đồng chí Nguyễn Khoách."],
      answer: 0,
      explain: "Đầu năm 1942, chi bộ Đảng trong Căng an trí Ba Tơ được thành lập, gồm 5 đảng viên, do đồng chí Huỳnh Tấu làm Bí thư."
    },
    {
      id: "q80", topic: "Chuẩn bị & lãnh đạo", siteId: "san-van-dong",
      text: "Thực dân Pháp lập Căng an trí Ba Tơ để làm gì?",
      options: ["Làm trường học.", "Làm chợ buôn bán.", "Làm nơi nghỉ dưỡng.", "Quản thúc các chiến sĩ cách mạng."],
      answer: 3,
      explain: "Thực dân Pháp lập Căng an trí Ba Tơ để quản thúc các chiến sĩ cách mạng. Dù bị kiểm soát gắt gao, các chiến sĩ vẫn bí mật hoạt động và lập chi bộ Đảng."
    },
    {
      id: "q81", topic: "Diễn biến khởi nghĩa", siteId: "san-van-dong",
      text: "Sau khi khởi nghĩa thắng lợi, hàng nghìn đồng bào tập trung tại Sân vận động Ba Tơ để làm gì?",
      options: ["Xem thi đấu bóng đá.", "Dự cuộc mít tinh lớn.", "Họp chợ phiên.", "Xem văn nghệ."],
      answer: 1,
      explain: "Hàng nghìn đồng bào Kinh – Thượng tập trung tại Sân vận động Ba Tơ dự cuộc mít tinh lớn, cùng thề quyết tâm bảo vệ thành quả cách mạng."
    },
    {
      id: "q82", topic: "Diễn biến khởi nghĩa", siteId: "san-van-dong",
      text: "Ai là người chủ trì cuộc mít tinh lớn tại Sân vận động Ba Tơ?",
      options: ["Đồng chí Nguyễn Đôn.", "Đồng chí Trương Quang Giao.", "Đồng chí Phạm Kiệt.", "Đồng chí Huỳnh Tấu."],
      answer: 2,
      explain: "Cuộc mít tinh tại Sân vận động Ba Tơ do đồng chí Phạm Kiệt chủ trì. Đồng chí cũng là Đội trưởng Đội du kích Ba Tơ."
    },
    {
      id: "q83", topic: "Lịch sử khởi nghĩa", siteId: "san-van-dong",
      text: "Ủy ban nhân dân cách mạng Ba Tơ ra mắt sáng 12/3/1945 là chính quyền cách mạng cấp huyện đầu tiên ở đâu?",
      options: ["Ở tỉnh Quảng Ngãi.", "Ở Hà Nội.", "Ở Huế.", "Ở Sài Gòn."],
      answer: 0,
      explain: "Rạng sáng 12/3/1945, Ủy ban nhân dân cách mạng Ba Tơ ra mắt đồng bào. Đây là chính quyền cách mạng cấp huyện đầu tiên ở Quảng Ngãi."
    },
    {
      id: "q84", topic: "Căn cứ & hậu cần", siteId: "san-van-dong",
      text: "Khi mới thành lập, Đội du kích Ba Tơ có bao nhiêu khẩu súng?",
      options: ["2 khẩu.", "10 khẩu.", "1.000 khẩu.", "24 khẩu."],
      answer: 3,
      explain: "Sáng 12/3/1945, Đội du kích Ba Tơ ra đời với 28 đồng chí và 24 khẩu súng. Đây là đội du kích đầu tiên do Đảng thành lập ở Nam Trung Bộ."
    },
    {
      id: "q85", topic: "Lịch sử khởi nghĩa", siteId: "san-van-dong",
      text: "Đội du kích Ba Tơ là tiền thân của lực lượng vũ trang nào?",
      options: ["Quân khu 1.", "Quân khu 5.", "Quân khu 7.", "Quân khu 9."],
      answer: 1,
      explain: "Từ 28 chiến sĩ ban đầu, Đội du kích Ba Tơ phát triển lên hàng nghìn đội viên, trở thành lực lượng nòng cốt trong Tổng khởi nghĩa tháng 8/1945 ở Quảng Ngãi và là tiền thân của lực lượng vũ trang Quân khu 5."
    },
    {
      id: "q86", topic: "Lịch sử khởi nghĩa", siteId: "san-van-dong",
      text: "Sân vận động Ba Tơ ghi dấu sự kiện lịch sử nào?",
      options: ["Lễ tuyên thệ “Hy sinh vì Tổ quốc”.", "Cuộc họp thành lập Tỉnh ủy lâm thời.", "Sự ra mắt của chính quyền cách mạng và Đội du kích Ba Tơ.", "Trận đánh cuối cùng năm 1975."],
      answer: 2,
      explain: "Sân vận động Ba Tơ ghi dấu sự ra mắt của chính quyền cách mạng và Đội du kích Ba Tơ. Lễ tuyên thệ “Hy sinh vì Tổ quốc” là một sự kiện khác, diễn ra sau đó tại Bãi Hang Én."
    },
      {
      id: "q87", topic: "Tưởng niệm & tri ân", siteId: "nghia-trang-liet-si",
      text: "Hiện nay, danh tính hài cốt liệt sĩ chưa rõ tên tại Nghĩa trang Liệt sĩ Ba Tơ được xác định bằng cách nào?",
      options: ["Đoán theo vị trí ngôi mộ.", "Hỏi người dân trong làng.", "Lấy mẫu sinh phẩm để giám định ADN.", "Xem bia mộ cũ."],
      answer: 2,
      explain: "Công tác xác định danh tính hài cốt liệt sĩ đang được thực hiện bằng cách lấy mẫu sinh phẩm để giám định ADN. Đội lấy mẫu số 5 đã lấy mẫu tại 298/420 phần mộ chưa xác định được danh tính."
    },
    {
      id: "q88", topic: "Tưởng niệm & tri ân", siteId: "nghia-trang-liet-si",
      text: "Tháng 9/2026, trong một ngôi mộ liệt sĩ ở khu B, người ta tìm thấy chiếc ví da mang tên ai?",
      options: ["Nguyễn Văn An.", "Trần Văn Bình.", "Lê Văn Cường.", "Đinh Xuân Mễ."],
      answer: 3,
      explain: "Tại mộ 12, hàng 1, khu B, đội lấy mẫu tìm thấy chiếc ví da mang tên Đinh Xuân Mễ. Tuy nhiên đây mới là manh mối, muốn xác định danh tính cần đối chiếu hồ sơ và có kết quả giám định ADN."
    },
    {
      id: "q89", topic: "Kháng chiến chống Mỹ", siteId: "nghia-trang-liet-si",
      text: "Huyện Ba Tơ được giải phóng hoàn toàn vào năm nào?",
      options: ["Năm 1945.", "Năm 1972.", "Năm 1975.", "Năm 1954."],
      answer: 1,
      explain: "Từ 15/9 đến 30/10/1972, sau 45 ngày đêm chiến đấu, quân và dân Ba Tơ tiêu diệt Trung tâm biệt kích Đá Bàn, giải phóng hoàn toàn huyện Ba Tơ."
    },
    {
      id: "q90", topic: "Kháng chiến chống Mỹ", siteId: "nghia-trang-liet-si",
      text: "Bác sĩ Đặng Thùy Trâm từng phụ trách bệnh xá nào?",
      options: ["Bệnh xá Đức Phổ.", "Bệnh xá Ba Tơ.", "Bệnh viện Bạch Mai.", "Bệnh xá Sơn Hà."],
      answer: 0,
      explain: "Bác sĩ Đặng Thùy Trâm phụ trách Bệnh xá Đức Phổ và hy sinh ngày 22/6/1970 tại Khe Nước Lạnh. Năm 2026, 5 hài cốt liệt sĩ được quy tập tại khu vực bệnh xá này và an táng tại Nghĩa trang Liệt sĩ Ba Tơ."
    },
    {
      id: "q91", topic: "Tưởng niệm & tri ân", siteId: "nghia-trang-liet-si",
      text: "Chiến dịch tìm kiếm, quy tập và xác định danh tính liệt sĩ được cả nước triển khai từ năm 2026 có tên là gì?",
      options: ["Chiến dịch 100 ngày.", "Chiến dịch Mùa hè xanh.", "Chiến dịch 500 ngày đêm.", "Chiến dịch 1.000 ngày."],
      answer: 2,
      explain: "“Chiến dịch 500 ngày đêm” tìm kiếm, quy tập và xác định danh tính liệt sĩ kéo dài từ 15/3/2026 đến 27/7/2027."
    },
    
  ]
};