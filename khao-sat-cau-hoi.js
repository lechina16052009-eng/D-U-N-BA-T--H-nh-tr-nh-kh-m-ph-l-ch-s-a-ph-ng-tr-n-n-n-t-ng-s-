/* ============================================================
   khao-sat-cau-hoi.js – NỘI DUNG PHIẾU KHẢO SÁT
   ------------------------------------------------------------
   Muốn sửa câu hỏi hoặc thêm lựa chọn: chỉ sửa tệp này.
   Trang khao-sat.html (học sinh điền) và ket-qua-khao-sat.html
   (nhóm xem kết quả) đều đọc từ đây.

   Lưu ý: đừng đổi "id" của câu hỏi / lựa chọn sau khi đã có
   người điền, vì kết quả cũ lưu theo id.
   ============================================================ */
window.KHAO_SAT = {
  supabase: {
    url: 'https://lzfhuckumdymmshbzslt.supabase.co',
    anonKey: 'sb_publishable_zXsVm1Yfe09IkDngPKRysw_WRUgtpKF'
  },

  // Thang 5 mức cho câu "mức độ hứng thú"
  thangHungThu: [
    { v: 1, icon: '😴', ten: 'Chán' },
    { v: 2, icon: '😐', ten: 'Hơi chán' },
    { v: 3, icon: '🙂', ten: 'Bình thường' },
    { v: 4, icon: '😀', ten: 'Thích' },
    { v: 5, icon: '🤩', ten: 'Rất thích' }
  ],

  // Thang 5 mức cho câu "đồng ý"
  thangDongY: [
    { v: 1, ten: 'Hoàn toàn không' },
    { v: 2, ten: 'Không lắm' },
    { v: 3, ten: 'Phân vân' },
    { v: 4, ten: 'Đồng ý' },
    { v: 5, ten: 'Rất đồng ý' }
  ],

  // Các phần của web (dùng cho câu chấm điểm từng phần và câu "thích nhất")
  chucNang: [
    { id: 'hoc',        ten: '📖 Học trên bản đồ (ảnh, tư liệu địa điểm)' },
    { id: 'dong_tg',    ten: '🕰️ Dòng thời gian' },
    { id: 'thuyet_minh', ten: '🎧 Nghe thuyết minh' },
    { id: 'trac_nghiem', ten: '✏️ Trắc nghiệm' },
    { id: 'tim_vi_tri', ten: '📍 Tìm vị trí trên bản đồ' },
    { id: 'huy_hieu',   ten: '🏆 Huy hiệu và bảng xếp hạng' },
    { id: 'game',       ten: '🎮 Game đối kháng' }
  ],

  // Những điều học sinh muốn nhóm điều chỉnh (chọn nhiều)
  dieuChinh: [
    { id: 'chu_to',      ten: 'Chữ to hơn, dễ đọc hơn' },
    { id: 'them_cau',    ten: 'Thêm câu hỏi trắc nghiệm' },
    { id: 'them_dia_diem', ten: 'Thêm địa điểm, ảnh, tư liệu' },
    { id: 'them_video',  ten: 'Thêm video' },
    { id: 'thuyet_minh', ten: 'Thuyết minh hay hơn, rõ hơn' },
    { id: 'game_hay',    ten: 'Game thêm màn, thêm nhân vật' },
    { id: 'game_de',     ten: 'Game dễ hơn' },
    { id: 'game_kho',    ten: 'Game khó hơn' },
    { id: 'phan_thuong', ten: 'Thêm huy hiệu, phần thưởng' },
    { id: 'dien_thoai',  ten: 'Dùng trên điện thoại tiện hơn' },
    { id: 'nhanh_hon',   ten: 'Web chạy nhanh hơn, ít giật' },
    { id: 'giao_dien',   ten: 'Giao diện, màu sắc đẹp hơn' }
  ],

  thietBi: [
    { id: 'dien_thoai', ten: '📱 Điện thoại' },
    { id: 'may_tinh',   ten: '💻 Máy tính' },
    { id: 'may_tinh_bang', ten: '📲 Máy tính bảng' }
  ],

  gioiThieu: [
    { id: 'co',     ten: 'Có' },
    { id: 'co_the', ten: 'Có thể' },
    { id: 'khong',  ten: 'Không' }
  ]
};
