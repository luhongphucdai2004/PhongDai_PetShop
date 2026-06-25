import { Link } from 'react-router-dom';
import { useState } from 'react';
import './Footer.css';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      {/* Newsletter */}
      <div className="footer__newsletter">
        <div className="container">
          <div className="footer__newsletter-inner">
            <div className="footer__newsletter-text">
              <h2>Thành viên PhongDaiers</h2>
              <p>Đăng ký thành viên ngay hôm nay để nhận email về sản phẩm mới và chương trình khuyến mãi</p>
            </div>
            <form className="footer__newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Email của bạn..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-accent">
                {subscribed ? '✓ Đã đăng ký!' : 'Đăng ký'}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="footer__main">
        <div className="container">
          <div className="footer__grid">
            <div className="footer__col">
              <h3 className="footer__heading">Shop</h3>
              <ul className="footer__links">
                <li><Link to="/dog">Dành Cho Chó</Link></li>
                <li><Link to="/cat">Dành Cho Mèo</Link></li>
                <li><Link to="/brands">Thương Hiệu</Link></li>
                <li><Link to="/">Blogs</Link></li>
                <li><Link to="/brands">Bộ Sưu Tập</Link></li>
              </ul>
            </div>

            <div className="footer__col">
              <h3 className="footer__heading">Phong Đại PetShop</h3>
              <ul className="footer__links">
                <li><Link to="/">Giới Thiệu</Link></li>
                <li><Link to="/register">Thành Viên PhongDaiers</Link></li>
                <li><Link to="/">Điều Khoản Sử Dụng</Link></li>
                <li><Link to="/">Tuyển Dụng</Link></li>
              </ul>
            </div>

            <div className="footer__col">
              <h3 className="footer__heading">Hỗ Trợ Khách Hàng</h3>
              <ul className="footer__links">
                <li><a href="#">Chính Sách Đổi Trả Hàng</a></li>
                <li><a href="#">Phương Thức Vận Chuyển</a></li>
                <li><a href="#">Chính Sách Bảo Mật</a></li>
                <li><a href="#">Phương Thức Thanh Toán</a></li>
                <li><a href="#">Chính Sách Hoàn Tiền</a></li>
              </ul>
            </div>

            <div className="footer__col">
              <h3 className="footer__heading">Liên Hệ</h3>
              <div className="footer__contact">
                <p><strong>CÔNG TY CỔ PHẦN THUƠNG MẠI & DỊCH VỤ Phong Đại</strong></p>
                <p>MST: 0316459054</p>
                <p>116 Nguyễn Văn Thủ, Phường Đa Kao, Quận 1, TP. Hồ Chí Minh</p>
                <p className="footer__contact-item">
                  <i className="fa-solid fa-phone"></i>
                  <span>Hotline: 0867677891</span>
                </p>
                <p className="footer__contact-item">
                  <i className="fa-solid fa-envelope"></i>
                  <span>marketing@phongdaishoppet.vn</span>
                </p>
                <div className="footer__social">
                  <a href="#" aria-label="Facebook"><i className="fa-brands fa-facebook"></i></a>
                  <a href="#" aria-label="Instagram"><i className="fa-brands fa-square-instagram"></i></a>
                  <a href="#" aria-label="TikTok"><i className="fa-brands fa-tiktok"></i></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© 2024 Phong Đại Pet Shop. All Rights Reserved. Powered By PhongDai Pet Shop.</p>
        </div>
      </div>

      {/* Back to top */}
      <button className="footer__back-to-top" onClick={scrollToTop} title="Lên đầu trang">
        <i className="fa-solid fa-arrow-up"></i>
      </button>
    </footer>
  );
}
