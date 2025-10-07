export default function Footer() {
  return (
    <footer className="bg-linear-to-r from-[#2BC0E4]  to-[#93F9B9] border-t mt-12 text-white">
      <div className=" max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-lg font-semibold mb-2">Vxnat</h3>
          <p>Học online chuyên sâu</p>
          <p>Hotline 1: 19001568</p>
          <p>Hotline 2: 090 488 6095</p>
          <p>Email: cskh@vxnat.vn</p>
          <p>08H00 - 17h30, thứ 2 - thứ 7</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-2">Về Vxnat</h3>
          <p>Giới thiệu về Vxnat</p>
          <p>Hướng dẫn sử dụng</p>
          <p>Kích hoạt khóa học</p>
          <p>Góc chia sẻ</p>
          <p>Biếu khoản dịch vụ</p>
          <p>Chính sách bảo mật</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-2">Hợp tác</h3>
          <p>Đăng ký giảng viên</p>
          <p>Giải pháp e-learning</p>
          <p>Đào tạo doanh nghiệp</p>
          <p>Đào tạo inhouse</p>
          <p>Affiliate</p>
          <p>Quay dựng video</p>
        </div>
      </div>
      <div className="text-sm text-center px-4 py-4">
        <p>
          © Công ty cổ phần đào tạo trực tuyến Vxnat - 247 Cầu Giấy, P. Dịch
          Vọng, Q. Cầu Giấy, Hà Nội
        </p>
        <p>
          Đại diện: Ông Nguyễn Anh Tú | Mã số thuế: 0107695766 cấp tại Sở KH&DT
          thành phố Hà Nội
        </p>
      </div>
    </footer>
  );
}
