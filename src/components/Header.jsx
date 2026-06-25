import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import AuthModal from './AuthModal';
import CartSidebar from './CartSidebar';
import './Header.css';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { cartCount } = useCart();
  const { wishlist } = useWishlist();
  const { isLoggedIn, user, logout } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { path: '/dog', label: 'Chó' },
    { path: '/cat', label: 'Mèo' },
    { path: '/brands', label: 'Thương hiệu' },
    { path: '/', label: 'Khuyến mãi', hash: '#flash-sale' },
  ];

  return (
    <>
      <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
        {/* Announcement Bar */}
        <div className="announcement-bar">
          <div className="container announcement-bar__inner">
            <span>
              Giảm đến <strong>50% OFF</strong> Cho thành viên Phong Đại ShopPet
            </span>
            <Link to="/register" className="announcement-bar__btn">Đăng ký ngay!</Link>
          </div>
        </div>

        {/* Main Header */}
        <div className="header__main">
          <div className="container header__main-inner">
            {/* Logo */}
            <Link to="/" className="header__logo">
              <span className="header__logo-icon">🐾</span>
              <div className="header__logo-text">
                <span className="header__logo-name">Phong Đại</span>
                <span className="header__logo-sub">PetShop</span>
              </div>
            </Link>

            {/* Search */}
            <div className="header__search">
              <i className="fa-solid fa-magnifying-glass header__search-icon"></i>
              <input
                type="text"
                placeholder="Tìm kiếm sản phẩm..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="header__search-input"
              />
              {searchQuery && (
                <button className="header__search-clear" onClick={() => setSearchQuery('')}>
                  <i className="fa-solid fa-xmark"></i>
                </button>
              )}
            </div>

            {/* Actions */}
            <div className="header__actions">
              <div className="header__hotline">
                <i className="fa-solid fa-phone"></i>
                <div>
                  <small>Hotline</small>
                  <strong>086 767 7891</strong>
                </div>
              </div>

              <Link to="/wishlist" className="header__action-btn" title="Wishlist">
                <i className="fa-regular fa-heart"></i>
                {wishlist.length > 0 && <span className="header__badge">{wishlist.length}</span>}
                <span className="header__action-label">Wishlist</span>
              </Link>

              {isLoggedIn ? (
                <div className="header__user-menu">
                  <button className="header__action-btn" title="Tài khoản">
                    <i className="fa-solid fa-user-check"></i>
                    <span className="header__action-label">{user?.username}</span>
                  </button>
                  <div className="header__user-dropdown">
                    <button onClick={logout}>Đăng xuất</button>
                  </div>
                </div>
              ) : (
                <button className="header__action-btn" onClick={() => setShowAuth(true)} title="Đăng nhập">
                  <i className="fa-regular fa-user"></i>
                  <span className="header__action-label">Đăng nhập</span>
                </button>
              )}

              <button className="header__action-btn header__cart-btn" onClick={() => setShowCart(true)} title="Giỏ hàng">
                <i className="fa-solid fa-cart-shopping"></i>
                {cartCount > 0 && <span className="header__badge">{cartCount}</span>}
                <span className="header__action-label">Giỏ hàng</span>
              </button>

              {/* Mobile menu toggle */}
              <button className="header__hamburger" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                <span className={`hamburger-line ${mobileMenuOpen ? 'open' : ''}`}></span>
              </button>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className={`header__nav ${mobileMenuOpen ? 'header__nav--open' : ''}`}>
          <div className="container header__nav-inner">
            {navLinks.map(link => (
              <Link
                key={link.path + (link.hash || '')}
                to={link.path}
                className={`header__nav-link ${location.pathname === link.path ? 'active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      {/* Spacer */}
      <div className="header-spacer"></div>

      {/* Modals */}
      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
      <CartSidebar isOpen={showCart} onClose={() => setShowCart(false)} />
    </>
  );
}
