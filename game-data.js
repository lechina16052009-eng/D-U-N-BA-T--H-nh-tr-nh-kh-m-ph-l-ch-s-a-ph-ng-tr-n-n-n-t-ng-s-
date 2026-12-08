/* ============================================================
   game-data.js – DỮ LIỆU RIÊNG CỦA GAME
   ------------------------------------------------------------

     1. ĐÚNG / SAI      (mảng  tf    )  – đọc một câu khẳng định,
                                          bấm ĐÚNG hoặc SAI.
     2. CHỌN NHIỀU      (mảng  multi )  – một câu có nhiều đáp án
                                          đúng, phải chọn đủ và
                                          không chọn thừa.
     3. XẾP THỨ TỰ      (mảng  order )  – bấm các mốc sự kiện theo
                                          đúng trình tự thời gian.

   CÁCH THÊM CÂU HỎI (không cần biết lập trình):
   - Copy một khối { ... }, dán xuống dưới, đổi id cho khác đi.
   - s      : id di tích trong data.js (vd "don-ba-to"). Để null
              nếu là câu hỏi chung, không gắn di tích nào.
   - topic  : nên dùng đúng các chủ đề đã có trong data.js để
              phần thống kê gộp chung được:
              "Diễn biến khởi nghĩa" · "Chuẩn bị & lãnh đạo" ·
              "Căn cứ & hậu cần" · "Lịch sử khởi nghĩa" ·
              "Vị trí & địa lý" · "Tìm hiểu bảo tàng" ·
              "Kháng chiến chống Mỹ" · "Tưởng niệm & tri ân"
   - lv     : độ khó 1 dễ · 2 vừa · 3 khó (ảnh hưởng điểm & sát thương)
   - explain: lời giải hiện ra sau khi trả lời. Nên ghi rõ mốc thời
              gian, con số để người chơi nhớ được.

  
   ============================================================ */

const GAME_DATA = {

  /* ============================================================
     BIỂU TƯỢNG CHO TỪNG DI TÍCH
     Dùng cho thẻ di tích trong game. Thiếu thì game lấy
     biểu tượng mặc định theo nhóm (category).
     ============================================================ */
  icons: {
    "lo-gach-nuoc-nang":  "🧱",
    "nha-tran-quy-hai":   "🏚️",
    "don-ba-to":          "🏯",
    "nha-kiem-ly":        "⚖️",
    "san-van-dong":       "🏟️",
    "song-lieng":         "🌊",
    "bai-hang-en":        "🕳️",
    "bao-tang":           "🏛️",
    "tuong-dai":          "🗿",
    "nghia-trang-liet-si":"🕯️",
    "da-ban":             "🪨"
  },
  iconsByCategory: {
    "khoi-nghia": "🚩",
    "can-cu":     "⛰️",
    "tuong-niem": "🕯️",
    "chong-my":   "⭐"
  },

  /* ============================================================
     1. CÂU HỎI ĐÚNG / SAI
     ============================================================ */
  tf: [

    /* ---------- Lò Gạch Nước Năng ---------- */
    { id:"tf01", s:"lo-gach-nuoc-nang", topic:"Chuẩn bị & lãnh đạo", lv:1,
      text:"Cuối tháng 12/1944, Tỉnh ủy lâm thời Quảng Ngãi được thành lập lại tại lò gạch bên suối Nước Năng.",
      answer:true,
      explain:"Đúng. Cuối tháng 12/1944, tại lò gạch bên suối Nước Năng, Tỉnh ủy lâm thời Quảng Ngãi được thành lập lại gồm 5 đồng chí, do Trương Quang Giao làm Bí thư." },

    { id:"tf02", s:"lo-gach-nuoc-nang", topic:"Chuẩn bị & lãnh đạo", lv:2,
       text:"Đồng chí Huỳnh Tấu là Bí thư của Tỉnh ủy lâm thời được thành lập lại tại Lò gạch Nước Năng.",
       answer:false,
       explain:"Sai. Tỉnh ủy lâm thời thành lập lại tại Lò gạch Nước Năng cuối tháng 12/1944 gồm 5 đồng chí: Trương Quang Giao (Bí thư), Trần Quý Hai, Trần Lương, Phạm Kiệt và Nguyễn Đôn. Đồng chí Huỳnh Tấu gắn với giai đoạn trước đó: đầu năm 1942 ông lập chi bộ 5 đảng viên trong Căng an trí Ba Tơ và làm Bí thư, sau đó làm Bí thư Tỉnh ủy lâm thời ĐẦU TIÊN — được thành lập tại hội nghị cán bộ ở trại tằm đồng chí Trần Toại, Trường An (xã Ba Động), chứ không phải tại Lò gạch Nước Năng." },

    { id:"tf03", s:"lo-gach-nuoc-nang", topic:"Chuẩn bị & lãnh đạo", lv:2,
      text:"Trong Tỉnh ủy lâm thời thành lập lại tại Lò gạch Nước Năng, đồng chí Trần Lương được phân công phụ trách quân sự.",
      answer:false,
      explain:"Sai. Người phụ trách quân sự là đồng chí Phạm Kiệt. Đồng chí Trương Quang Giao vừa làm Bí thư vừa lãnh đạo Ủy ban Vận động Cứu quốc tỉnh." },

    { id:"tf04", s:"lo-gach-nuoc-nang", topic:"Lịch sử khởi nghĩa", lv:3,
      text:"Quần thể các địa điểm về cuộc khởi nghĩa Ba Tơ được xếp hạng Di tích quốc gia đặc biệt vào năm 1980.",
      answer:false,
      explain:"Sai. Năm 1980 (Quyết định số 92-VHTT/QĐ ngày 10/7/1980) di tích được xếp hạng cấp quốc gia. Phải đến Quyết định số 2082/QĐ-TTg ngày 25/12/2017 mới được xếp hạng Di tích quốc gia đặc biệt." },

    { id:"tf05", s:"lo-gach-nuoc-nang", topic:"Lịch sử khởi nghĩa", lv:2,
      text:"Di tích quốc gia đặc biệt “Địa điểm về cuộc khởi nghĩa Ba Tơ” gồm 11 điểm.",
      answer:true,
      explain:"Đúng. 11 điểm gồm: Khúc sông Liêng, Lò gạch Nước Năng, Nhà đồng chí Trần Quý Hai, Chòi canh Suối Loa, Đồn Ba Tơ, Nha Kiểm lý, Sân vận động Ba Tơ, Bãi Hang Én, Bến Buôn, Chiến khu Nước Lá – Hang Voọt Rệp và Chiến khu Núi Cao Muôn." },

    { id:"tf06", s:"lo-gach-nuoc-nang", topic:"Chuẩn bị & lãnh đạo", lv:3,
      text:"Để tránh sự theo dõi của địch, chi bộ đầu tiên do đồng chí Nguyễn Đôn lập ra đã lấy tên là “Ủy ban vận động cách mạng”.",
      answer:true,
      explain:"Đúng. Đồng chí Nguyễn Đôn cùng hai đồng chí Nguyễn Khoách và Phạm Sanh lập chi bộ, lấy tên “Ủy ban vận động cách mạng” để che mắt địch." },

    /* ---------- Nhà đồng chí Trần Quý Hai ---------- */
    { id:"tf07", s:"nha-tran-quy-hai", topic:"Diễn biến khởi nghĩa", lv:1,
      text:"Đêm 10/3/1945, Tỉnh ủy lâm thời Quảng Ngãi họp khẩn cấp tại nhà đồng chí Trần Quý Hai.",
      answer:true,
      explain:"Đúng. Nhận tin Nhật đảo chính Pháp ngày 9/3/1945, đêm 10/3/1945 Tỉnh ủy lâm thời triệu tập cuộc họp khẩn cấp tại ngôi nhà này và quyết định phát động khởi nghĩa." },

    { id:"tf08", s:"nha-tran-quy-hai", topic:"Chuẩn bị & lãnh đạo", lv:2,
      text:"Cuộc họp đêm 10/3/1945 tại nhà đồng chí Trần Quý Hai do chính đồng chí Trần Quý Hai chủ trì.",
      answer:false,
      explain:"Sai. Người chủ trì là đồng chí Trương Quang Giao, Bí thư Tỉnh ủy lâm thời. Cùng dự có các đồng chí Trần Lương, Trần Quý Hai, Phạm Kiệt, Nguyễn Đôn và Nguyễn Khoách." },

    { id:"tf09", s:"nha-tran-quy-hai", topic:"Chuẩn bị & lãnh đạo", lv:2,
      text:"Võ Văn Khế là tên khai sinh của đồng chí Trần Quý Hai.",
      answer:false,
      explain:"Sai. Võ Văn Khế là BÍ DANH. Tên khai sinh của ông là Bùi Chấn, sinh ngày 20/5/1913 tại xã Châu Sa, huyện Sơn Tịnh (nay là xã Tịnh Châu, thành phố Quảng Ngãi)." },

    { id:"tf10", s:"nha-tran-quy-hai", topic:"Căn cứ & hậu cần", lv:2,
      text:"Ngôi nhà của đồng chí Trần Quý Hai ở Ba Tơ do chính quyền thực dân Pháp dựng lên để quản thúc ông.",
      answer:false,
      explain:"Sai. Tháng 11/1944, chính các chiến sĩ cách mạng bị an trí ở Ba Tơ đã cùng nhau dựng ngôi nhà này." },

    { id:"tf11", s:"nha-tran-quy-hai", topic:"Diễn biến khởi nghĩa", lv:3,
      text:"Theo kế hoạch ban đầu, lực lượng khởi nghĩa sẽ cướp đồn Khố Xanh trước rồi mới đánh chiếm Nha Kiểm lý, nhưng trên thực tế thứ tự diễn ra ngược lại.",
      answer:true,
      explain:"Đúng. Hội nghị quyết định dùng “biện pháp kỳ tập”: bất ngờ nổi dậy cướp đồn Khố Xanh rồi đánh Nha Kiểm lý. Thực tế Nha Kiểm lý bị đánh chiếm trước, sau đó mới đến đồn Ba Tơ." },

    { id:"tf12", s:"nha-tran-quy-hai", topic:"Chuẩn bị & lãnh đạo", lv:3,
      text:"Đồng chí Trần Quý Hai được phong quân hàm Trung tướng năm 1974 và được truy tặng Huân chương Sao Vàng năm 2008.",
      answer:true,
      explain:"Đúng. Ông từng là Bí thư Tỉnh ủy Quảng Ngãi, Phó Tổng Tham mưu trưởng Quân đội nhân dân Việt Nam, Thứ trưởng Bộ Quốc phòng, Trưởng Ban Cơ yếu Trung ương; được phong Trung tướng năm 1974 và truy tặng Huân chương Sao Vàng năm 2008." },

    /* ---------- Đồn Ba Tơ ---------- */
    { id:"tf13", s:"don-ba-to", topic:"Căn cứ & hậu cần", lv:1,
      text:"Đồn Ba Tơ còn được gọi là Đồn Khố Xanh.",
      answer:true,
      explain:"Đúng. Đây là nơi đóng quân của đội lính khố xanh, do một viên đồn trưởng người Pháp chỉ huy, có nhiệm vụ kiểm soát châu Ba Tơ." },

    { id:"tf14", s:"don-ba-to", topic:"Diễn biến khởi nghĩa", lv:2,
      text:"Khi lực lượng khởi nghĩa tiến công, lính khố xanh trong Đồn Ba Tơ đã chống trả đến người cuối cùng.",
      answer:false,
      explain:"Sai. Toàn bộ lính khố xanh trong đồn đã đầu hàng. Lực lượng khởi nghĩa bắt giữ 28 lính khố xanh, thu 17 khẩu súng, 50 hòm đạn cùng nhiều quân trang, quân dụng." },

    { id:"tf15", s:"don-ba-to", topic:"Căn cứ & hậu cần", lv:2,
      text:"Phía sau Đồn Ba Tơ là khúc sông Liêng, nơi du kích dùng thuyền chở vũ khí và chiến lợi phẩm về căn cứ.",
      answer:true,
      explain:"Đúng. Đồn nằm sát khúc sông Liêng; sau khởi nghĩa, du kích địa phương dùng thuyền chở vũ khí và chiến lợi phẩm theo khúc sông này về căn cứ." },

    { id:"tf16", s:"don-ba-to", topic:"Lịch sử khởi nghĩa", lv:2,
      text:"Khởi nghĩa Ba Tơ là cuộc khởi nghĩa vũ trang từng phần đầu tiên trong cả nước do Đảng lãnh đạo và giành thắng lợi.",
      answer:true,
      explain:"Đúng. Đây là dấu mốc quan trọng trong quá trình chuẩn bị cho Tổng khởi nghĩa tháng Tám năm 1945 và mở đường cho Cách mạng Tháng Tám ở Quảng Ngãi." },

    { id:"tf18", s:"don-ba-to", topic:"Chuẩn bị & lãnh đạo", lv:1,
      text:"Đội du kích Ba Tơ khi mới thành lập do đồng chí Nguyễn Đôn làm Đội trưởng và đồng chí Phạm Kiệt làm Chính trị viên.",
      answer:false,
      explain:"Sai, hai vai trò bị đổi chỗ. Đội gồm 28 chiến sĩ, do PHẠM KIỆT làm Đội trưởng và NGUYỄN ĐÔN làm Chính trị viên; đội là tiền thân của lực lượng vũ trang Liên khu V." },

    /* ---------- Nha Kiểm Lý ---------- */
    { id:"tf19", s:"nha-kiem-ly", topic:"Diễn biến khởi nghĩa", lv:1,
      text:"Viên kiểm lý bị quân khởi nghĩa bắt sống tại Nha Kiểm lý là Bùi Danh Ngũ.",
      answer:true,
      explain:"Đúng. Quân khởi nghĩa bắt sống viên kiểm lý Bùi Danh Ngũ cùng các nha lại, tịch thu toàn bộ vũ khí, hồ sơ, tài liệu và con dấu." },

    { id:"tf20", s:"nha-kiem-ly", topic:"Diễn biến khởi nghĩa", lv:2,
     text:"Sau khi chiếm Nha Kiểm lý, quân khởi nghĩa tiến sang đồn Ba Tơ; khi cổng đồn được mở, họ hạ cờ tam tài của Pháp và kéo lên cờ đỏ sao vàng.",
     answer:true,
     explain:"Đúng. Chiếm xong Nha Kiểm lý, quân khởi nghĩa chia ba cánh bao vây đồn Khố Xanh, vừa bắn chỉ thiên vừa kêu gọi đầu hàng. Khi cổng đồn mở, họ vào thu súng đạn, hạ cờ tam tài và kéo cờ đỏ sao vàng lên." },

    { id:"tf21", s:"nha-kiem-ly", topic:"Chuẩn bị & lãnh đạo", lv:3,
      text:"Tỉnh ủy lâm thời Quảng Ngãi chỉ phát động khởi nghĩa sau khi đã nhận được chỉ thị của Trung ương Đảng.",
      answer:false,
      explain:"Sai. Dù chưa nhận được chỉ thị của Trung ương, Tỉnh ủy lâm thời và Chi bộ “Căng an trí” Ba Tơ đã chủ động nắm bắt thời cơ khi Nhật đảo chính Pháp và lãnh đạo khởi nghĩa." },

    { id:"tf22", s:"nha-kiem-ly", topic:"Diễn biến khởi nghĩa", lv:2,
      text:"Sau khi chiếm Nha Kiểm lý, quân khởi nghĩa chia hai cánh bao vây đồn Khố Xanh.",
      answer:false,
      explain:"Sai. Quân khởi nghĩa chia BA cánh bao vây đồn, vừa bắn chỉ thiên vừa kêu gọi đầu hàng, trong khi cơ sở cách mạng bên trong thuyết phục binh lính." },

    { id:"tf23", s:"nha-kiem-ly", topic:"Diễn biến khởi nghĩa", lv:3,
      text:"Lực lượng trực tiếp tiến vào Nha Kiểm lý ngày 11/3/1945 gồm 28 đồng chí.",
      answer:false,
      explain:"Sai. Lực lượng khởi nghĩa tiến vào Nha Kiểm lý gồm 17 đồng chí, cùng đông đảo quần chúng người Kinh và đồng bào Hrê. Con số 28 là số chiến sĩ của Đội du kích Ba Tơ khi thành lập." },

    { id:"tf24", s:"nha-kiem-ly", topic:"Lịch sử khởi nghĩa", lv:2,
      text:"Ngày 14/8/1945, Đội du kích Ba Tơ tiến về thị xã Quảng Ngãi, cùng nhân dân khởi nghĩa giành chính quyền.",
      answer:true,
      explain:"Đúng. Đội du kích Ba Tơ trở thành lực lượng nòng cốt giành chính quyền ở Quảng Ngãi trong Cách mạng Tháng Tám." },

    /* ---------- Sân vận động Ba Tơ ---------- */
    { id:"tf25", s:"san-van-dong", topic:"Lịch sử khởi nghĩa", lv:2,
      text:"Ủy ban nhân dân cách mạng Ba Tơ ra mắt rạng sáng 12/3/1945 là chính quyền cách mạng cấp huyện đầu tiên ở Quảng Ngãi.",
      answer:true,
      explain:"Đúng. Đây là chính quyền cách mạng cấp huyện đầu tiên ở Quảng Ngãi, ra mắt đồng bào rạng sáng 12/3/1945." },

    { id:"tf26", s:"san-van-dong", topic:"Căn cứ & hậu cần", lv:2,
      text:"Khi ra đời sáng 12/3/1945, Đội du kích Ba Tơ có 28 đồng chí và 28 khẩu súng.",
      answer:false,
      explain:"Sai. Đội có 28 đồng chí nhưng chỉ 24 khẩu súng – đội du kích đầu tiên do Đảng thành lập ở Nam Trung Bộ." },

    { id:"tf27", s:"san-van-dong", topic:"Diễn biến khởi nghĩa", lv:2,
      text:"Lễ tuyên thệ “Hy sinh vì Tổ quốc” của Đội du kích Ba Tơ diễn ra ngay tại Sân vận động Ba Tơ.",
      answer:false,
      explain:"Sai. Tại sân vận động là cuộc mít tinh ra mắt chính quyền cách mạng và Đội du kích. Lễ tuyên thệ “Hy sinh vì Tổ quốc” diễn ra sau đó, tại Bãi Hang Én ngày 14/3/1945." },

    { id:"tf28", s:"san-van-dong", topic:"Vị trí & địa lý", lv:1,
      text:"Sân vận động Ba Tơ nằm trên đường 30/10, cách trung tâm tỉnh Quảng Ngãi khoảng 60 km về phía Tây Nam.",
      answer:true,
      explain:"Đúng. Thời Pháp thuộc, đây là khu vực châu lỵ Ba Tơ. Nay sân vận động nằm trên đường 30/10, xã Ba Tơ." },

    { id:"tf29", s:"san-van-dong", topic:"Chuẩn bị & lãnh đạo", lv:2,
      text:"Cuộc mít tinh lớn tại Sân vận động Ba Tơ do đồng chí Trương Quang Giao chủ trì.",
      answer:false,
      explain:"Sai. Cuộc mít tinh do đồng chí PHẠM KIỆT – Đội trưởng Đội du kích Ba Tơ – chủ trì. Đồng chí Trương Quang Giao là người chủ trì cuộc họp đêm 10/3/1945 tại nhà đồng chí Trần Quý Hai." },

    { id:"tf30", s:"san-van-dong", topic:"Chuẩn bị & lãnh đạo", lv:3,
      text:"Chi bộ Đảng trong Căng an trí Ba Tơ được thành lập đầu năm 1942, gồm 5 đảng viên.",
      answer:true,
      explain:"Đúng. Đầu năm 1942, chi bộ Đảng trong Căng an trí Ba Tơ được thành lập gồm 5 đảng viên, do đồng chí Huỳnh Tấu làm Bí thư." },

    /* ---------- Sông Liêng ---------- */
    { id:"tf31", s:"song-lieng", topic:"Căn cứ & hậu cần", lv:2,
      text:"Trên sông Liêng, cách mạng đã sử dụng một cơ quan ấn loát lưu động để phục vụ công tác tuyên truyền.",
      answer:true,
      explain:"Đúng. Theo Đề cương tuyên truyền của tỉnh Quảng Ngãi, cách mạng đã dùng một cơ quan ấn loát (in ấn) lưu động trên sông Liêng, in truyền đơn và tài liệu của Mặt trận Việt Minh." },

    { id:"tf32", s:"song-lieng", topic:"Diễn biến khởi nghĩa", lv:2,
      text:"Chiều 14/3/1945, Đội du kích Ba Tơ vượt sang phía nam sông Liêng để hành quân lên căn cứ.",
      answer:false,
      explain:"Sai. Đội du kích vượt sang phía BẮC sông Liêng để hành quân lên căn cứ; đến Bãi Hang Én thì dừng lại làm lễ tuyên thệ." },

    { id:"tf33", s:"song-lieng", topic:"Vị trí & địa lý", lv:2,
      text:"Sông Liêng chỉ là một con suối nhỏ, dài khoảng 3 km.",
      answer:false,
      explain:"Sai. Sông Liêng dài khoảng 30 km, chảy qua khu vực châu lỵ Ba Tơ xưa – nơi diễn ra cuộc Khởi nghĩa Ba Tơ năm 1945." },

    { id:"tf34", s:"song-lieng", topic:"Vị trí & địa lý", lv:3,
      text:"Xã Ba Tơ hiện nay được thành lập từ ngày 1/7/2025, trên cơ sở thị trấn Ba Tơ, xã Ba Cung và xã Ba Bích.",
      answer:true,
      explain:"Đúng. Xã Ba Tơ được thành lập ngày 1/7/2025 theo Nghị quyết số 1677/NQ-UBTVQH15 của Ủy ban Thường vụ Quốc hội." },

    /* ---------- Bãi Hang Én ---------- */
    { id:"tf35", s:"bai-hang-en", topic:"Diễn biến khởi nghĩa", lv:1,
      text:"Tại Bãi Hang Én, Đội du kích Ba Tơ đã tuyên thệ lời thề “Hy sinh vì Tổ quốc”.",
      answer:true,
      explain:"Đúng. Khuya ngày 14/3/1945, tại Bãi Hang Én, toàn đội tuyên thệ “Hy sinh vì Tổ quốc”; sau lễ, các chiến sĩ dùng lời thề này thay cho lời chào khi gặp nhau." },

    { id:"tf36", s:"bai-hang-en", topic:"Căn cứ & hậu cần", lv:2,
      text:"Ngay sau lễ tuyên thệ, Đội du kích Ba Tơ lùi về núi Lớn (Mộ Đức) để xây dựng chiến khu.",
      answer:false,
      explain:"Sai. Đội lùi về vùng Cơ Nhất thuộc núi CAO MUÔN (xã Ba Vinh). Núi Lớn (Mộ Đức) là nơi Đại đội Hoàng Hoa Thám xây dựng chiến khu, từ tháng 5/1945." },

    { id:"tf37", s:"bai-hang-en", topic:"Căn cứ & hậu cần", lv:3,
      text:"Đến tháng 5/1945, Đội du kích Ba Tơ chia thành ba đại đội mang tên Phan Đình Phùng, Hoàng Hoa Thám và Quang Trung.",
      answer:false,
      explain:"Sai. Đội chia thành HAI đại đội: Phan Đình Phùng xây dựng chiến khu ở Vĩnh Sơn (Sơn Tịnh) và Hoàng Hoa Thám xây dựng chiến khu ở núi Lớn (Mộ Đức)." },

    { id:"tf38", s:"bai-hang-en", topic:"Chuẩn bị & lãnh đạo", lv:2,
      text:"Trong lễ tuyên thệ tại Bãi Hang Én, Chính trị viên Nguyễn Đôn thay mặt Ban chỉ huy đọc lời tuyên bố.",
      answer:true,
      explain:"Đúng. Ông kêu gọi đồng đội: “Các đồng chí hãy nhìn lấy núi cao, sông rộng, thác chảy bên chân ta.”" },

    /* ---------- Bảo tàng ---------- */
    { id:"tf17", s:"bao-tang", topic:"Tìm hiểu bảo tàng", lv:3,
      text:"Bảo tàng Khởi nghĩa Ba Tơ được xây dựng ngay sau khi khởi nghĩa thắng lợi, từ năm 1945.",
      answer:false,
      explain:"Sai. Phải từ năm 1985, tượng đài kỷ niệm và Bảo tàng Khởi nghĩa Ba Tơ mới được xây dựng, liền kề địa điểm trước đây là sân vận động và Đồn Ba Tơ." },

    { id:"tf39", s:"bao-tang", topic:"Tìm hiểu bảo tàng", lv:1,
      text:"Tòa nhà trưng bày của Bảo tàng Khởi nghĩa Ba Tơ mang lối kiến trúc nhà sàn truyền thống của dân tộc Hrê.",
      answer:true,
      explain:"Đúng. Người Hrê là cộng đồng dân cư bản địa chiếm đa số ở Ba Tơ, nên bảo tàng được xây theo lối nhà sàn truyền thống của dân tộc này." },

    { id:"tf40", s:"bao-tang", topic:"Tìm hiểu bảo tàng", lv:2,
      text:"Khẩu súng ngắn Browning trưng bày trong bảo tàng là của đồng chí Nguyễn Đôn.",
      answer:false,
      explain:"Sai. Khẩu súng ngắn Browning là của đội trưởng Phạm Kiệt – người chỉ huy Đội du kích Ba Tơ trong trận đánh chiếm đồn Ba Tơ." },

    { id:"tf41", s:"bao-tang", topic:"Tìm hiểu bảo tàng", lv:2,
      text:"Bảo tàng Khởi nghĩa Ba Tơ được xây dựng giai đoạn 2010 – 2012.",
      answer:false,
      explain:"Sai. Bảo tàng được xây dựng từ năm 1985, hoàn thành năm 1987. Giai đoạn 2010 – 2012 là thời gian xây mới TƯỢNG ĐÀI Khởi nghĩa Ba Tơ tại Quảng trường 11/3." },

    { id:"tf42", s:"bao-tang", topic:"Tìm hiểu bảo tàng", lv:3,
      text:"Mỗi năm Bảo tàng Khởi nghĩa Ba Tơ đón khoảng 200.000 lượt khách.",
      answer:false,
      explain:"Sai. Mỗi năm bảo tàng đón khoảng 20.000 lượt khách, phần lớn là học sinh các trường trong tỉnh; riêng từ đầu năm 2026 đến đầu tháng 5/2026 đã đón hơn 7.000 lượt."
     },

    /* ---------- Tượng đài ---------- */
    { id:"tf43", s:"tuong-dai", topic:"Tìm hiểu bảo tàng", lv:2,
      text:"Nhóm tượng chính của Tượng đài Khởi nghĩa Ba Tơ gồm 28 nhân vật, tương ứng 28 chiến sĩ du kích.",
      answer:false,
      explain:"Sai. Nhóm tượng gồm 5 nhân vật, đại diện cho lực lượng du kích và đồng bào các dân tộc tham gia khởi nghĩa. Con số 28 là số đội viên Đội du kích Ba Tơ." },

    { id:"tf44", s:"tuong-dai", topic:"Tìm hiểu bảo tàng", lv:2,
      text:"Tượng đài Khởi nghĩa Ba Tơ hiện nay làm bằng đá tự nhiên, cao 17,9 m tính từ mặt sân.",
      answer:true,
      explain:"Đúng. Tượng đài năm 1985 làm bằng bê tông cốt thép; khi xây mới giai đoạn 2010–2012, tượng được làm bằng đá tự nhiên, phóng lớn gấp hai lần, cao 17,9 m, nhân vật cao nhất 5,15 m." },

    { id:"tf45", s:"tuong-dai", topic:"Lịch sử khởi nghĩa", lv:3,
      text:"Tượng đài Khởi nghĩa Ba Tơ bằng đá được khánh thành ngày 30/10/2012, nhân kỷ niệm 40 năm Ngày giải phóng Ba Tơ.",
      answer:true,
      explain:"Đúng. Công trình do Ngân hàng TMCP Bưu điện Liên Việt tài trợ 12 tỷ đồng, khánh thành ngày 30/10/2012 (40 năm giải phóng Ba Tơ: 30/10/1972 – 30/10/2012)." },

    /* ---------- Nghĩa trang liệt sĩ ---------- */
    { id:"tf46", s:"nghia-trang-liet-si", topic:"Kháng chiến chống Mỹ", lv:2,
      text:"Bác sĩ Đặng Thùy Trâm, người phụ trách Bệnh xá Đức Phổ, hy sinh ngày 22/6/1970 tại Khe Nước Lạnh.",
      answer:true,
      explain:"Đúng. Bác sĩ Đặng Thùy Trâm phụ trách Bệnh xá Đức Phổ và hy sinh ngày 22/6/1970 tại Khe Nước Lạnh. Năm 2026, 5 hài cốt liệt sĩ được quy tập tại khu vực bệnh xá này và an táng tại Nghĩa trang Liệt sĩ Ba Tơ ngày 13/11/2026." 
    },

    { id:"tf47", s:"nghia-trang-liet-si", topic:"Tưởng niệm & tri ân", lv:2,
      text:"Danh tính các hài cốt liệt sĩ chưa rõ tên tại Nghĩa trang Liệt sĩ Ba Tơ được xác định bằng cách lấy mẫu sinh phẩm để giám định ADN.",
      answer:true,
      explain:"Đúng. Trong “Chiến dịch 500 ngày đêm” (15/3/2026 – 27/7/2027), Đội lấy mẫu số 5 đã khai quật, lấy mẫu tại 298/420 phần mộ chưa xác định được danh tính." },

    { id:"tf48", s:"nghia-trang-liet-si", topic:"Tưởng niệm & tri ân", lv:3,
      text:"Những di vật tìm thấy trong các phần mộ tháng 9/2026 đã lập tức xác định được danh tính các liệt sĩ.",
      answer:false,
      explain:"Sai. Các tên và dãy số trên di vật (ví da Đinh Xuân Mễ, ví da “Trọng Thanh”, bút máy “Ngô Sỹ Nghĩa”…) mới chỉ là manh mối; muốn xác định danh tính cần đối chiếu hồ sơ và có kết quả giám định ADN." },

    /* ---------- Chiến thắng Đá Bàn ---------- */
    { id:"tf49", s:"da-ban", topic:"Kháng chiến chống Mỹ", lv:1,
      text:"Chiến dịch giải phóng quận lỵ Ba Tơ mở màn ngày 15/9/1972 và kết thúc ngày 30/10/1972.",
      answer:true,
      explain:"Đúng. Chiến thắng Đá Bàn ngày 30/10/1972 kết thúc 45 ngày đêm của chiến dịch giải phóng quận lỵ Ba Tơ." },

    { id:"tf50", s:"da-ban", topic:"Kháng chiến chống Mỹ", lv:2,
      text:"Chỉ sau 3 ngày tiến công, quân ta đã tiêu diệt được cả quận Ba Tơ lẫn Khu biệt kích Đá Bàn.",
      answer:false,
      explain:"Sai. Sau 3 ngày, quân ta chiếm được quận Ba Tơ nhưng Khu biệt kích Đá Bàn vẫn còn; ta phải tiếp tục bao vây, tấn công đến ngày 30/10/1972 mới tiêu diệt được." },

    { id:"tf51", s:"da-ban", topic:"Kháng chiến chống Mỹ", lv:3,
      text:"Trận tiến công cuối cùng vào Khu biệt kích Đá Bàn bắt đầu lúc 6 giờ 30 phút sáng ngày 30/10/1972.",
      answer:false,
      explain:"Sai. Trận tiến công bắt đầu lúc 23 giờ 45 phút ngày 29/10/1972, sau khi pháo binh ta bắn xuống đèo Ông Huyện để khống chế địch." },

    { id:"tf52", s:"da-ban", topic:"Kháng chiến chống Mỹ", lv:1,
      text:"Ba Tơ là huyện đầu tiên của tỉnh Quảng Ngãi được giải phóng hoàn toàn.",
      answer:true,
      explain:"Đúng. Ngày 30/10 trở thành Ngày Giải phóng huyện Ba Tơ. Huyện được tặng Huân chương Hồ Chí Minh, Huân chương Độc lập; 19 xã, thị trấn được phong tặng danh hiệu Anh hùng Lực lượng vũ trang nhân dân." },

    { id:"tf53", s:"da-ban", topic:"Kháng chiến chống Mỹ", lv:3,
      text:"Toàn chiến dịch giải phóng Ba Tơ đã diệt và bắt sống trên 1.800 tên địch, giải phóng hơn 5.000 đồng bào.",
      answer:true,
      explain:"Đúng. Trong số địch bị diệt và bắt sống có 1 trung tá quận trưởng, 1 trung tá trung đoàn trưởng, 1 trung tá tiểu đoàn trưởng và tiểu đoàn phó." },

    { id:"tf54", s:"da-ban", topic:"Kháng chiến chống Mỹ", lv:2,
      text:"Chiến dịch giải phóng Ba Tơ chỉ có bộ đội chủ lực tham gia, không có lực lượng địa phương.",
      answer:false,
      explain:"Sai. Lực lượng gồm Trung đoàn 52, đặc công Quân khu 5, đơn vị chủ lực tỉnh (D20) và toàn bộ lực lượng vũ trang, bán vũ trang của huyện, cùng du kích và nhân dân địa phương." },

    /* ---------- Câu hỏi chung ---------- */
    { id:"tf55", s:null, topic:"Lịch sử khởi nghĩa", lv:1,
      text:"Sự kiện Nhật đảo chính Pháp ngày 9/3/1945 đã tạo thời cơ cho cuộc Khởi nghĩa Ba Tơ.",
      answer:true,
      explain:"Đúng. Nhật đảo chính Pháp trên toàn Đông Dương đêm 9/3/1945 khiến bộ máy cai trị ở Ba Tơ hoang mang, rệu rã; Tỉnh ủy lâm thời chớp thời cơ phát động khởi nghĩa ngày 11/3/1945." },

    { id:"tf56", s:null, topic:"Lịch sử khởi nghĩa", lv:2,
      text:"Đội du kích Ba Tơ là tiền thân của lực lượng vũ trang Quân khu 5.",
      answer:true,
      explain:"Đúng. Từ 28 chiến sĩ ban đầu, đội phát triển lên hàng nghìn đội viên, trở thành lực lượng nòng cốt trong Tổng khởi nghĩa tháng 8/1945 ở Quảng Ngãi." },

    { id:"tf57", s:null, topic:"Lịch sử khởi nghĩa", lv:2,
      text:"Năm 2017, Đội du kích Ba Tơ được phong tặng danh hiệu Anh hùng Lực lượng vũ trang nhân dân.",
      answer:false,
      explain:"Sai. Danh hiệu được Chủ tịch nước trao tặng năm 2010, nhân kỷ niệm 65 năm khởi nghĩa. Năm 2017 là năm di tích được xếp hạng Di tích quốc gia đặc biệt (Quyết định 2082/QĐ-TTg ngày 25/12/2017)." },

    { id:"tf58", s:null, topic:"Căn cứ & hậu cần", lv:2,
      text:"Thực dân Pháp lập Căng an trí Ba Tơ để quản thúc các chiến sĩ cách mạng đã mãn hạn tù.",
      answer:true,
      explain:"Đúng. Cuối năm 1940, đầu năm 1941, Pháp chuyển nhà tù ở Ba Tơ thành Căng an trí. Dù bị kiểm soát gắt gao, các chiến sĩ vẫn bí mật hoạt động và lập chi bộ Đảng." },

    { id:"tf59", s:null, topic:"Chuẩn bị & lãnh đạo", lv:3,
      text:"Đồng chí Trần Lương, một thành viên Tỉnh ủy lâm thời Quảng Ngãi, về sau là Thượng tướng Trần Nam Trung.",
      answer:true,
      explain:"Đúng. Phong trào Ba Tơ đào tạo nhiều cán bộ, tướng lĩnh: Bí thư Tỉnh ủy Trương Quang Giao, Thượng tướng Trần Nam Trung (Trần Lương), các Trung tướng Nguyễn Chánh, Nguyễn Đôn, Phạm Kiệt, Trần Quý Hai, Võ Thứ." },

    { id:"tf60", s:null, topic:"Vị trí & địa lý", lv:1,
      text:"Khu vực di tích Khởi nghĩa Ba Tơ cách trung tâm thành phố Quảng Ngãi khoảng 60 km về phía Tây Nam.",
      answer:true,
      explain:"Đúng. Từ thành phố Quảng Ngãi đi theo Quốc lộ 24 khoảng 60 km về phía Tây Nam là tới khu vực di tích." }
  ],

  /* ============================================================
     2. CÂU HỎI CHỌN NHIỀU ĐÁP ÁN
     correct: danh sách vị trí các đáp án đúng trong options
              (0 = đáp án đầu tiên). Game tự xáo trộn khi chơi.
     ============================================================ */
  multi: [

    { id:"mc01", s:"lo-gach-nuoc-nang", topic:"Chuẩn bị & lãnh đạo", lv:3,
      text:"Trong các phương án dưới đây, chọn TẤT CẢ những đồng chí có trong Tỉnh ủy lâm thời Quảng Ngãi được thành lập lại cuối tháng 12/1944:",
      options:["Trương Quang Giao","Trần Quý Hai","Phạm Kiệt","Huỳnh Tấu","Nguyễn Khoách"],
      correct:[0,1,2],
      explain:"Tỉnh ủy lâm thời gồm 5 đồng chí: Trương Quang Giao (Bí thư), Trần Quý Hai, Trần Lương, Phạm Kiệt và Nguyễn Đôn. Huỳnh Tấu là Bí thư chi bộ Căng an trí năm 1942; Nguyễn Khoách tham gia chỉ huy khởi nghĩa nhưng không thuộc Tỉnh ủy này." },

    { id:"mc02", s:"don-ba-to", topic:"Diễn biến khởi nghĩa", lv:2,
      text:"Chọn TẤT CẢ chiến lợi phẩm mà lực lượng khởi nghĩa thu được tại Đồn Ba Tơ:",
      options:["17 khẩu súng","50 hòm đạn","Nhiều quân trang, quân dụng","3 xe bọc thép","2 khẩu pháo"],
      correct:[0,1,2],
      explain:"Toàn bộ lính khố xanh trong đồn đầu hàng. Lực lượng khởi nghĩa bắt giữ 28 lính khố xanh, thu 17 khẩu súng, 50 hòm đạn cùng nhiều quân trang, quân dụng khác." },

    { id:"mc03", s:"nha-kiem-ly", topic:"Diễn biến khởi nghĩa", lv:2,
      text:"Khi chiếm Nha Kiểm lý, quân khởi nghĩa đã tịch thu những gì?",
      options:["Vũ khí","Hồ sơ, tài liệu","Con dấu (ấn triện)","Lúa gạo và trâu bò"],
      correct:[0,1,2],
      explain:"Quân khởi nghĩa bắt sống viên kiểm lý Bùi Danh Ngũ cùng các nha lại, tịch thu toàn bộ vũ khí, hồ sơ, tài liệu và con dấu; chính quyền cũ ở châu lỵ nhanh chóng tan rã." },

    { id:"mc04", s:"bai-hang-en", topic:"Diễn biến khởi nghĩa", lv:3,
      text:"Lời thề tại Bãi Hang Én gồm những nhiệm vụ nào?",
      options:["Vận động nhân dân tham gia cách mạng, xây dựng chiến khu kháng Nhật cứu nước","Không ngừng củng cố và phát triển lực lượng vũ trang cách mạng","Sẵn sàng hoàn thành mọi nhiệm vụ chiến đấu khi có lệnh","Tiến ngay về giải phóng thị xã Quảng Ngãi trong đêm"],
      correct:[0,1,2],
      explain:"Đội du kích Ba Tơ tuyên thệ “Hy sinh vì Tổ quốc!”, thề làm tròn 3 nhiệm vụ trên. Việc tiến về thị xã Quảng Ngãi diễn ra muộn hơn, ngày 14/8/1945." },

    { id:"mc05", s:"bao-tang", topic:"Tìm hiểu bảo tàng", lv:2,
      text:"Chọn TẤT CẢ hiện vật tiêu biểu đang trưng bày tại Bảo tàng Khởi nghĩa Ba Tơ:",
      options:["Khẩu súng ngắn Browning của Phạm Kiệt","Bộ sưu tập vũ khí thô sơ, tự tạo","Chiếc bàn gỗ dùng làm tài liệu bằng chất liệu đông sương","Bức phù điêu khắc họa du kích Ba Tơ","Chiếc xe tăng của Trung đoàn 52"],
      correct:[0,1,2,3],
      explain:"Bảo tàng lưu giữ hơn 260 đơn vị: 150 hiện vật, 85 hình ảnh và 26 tư liệu quý. Vũ khí thô sơ gồm mác vót, lao, cung nỏ, bẫy… cùng vũ khí thu được của địch." },

    { id:"mc06", s:"da-ban", topic:"Kháng chiến chống Mỹ", lv:3,
      text:"Chọn TẤT CẢ lực lượng tham gia chiến dịch giải phóng quận lỵ Ba Tơ năm 1972:",
      options:["Trung đoàn 52","Đặc công Quân khu 5","Đơn vị chủ lực tỉnh (D20)","Du kích và nhân dân địa phương","Liên đoàn biệt động 11"],
      correct:[0,1,2,3],
      explain:"Liên đoàn biệt động 11 cùng Trung đoàn 4 và Trung đoàn 5 là lực lượng ĐỊCH được đưa từ đồng bằng lên chi viện cho Đá Bàn." },

    { id:"mc07", s:null, topic:"Lịch sử khởi nghĩa", lv:3,
      text:"Chọn TẤT CẢ địa điểm thuộc Di tích quốc gia đặc biệt “Địa điểm về cuộc khởi nghĩa Ba Tơ”:",
      options:["Chòi canh Suối Loa","Bến Buôn","Chiến khu Nước Lá – Hang Voọt Rệp","Bảo tàng Khởi nghĩa Ba Tơ","Nghĩa trang Liệt sĩ Ba Tơ"],
      correct:[0,1,2],
      explain:"11 điểm của di tích gồm: Khúc sông Liêng, Lò gạch Nước Năng, Nhà đồng chí Trần Quý Hai, Chòi canh Suối Loa, Đồn Ba Tơ, Nha Kiểm lý, Sân vận động Ba Tơ, Bãi Hang Én, Bến Buôn, Chiến khu Nước Lá – Hang Voọt Rệp, Chiến khu Núi Cao Muôn. Bảo tàng và nghĩa trang là công trình tưởng niệm, không nằm trong 11 điểm này." },

    { id:"mc08", s:"nha-tran-quy-hai", topic:"Chuẩn bị & lãnh đạo", lv:3,
      text:"Chọn TẤT CẢ chức vụ mà đồng chí Trần Quý Hai từng giữ:",
      options:["Bí thư Tỉnh ủy Quảng Ngãi","Phó Tổng Tham mưu trưởng Quân đội nhân dân Việt Nam","Thứ trưởng Bộ Quốc phòng","Trưởng Ban Cơ yếu Trung ương","Chủ tịch Ủy ban nhân dân cách mạng Ba Tơ"],
      correct:[0,1,2,3],
      explain:"Ông được phong Trung tướng năm 1974 và truy tặng Huân chương Sao Vàng năm 2008." },

    { id:"mc09", s:"nha-tran-quy-hai", topic:"Chuẩn bị & lãnh đạo", lv:2,
      text:"Chọn TẤT CẢ những đồng chí đã dự cuộc họp đêm 10/3/1945 tại nhà đồng chí Trần Quý Hai:",
      options:["Trương Quang Giao","Trần Lương","Phạm Kiệt","Nguyễn Khoách","Bùi Danh Ngũ"],
      correct:[0,1,2,3],
      explain:"Đồng chí Trương Quang Giao chủ trì, cùng dự có Trần Lương, Trần Quý Hai, Phạm Kiệt, Nguyễn Đôn và Nguyễn Khoách. Bùi Danh Ngũ là viên kiểm lý của địch, bị bắt sống trong đêm khởi nghĩa." },

    { id:"mc10", s:"bao-tang", topic:"Tìm hiểu bảo tàng", lv:2,
      text:"Chọn TẤT CẢ nội dung có trong Không gian văn hóa Hrê tại bảo tàng:",
      options:["Bản làng thu nhỏ với nhà sàn, lũy tre, con suối, thác nước","Một ngôi nhà sàn truyền thống được bảo tồn nguyên trạng","Gian giới thiệu thổ cẩm, mây tre đan","Không gian trình diễn dệt thổ cẩm","Sa bàn diễn biến chiến dịch Đá Bàn"],
      correct:[0,1,2,3],
      explain:"Sa bàn ở bảo tàng tái hiện diễn biến cuộc Khởi nghĩa Ba Tơ và thuộc Khu trưng bày lịch sử, không nằm trong Không gian văn hóa Hrê." },

    { id:"mc11", s:"song-lieng", topic:"Căn cứ & hậu cần", lv:2,
      text:"Khúc sông Liêng gắn với những sự kiện nào?",
      options:["Cơ quan ấn loát lưu động phục vụ tuyên truyền","Nơi Đội du kích vượt sông để hành quân lên căn cứ","Đường vận chuyển vũ khí, chiến lợi phẩm từ đồn Ba Tơ về căn cứ","Nơi tổ chức lễ tuyên thệ “Hy sinh vì Tổ quốc”"],
      correct:[0,1,2],
      explain:"Lễ tuyên thệ diễn ra tại Bãi Hang Én, sau khi Đội du kích vượt sang phía bắc sông Liêng chiều 14/3/1945." },

    { id:"mc12", s:"nghia-trang-liet-si", topic:"Tưởng niệm & tri ân", lv:3,
      text:"Chọn TẤT CẢ di vật được tìm thấy tại Nghĩa trang Liệt sĩ Ba Tơ tháng 9/2026:",
      options:["Album ảnh có dãy số “748903 TA 90”","Ví da mang tên Đinh Xuân Mễ","Ví da có chữ “Trọng Thanh”","Bút máy khắc tên “Ngô Sỹ Nghĩa”","Khẩu súng ngắn Browning"],
      correct:[0,1,2,3],
      explain:"Khẩu súng ngắn Browning là hiện vật của đội trưởng Phạm Kiệt, đang trưng bày tại Bảo tàng Khởi nghĩa Ba Tơ." },

    { id:"mc13", s:null, topic:"Lịch sử khởi nghĩa", lv:3,
      text:"Chọn TẤT CẢ ý nghĩa của thắng lợi Khởi nghĩa Ba Tơ:",
      options:["Là cuộc khởi nghĩa vũ trang từng phần đầu tiên trong cả nước do Đảng lãnh đạo và giành thắng lợi","Tạo tiền đề cho Cách mạng Tháng Tám ở Quảng Ngãi và Nam Trung Bộ","Đặt nền móng cho lực lượng vũ trang cách mạng với Đội du kích Ba Tơ","Kết thúc cuộc kháng chiến chống thực dân Pháp"],
      correct:[0,1,2],
      explain:"Khởi nghĩa Ba Tơ còn là biểu tượng của sự gắn kết giữa đường lối cách mạng của Đảng với sức mạnh quần chúng nhân dân, đặc biệt là tinh thần đoàn kết Kinh – Hrê." },

    { id:"mc14", s:"san-van-dong", topic:"Lịch sử khởi nghĩa", lv:2,
      text:"Những sự kiện nào diễn ra tại Sân vận động Ba Tơ?",
      options:["Cuộc mít tinh lớn với hàng nghìn đồng bào Kinh – Thượng","Ủy ban nhân dân cách mạng Ba Tơ ra mắt đồng bào","Đội du kích Ba Tơ chính thức ra mắt","Tỉnh ủy lâm thời họp quyết định khởi nghĩa"],
      correct:[0,1,2],
      explain:"Tỉnh ủy lâm thời họp quyết định khởi nghĩa tại nhà đồng chí Trần Quý Hai (đêm 10/3/1945) và tại chòi canh Suối Loa (trưa 11/3/1945)." }
  ],

  /* ============================================================
     3. CÂU HỎI XẾP THỨ TỰ THỜI GIAN
     items: ghi theo ĐÚNG thứ tự đúng, game tự xáo trộn.
            k = mốc thời gian dạng NĂMTHÁNGNGÀY (để đối chiếu).
     ============================================================ */
  order: [

    { id:"od01", s:null, topic:"Diễn biến khởi nghĩa", lv:2,
      text:"Sắp xếp các sự kiện của Khởi nghĩa Ba Tơ theo đúng trình tự thời gian:",
      items:[
        { t:"Nhật đảo chính Pháp ở Đông Dương", k:19450309 },
        { t:"Tỉnh ủy lâm thời họp tại nhà đồng chí Trần Quý Hai", k:19450310 },
        { t:"Lực lượng khởi nghĩa chiếm Nha Kiểm lý và đồn Ba Tơ", k:19450311 },
        { t:"Đội du kích Ba Tơ tuyên thệ tại Bãi Hang Én", k:19450314 }
      ],
      explain:"9/3/1945 Nhật đảo chính Pháp → đêm 10/3 họp tại nhà Trần Quý Hai → đêm 11/3 chiếm Nha Kiểm lý và đồn Ba Tơ → khuya 14/3 tuyên thệ tại Bãi Hang Én." },

    { id:"od02", s:null, topic:"Chuẩn bị & lãnh đạo", lv:3,
      text:"Sắp xếp quá trình xây dựng tổ chức Đảng ở Ba Tơ theo thời gian:",
      items:[
        { t:"Pháp chuyển nhà tù Ba Tơ thành Căng an trí", k:19410101 },
        { t:"Chi bộ Đảng trong Căng an trí thành lập, Huỳnh Tấu làm Bí thư", k:19420101 },
        { t:"Các chiến sĩ bị an trí dựng nhà cho đồng chí Trần Quý Hai", k:19441101 },
        { t:"Tỉnh ủy lâm thời thành lập lại tại Lò gạch Nước Năng", k:19441225 }
      ],
      explain:"Cuối 1940 – đầu 1941 lập Căng an trí → đầu 1942 chi bộ Đảng ra đời → tháng 11/1944 dựng nhà đồng chí Trần Quý Hai → cuối tháng 12/1944 thành lập lại Tỉnh ủy lâm thời." },

    { id:"od03", s:null, topic:"Diễn biến khởi nghĩa", lv:2,
      text:"Sắp xếp diễn biến trong ngày 11 – 12/3/1945:",
      items:[
        { t:"Trưa 11/3: họp tại chòi canh Suối Loa, lập Ban lãnh đạo khởi nghĩa", k:19450311.1 },
        { t:"Đêm 11/3: đánh chiếm Nha Kiểm lý, bắt sống viên kiểm lý", k:19450311.2 },
        { t:"Đêm 11/3: bao vây đồn Ba Tơ, kéo cờ đỏ sao vàng", k:19450311.3 },
        { t:"Rạng sáng 12/3: mít tinh, Ủy ban nhân dân cách mạng ra mắt", k:19450312 }
      ],
      explain:"Quyết định khởi nghĩa ngay trong đêm được đưa ra trưa 11/3 tại chòi canh Suối Loa; Nha Kiểm lý bị đánh trước, rồi đến đồn Ba Tơ; rạng sáng 12/3 chính quyền cách mạng ra mắt đồng bào." },

    { id:"od04", s:"da-ban", topic:"Kháng chiến chống Mỹ", lv:3,
      text:"Sắp xếp diễn biến chiến dịch giải phóng Ba Tơ năm 1972:",
      items:[
        { t:"Ta làm chủ cả 6 ấp chiến lược với 5.089 dân", k:19720523 },
        { t:"Chiến dịch giải phóng quận lỵ Ba Tơ mở màn", k:19720915 },
        { t:"Pháo binh ta bắn xuống đèo Ông Huyện khống chế địch", k:19721029 },
        { t:"Tiêu diệt trung tâm biệt kích Đá Bàn, giải phóng Ba Tơ", k:19721030 }
      ],
      explain:"23/5/1972 làm chủ 6 ấp → 15/9/1972 mở màn chiến dịch → 29/10 pháo binh bắn đèo Ông Huyện, 23h45 nổ súng tiến công → 30/10/1972 giải phóng hoàn toàn Ba Tơ sau 45 ngày đêm." },

    { id:"od05", s:null, topic:"Lịch sử khởi nghĩa", lv:2,
      text:"Sắp xếp các mốc bảo tồn, tôn vinh di tích Khởi nghĩa Ba Tơ:",
      items:[
        { t:"Xếp hạng di tích lịch sử – văn hóa quốc gia (QĐ 92-VHTT/QĐ)", k:19800710 },
        { t:"Xây dựng Bảo tàng Khởi nghĩa Ba Tơ", k:19850101 },
        { t:"Đội du kích Ba Tơ được tặng danh hiệu Anh hùng LLVTND", k:20100101 },
        { t:"Xếp hạng Di tích quốc gia đặc biệt (QĐ 2082/QĐ-TTg)", k:20171225 }
      ],
      explain:"10/7/1980 xếp hạng cấp quốc gia → 1985 xây bảo tàng (hoàn thành 1987) → 2010 Đội du kích Ba Tơ được phong Anh hùng LLVTND → 25/12/2017 xếp hạng Di tích quốc gia đặc biệt, lễ đón nhận Bằng tối 9/3/2018." },

    { id:"od06", s:"bai-hang-en", topic:"Căn cứ & hậu cần", lv:3,
      text:"Sắp xếp hành trình của Đội du kích Ba Tơ sau khởi nghĩa:",
      items:[
        { t:"Ra mắt đồng bào tại Sân vận động Ba Tơ", k:19450312 },
        { t:"Vượt sang phía bắc sông Liêng để hành quân lên căn cứ", k:19450314.1 },
        { t:"Tuyên thệ “Hy sinh vì Tổ quốc” tại Bãi Hang Én", k:19450314.2 },
        { t:"Chia thành hai đại đội Phan Đình Phùng và Hoàng Hoa Thám", k:19450501 }
      ],
      explain:"Sáng 12/3/1945 ra mắt tại sân vận động → chiều 14/3 vượt sông Liêng → khuya 14/3 tuyên thệ tại Bãi Hang Én → lui về núi Cao Muôn, đến tháng 5/1945 chia thành hai đại đội." },

    { id:"od07", s:"tuong-dai", topic:"Tìm hiểu bảo tàng", lv:2,
      text:"Sắp xếp các mốc của Tượng đài Khởi nghĩa Ba Tơ:",
      items:[
        { t:"Tượng đài phiên bản đầu bằng bê tông cốt thép", k:19850101 },
        { t:"Khởi công xây dựng mới tại Quảng trường 11/3", k:20100311 },
        { t:"Khánh thành tượng đài bằng đá tự nhiên", k:20121030 },
        { t:"Lễ dâng hoa kỷ niệm 81 năm Khởi nghĩa Ba Tơ", k:20260311 }
      ],
      explain:"1985 tượng đài bê tông trong khuôn viên bảo tàng → 2010 khởi công xây mới tại Quảng trường 11/3 → 30/10/2012 khánh thành tượng đá, kinh phí 12 tỷ đồng → ngày 11/3 hằng năm có lễ dâng hoa, dâng hương." },

    { id:"od08", s:"nghia-trang-liet-si", topic:"Tưởng niệm & tri ân", lv:3,
      text:"Sắp xếp các mốc gắn với Nghĩa trang Liệt sĩ Ba Tơ:",
      items:[
        { t:"Bác sĩ Đặng Thùy Trâm hy sinh tại Khe Nước Lạnh", k:19700622 },
        { t:"Giải phóng hoàn toàn huyện Ba Tơ", k:19721030 },
        { t:"Cả nước triển khai “Chiến dịch 500 ngày đêm”", k:20260315 },
        { t:"Truy điệu và an táng 5 hài cốt liệt sĩ mới quy tập", k:20261113 }
      ],
      explain:"22/6/1970 bác sĩ Đặng Thùy Trâm hy sinh → 30/10/1972 giải phóng Ba Tơ → 15/3/2026 mở “Chiến dịch 500 ngày đêm” (đến 27/7/2027) → 13/11/2026 truy điệu, an táng 5 hài cốt tìm được ở khu vực Bệnh xá Đức Phổ." },

    { id:"od09", s:null, topic:"Vị trí & địa lý", lv:2,
      text:"Sắp xếp các địa điểm theo đúng trình tự mà cuộc khởi nghĩa đi qua:",
      items:[
        { t:"Lò gạch Nước Năng – thành lập lại Tỉnh ủy lâm thời", k:19441225 },
        { t:"Nhà đồng chí Trần Quý Hai – quyết định khởi nghĩa", k:19450310 },
        { t:"Nha Kiểm lý và Đồn Ba Tơ – đánh chiếm châu lỵ", k:19450311 },
        { t:"Sân vận động Ba Tơ – ra mắt chính quyền cách mạng", k:19450312 },
        { t:"Bãi Hang Én – lễ tuyên thệ của Đội du kích", k:19450314 }
      ],
      explain:"Đây cũng chính là dòng thời gian của bản đồ số: Nước Năng (12/1944) → nhà Trần Quý Hai (10/3/1945) → Nha Kiểm lý & Đồn Ba Tơ (11/3/1945) → Sân vận động (12/3/1945) → Bãi Hang Én (14/3/1945)." },

    { id:"od10", s:null, topic:"Lịch sử khởi nghĩa", lv:1,
      text:"Sắp xếp các mốc lớn theo thời gian:",
      items:[
        { t:"Khởi nghĩa Ba Tơ thắng lợi", k:19450311 },
        { t:"Cách mạng Tháng Tám – Đội du kích tiến về thị xã Quảng Ngãi", k:19450814 },
        { t:"Giải phóng hoàn toàn huyện Ba Tơ", k:19721030 },
        { t:"Đại thắng mùa xuân, giải phóng miền Nam", k:19750430 }
      ],
      explain:"11/3/1945 Khởi nghĩa Ba Tơ → 14/8/1945 Đội du kích Ba Tơ tiến về thị xã Quảng Ngãi giành chính quyền → 30/10/1972 giải phóng Ba Tơ → chiến thắng mùa xuân 1975." }
  ]
};
