/* =====================================================
   FILE ĐỂ BẠN ĐIỀN NỘI DUNG — chỉ cần sửa file này.
   Để trống ""  thì web tự hiện khung "Chưa có dữ liệu".
   File đính kèm: bỏ vào thư mục "files" rồi ghi "files/ten-file.pdf"
   ===================================================== */

// Trang 1: giới thiệu
const GIOI_THIEU = {
  mucTieuHocTap: "• Xây dựng quy trình lưu trữ tài liệu khoa học, làm việc nhóm hiệu quả và kiểm chứng thông tin trước khi sử dụng.\n• Phát triển khả năng ứng dụng AI có trách nhiệm vào nghiên cứu và học tập liên ngành, đồng thời rèn luyện kỹ năng trình bày, quản trị dự án và tự học bền vững.",
  mucTieuPortfolio: "• Thể hiện hệ thống kỹ năng số và tư duy ứng dụng AI đã tích lũy sau môn học.\n• Lưu trữ tập trung các sản phẩm, báo cáo và minh chứng thực hành để dễ tra cứu, đối chiếu và chia sẻ.\n• Tạo một hồ sơ học tập trực quan, có tính cập nhật cho các học phần tiếp theo.",
  anhDaiDien: "files/anh-dai-dien.png"
};

// Ảnh nhân vật đi trên bản đồ (để trống thì dùng nhân vật vẽ sẵn)
const ANH_NHAN_VAT = "files/nhanvat.png";

// Trang 2: 6 bài tập = 6 ngôi nhà
// yeuCau = tóm tắt ngắn trên thẻ | link = nút "Mã nguồn" (link Drive, file...)
// mucTieu, pdf (đường dẫn file trong thư mục files/, ví dụ "files/bai1.pdf") = hiện ở trang chi tiết
const BAI_TAP = [
  {
    so: 1, icon: "💻", tenNha: "Tệp & thư mục", mai: "#e77f99",
    ten: "Thao tác cơ bản với tệp tin và thư mục",
    chuong: "Bài tập 1 - Bài 1: Máy tính và các thiết bị ngoại vi",
    yeuCau: "Cấu trúc thư mục tối ưu, quy tắc đặt tên tệp, kèm ảnh chụp minh họa.",
    mucTieu: "Rèn luyện kỹ năng tạo, đổi tên, sao chép, di chuyển, xóa tệp tin và thư mục một cách thành thạo trên hệ điều hành Windows (có thể điều chỉnh cho macOS/Linux).", pdf: "files/bai1.pdf", link: ""
  },
  {
    so: 2, icon: "🔎", tenNha: "Tìm kiếm", mai: "#e6a93c",
    ten: "Tìm kiếm và đánh giá thông tin học thuật",
    chuong: "Bài tập 2 - Bài 2: Khai thác dữ liệu và thông tin",
    yeuCau: "Kết quả tìm kiếm bằng toán tử nâng cao và bảng đánh giá nguồn tin.",
    mucTieu: "Phát triển kỹ năng tìm kiếm và đánh giá thông tin học thuật từ các nguồn đáng tin cậy.", pdf: "files/bai2.pdf", link: ""
  },
  {
    so: 3, icon: "🤖", tenNha: "Viết Prompt", mai: "#8f7bd1",
    ten: "Viết Prompt hiệu quả cho các tác vụ học tập",
    chuong: "Bài tập 2 - Bài 3: Tổng quan về trí tuệ nhân tạo",
    yeuCau: "So sánh Prompt ban đầu và Prompt cải tiến cùng kết quả đầu ra từ AI.",
    mucTieu: "Phát triển kỹ năng viết prompt hiệu quả để tận dụng tối đa khả năng của các mô hình ngôn ngữ lớn trong học tập.", pdf: "files/bai3.pdf", link: ""
  },
  {
    so: 4, icon: "🤝", tenNha: "Hợp tác", mai: "#4f9fd0",
    ten: "Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm",
    chuong: "Bài tập 3 - Bài 4: Giao tiếp và hợp tác trong môi trường số",
    yeuCau: "Minh chứng dùng công cụ quản lý dự án nhóm và cách phối hợp trực tuyến.",
    mucTieu: "Thành thạo các công cụ hợp tác trực tuyến và thể hiện năng lực quản lý, điều phối cá nhân trong dự án nhóm.", pdf: "files/bai4.pdf", link: ""
  },
  {
    so: 5, icon: "🎨", tenNha: "Sáng tạo", mai: "#d9715b",
    ten: "Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung",
    chuong: "Bài tập 2 - Bài 5: Sáng tạo nội dung số",
    yeuCau: "Sản phẩm nội dung số hoàn thiện (ảnh, video hoặc bài viết) được AI hỗ trợ.",
    mucTieu: "Thành thạo việc sử dụng các công cụ AI tạo sinh để hỗ trợ quá trình sáng tạo nội dung số.", pdf: "files/bai5.pdf", link: ""
  },
  {
    so: 6, icon: "🛡️", tenNha: "AI trách nhiệm", mai: "#3f9a83",
    ten: "Sử dụng AI có trách nhiệm trong học tập và nghiên cứu",
    chuong: "Bài tập 4 - Bài 6: An toàn và liêm chính học thuật trong môi trường số",
    yeuCau: "Bộ nguyên tắc cá nhân về sử dụng AI có trách nhiệm.",
    mucTieu: "Phát triển kỹ năng sử dụng AI có trách nhiệm và đạo đức trong học tập và nghiên cứu.", pdf: "files/bai6.pdf", link: ""
  }
];

// Trang 3: tổng kết
const TONG_KET = {
  traiNghiem: "Học kỳ I năm nhất mang lại nhiều trải nghiệm mới khi mình phải làm quen với nhịp học đại học và hoàn thành các bài tập ứng dụng trên máy tính. Qua đó, mình chủ động và tự tin hơn khi tự quản lý việc học cũng như làm việc nhóm.",
  kienThuc: "• Quản lý tệp, định dạng tài liệu và trình bày sản phẩm số.\n• Đánh giá thông tin học thuật, viết prompt hiệu quả và giữ liêm chính học thuật khi dùng AI.\n• Lập kế hoạch, theo dõi tiến độ nhóm (Trello) và phối hợp làm video/thuyết trình.",
  tamDac: "Biết cách áp dụng công nghệ số và AI vào thực tế để biến các bài tập rời rạc thành một Portfolio gọn gàng, logic và có thể kiểm chứng lại được.",
  thachThuc: "• Cân bằng thời gian giữa việc ôn thi cuối kỳ nhiều môn và hoàn thiện dự án cá nhân, bài nhóm.\n• Xử lý các lỗi kỹ thuật nhỏ, đồng bộ định dạng và tiến độ khi phối hợp nhiều thành viên."
};

// Liên hệ (để trống thì hiện khung trống)
const LIEN_HE = { email: "pnhatminh2438@gmail.com", facebook: "", zalo: "" };
