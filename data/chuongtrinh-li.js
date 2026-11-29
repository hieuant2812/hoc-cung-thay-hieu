/* Chương trình Vật lí THPT theo SGK Kết nối tri thức với cuộc sống (lớp 10, 11, 12): tên chương, số bài, tên bài.
   Dùng để hiện tên chương, tên bài cạnh các dạng trong ngân hàng (mã câu C?-B?-D??).
   Bản này giống hệt ở web GV và web HS: sửa một chỗ thì chép sang chỗ kia. */
(function (G) {
  const CT = {
    10: [
      [1, "Mở đầu", [[1, "Làm quen với vật lí"], [2, "Các quy tắc an toàn trong phòng thực hành vật lí"], [3, "Thực hành tính sai số trong phép đo. Ghi kết quả đo"]]],
      [2, "Động học", [[4, "Độ dịch chuyển và quãng đường đi được"], [5, "Tốc độ và vận tốc"], [6, "Thực hành: Đo tốc độ của vật chuyển động"], [7, "Đồ thị độ dịch chuyển – thời gian"], [8, "Chuyển động biến đổi. Gia tốc"], [9, "Chuyển động thẳng biến đổi đều"], [10, "Sự rơi tự do"], [11, "Thực hành: Đo gia tốc rơi tự do"], [12, "Chuyển động ném"]]],
      [3, "Động lực học", [[13, "Tổng hợp và phân tích lực. Cân bằng lực"], [14, "Định luật 1 Newton"], [15, "Định luật 2 Newton"], [16, "Định luật 3 Newton"], [17, "Trọng lực và lực căng"], [18, "Lực ma sát"], [19, "Lực cản và lực nâng"], [20, "Một số ví dụ về cách giải các bài toán thuộc phần động lực học"], [21, "Moment lực. Cân bằng của vật rắn"], [22, "Thực hành: Tổng hợp lực"]]],
      [4, "Năng lượng, công, công suất", [[23, "Năng lượng. Công cơ học"], [24, "Công suất"], [25, "Động năng, thế năng"], [26, "Cơ năng và định luật bảo toàn cơ năng"], [27, "Hiệu suất"]]],
      [5, "Động lượng", [[28, "Động lượng"], [29, "Định luật bảo toàn động lượng"], [30, "Thực hành: Xác định động lượng của vật trước và sau va chạm"]]],
      [6, "Chuyển động tròn đều", [[31, "Động học của chuyển động tròn đều"], [32, "Lực hướng tâm và gia tốc hướng tâm"]]],
      [7, "Biến dạng của vật rắn. Áp suất chất lỏng", [[33, "Biến dạng của vật rắn"], [34, "Khối lượng riêng. Áp suất chất lỏng"]]]
    ],
    11: [
      [1, "Dao động", [[1, "Dao động điều hoà"], [2, "Mô tả dao động điều hoà"], [3, "Vận tốc, gia tốc trong dao động điều hoà"], [4, "Bài tập về dao động điều hoà"], [5, "Động năng. Thế năng. Sự chuyển hoá năng lượng trong dao động điều hoà"], [6, "Dao động tắt dần. Dao động cưỡng bức. Hiện tượng cộng hưởng"], [7, "Bài tập về sự chuyển hoá năng lượng trong dao động điều hoà"]]],
      [2, "Sóng", [[8, "Mô tả sóng"], [9, "Sóng ngang. Sóng dọc. Sự truyền năng lượng của sóng cơ"], [10, "Thực hành: Đo tần số của sóng âm"], [11, "Sóng điện từ"], [12, "Giao thoa sóng"], [13, "Sóng dừng"], [14, "Bài tập về sóng"], [15, "Thực hành: Đo tốc độ truyền âm"]]],
      [3, "Điện trường", [[16, "Lực tương tác giữa hai điện tích"], [17, "Khái niệm điện trường"], [18, "Điện trường đều"], [19, "Thế năng điện"], [20, "Điện thế"], [21, "Tụ điện"]]],
      [4, "Dòng điện, mạch điện", [[22, "Cường độ dòng điện"], [23, "Điện trở. Định luật Ôm"], [24, "Nguồn điện"], [25, "Năng lượng và công suất điện"], [26, "Thực hành: Đo suất điện động và điện trở trong của pin điện hoá"]]]
    ],
    12: [
      [1, "Vật lí nhiệt", [[1, "Cấu trúc của chất. Sự chuyển thể"], [2, "Nội năng. Định luật I của nhiệt động lực học"], [3, "Nhiệt độ. Thang nhiệt độ – nhiệt kế"], [4, "Nhiệt dung riêng"], [5, "Nhiệt nóng chảy riêng"], [6, "Nhiệt hoá hơi riêng"], [7, "Bài tập về vật lí nhiệt"]]],
      [2, "Khí lí tưởng", [[8, "Mô hình động học phân tử chất khí"], [9, "Định luật Boyle"], [10, "Định luật Charles"], [11, "Phương trình trạng thái của khí lí tưởng"], [12, "Áp suất khí theo mô hình động học phân tử. Quan hệ giữa động năng phân tử và nhiệt độ"], [13, "Bài tập về khí lí tưởng"]]],
      [3, "Từ trường", [[14, "Từ trường"], [15, "Lực từ tác dụng lên dây dẫn mang dòng điện. Cảm ứng từ"], [16, "Từ thông. Hiện tượng cảm ứng điện từ"], [17, "Máy phát điện xoay chiều"], [18, "Ứng dụng hiện tượng cảm ứng điện từ"], [19, "Điện từ trường. Mô hình sóng điện từ"], [20, "Bài tập về từ trường"]]],
      [4, "Vật lí hạt nhân", [[21, "Cấu trúc hạt nhân"], [22, "Phản ứng hạt nhân và năng lượng liên kết"], [23, "Hiện tượng phóng xạ"], [24, "Công nghiệp hạt nhân"], [25, "Bài tập về vật lí hạt nhân"]]]
    ]
  };
  const LAMA = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

  /* Ghép các dạng trong ngân hàng (mỗi dạng có chuong, bai) vào chương trình.
     Số bài trong mã câu có thể là số bài của cả sách (Lí 11: Bài 16 thuộc Chương III) hoặc thứ tự bài trong chương
     (Chương III, bài 1). Mỗi chương: nếu mọi số bài đều nằm trong chương thì hiểu là số bài của sách, không thì hiểu là thứ tự.
     Trả về [{so, la, ten, bai:[{so, ten, dang:[]}], n}] — đủ mọi chương, mọi bài, kể cả bài chưa có dạng nào. */
  function xep(lop, dang) {
    const ct = CT[+lop] || [];
    const out = ct.map(c => ({ so: c[0], la: LAMA[c[0]] || String(c[0]), ten: c[1], bai: c[2].map(b => ({ so: b[0], ten: b[1], dang: [] })), n: 0 }));
    const theoCh = {};
    (dang || []).forEach(d => { (theoCh[+d.chuong] = theoCh[+d.chuong] || []).push(d); });
    Object.keys(theoCh).map(Number).sort((a, b) => a - b).forEach(cs => {
      let c = out.find(x => x.so === cs);
      if (!c) { c = { so: cs, la: LAMA[cs] || String(cs), ten: "", bai: [], n: 0, ngoai: true }; out.push(c); }
      const ds = theoCh[cs], soSach = c.bai.map(b => b.so);
      const theoSach = ds.every(d => soSach.includes(+d.bai));
      ds.forEach(d => {
        let b = theoSach ? c.bai.find(x => x.so === +d.bai) : c.bai[+d.bai - 1];
        if (!b) { b = { so: +d.bai, ten: "", dang: [], ngoai: true }; c.bai.push(b); }
        b.dang.push(d); c.n += d.n || 0;
      });
    });
    out.sort((a, b) => a.so - b.so);
    out.forEach(c => c.bai.forEach(b => b.dang.sort((x, y) => (x.so || x.dangSo || 0) - (y.so || y.dangSo || 0))));
    return out;
  }
  /* bỏ dấu, chữ thường: tìm "dong dien" vẫn ra "Dòng điện" */
  const boDau = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
  G.CT_LI = { CT, LAMA, xep, boDau };
})(window);
