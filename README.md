# Seoul Dream • Thị trấn Byeol

Mở index.html để chơi từ mã nguồn. Giữ nguyên thư mục assets. Để tạo bản HTML độc lập, chạy node build.cjs trong thư mục chứa tệp này. Không cần cài thư viện để chơi hoặc đóng gói.

## Bắt đầu

- Chạm nhãn trên bản đồ để đi. Thử gieo và tưới một luống cây, sau đó khám phá hang và rừng. Trở về thu hoạch sau hai hoạt động có thưởng hoặc hai phút.
- Trong thị trấn, nút thời tiết cho biết sự kiện, số hoạt động trước khi đổi sự kiện và các mốc nhận thưởng. Chạm vào số xu để giao dịch.
- Vào Vườn sao luyện từ vựng và xếp câu. Khi chơi Hứng hoa có thể bấm phím số. Khi câu cá có thể dùng hai phím mũi tên trái và phải.
- Mở tủ đồ, thử trang phục, ghim mục tiêu, may rồi thi theo chủ đề. Phím ? mở hướng dẫn. Xưởng may cho phép nâng cánh đã có. Chọn hệ cánh ở cấp 2 là lựa chọn cố định cho đôi cánh đó.
- Trong Sổ tay, chọn Sao lưu rồi tải bản lưu. Để đổi thiết bị, mở game, vào cùng mục, chọn tệp JSON đã lưu và xác nhận khôi phục. Nên lưu bản dự phòng trước khi thay thế tiến trình.
- Trò chơi chạy cục bộ, không có kết nối tài khoản hoặc máy chủ. Giọng đọc do trình duyệt và hệ điều hành cung cấp. Lưu tự động tùy quyền lưu dữ liệu của trình duyệt và đường dẫn tệp.

## Kiểm thử

Dùng Node.js và Microsoft Edge. Chạy npm install rồi npm test ở thư mục này. Bộ kiểm thử tự tạo hồ sơ trình duyệt tách biệt. Một số bài thử cấp nguyên liệu hoặc điều chỉnh thời gian trong hồ sơ thử để kiểm tra các mốc dài hạn. Tệp ảnh kiểm tra và bản lưu mẫu do bài thử tạo nằm trong work.

- testtown.cjs kiểm tra các điểm đến, câu cá, trồng cây, sưu tập, thú cưng, hang, xưởng may, phần thưởng, chuyển bản lưu và tương thích hồ sơ cũ.
- testextra.cjs kiểm tra lịch, ghép thẻ, ghép câu và chế tạo toàn bộ trang phục.
- testallflowers.cjs kiểm tra nhận diện chữ Hàn, chạm, phím số, hết giờ, mức 6/10 và 7/10.
