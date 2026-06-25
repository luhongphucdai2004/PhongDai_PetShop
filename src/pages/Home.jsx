import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { homeProducts, knowledgeArticles, stores, testimonials, formatPrice } from '../data/products';
import './Home.css';

export default function Home() {
  // Flash sale countdown
  const [timeLeft, setTimeLeft] = useState({ hours: 5, minutes: 30, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) { seconds--; }
        else if (minutes > 0) { minutes--; seconds = 59; }
        else if (hours > 0) { hours--; minutes = 59; seconds = 59; }
        else { hours = 5; minutes = 30; seconds = 0; } // reset
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const bannerSlides = [
    { gradient: 'linear-gradient(135deg, #0a1628 0%, #1a2a5e 50%, #234bbb 100%)', title: 'Giảm đến 50%', subtitle: 'Thức ăn cao cấp cho Boss', cta: 'Mua ngay', link: '/dog', emoji: '🐕' },
    { gradient: 'linear-gradient(135deg, #1a0a28 0%, #3a1a5e 50%, #6b3fa0 100%)', title: 'Bộ sưu tập mới', subtitle: 'Thức ăn dinh dưỡng cho mèo', cta: 'Khám phá', link: '/cat', emoji: '🐈' },
    { gradient: 'linear-gradient(135deg, #0a2818 0%, #1a5e3a 50%, #23bb6b 100%)', title: 'Thương hiệu uy tín', subtitle: 'Royal Canin, Zenith, Whiskas...', cta: 'Xem thêm', link: '/brands', emoji: '⭐' },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % bannerSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const flashSaleProducts = homeProducts.filter(p => p.price !== p.salePrice).slice(0, 6);

  return (
    <main className="home">
      {/* Hero Banner */}
      <section className="hero">
        {bannerSlides.map((slide, i) => (
          <div key={i} className={`hero__slide ${i === currentSlide ? 'active' : ''}`} style={{ background: slide.gradient }}>
            <div className="container hero__content">
              <div className="hero__text">
                <span className="hero__tag">Phong Đại PetShop</span>
                <h1 className="hero__title">{slide.title}</h1>
                <p className="hero__subtitle">{slide.subtitle}</p>
                <Link to={slide.link} className="btn btn-ghost hero__cta">{slide.cta} <i className="fa-solid fa-arrow-right"></i></Link>
              </div>
              <div className="hero__visual">
                <span className="hero__emoji">{slide.emoji}</span>
              </div>
            </div>
          </div>
        ))}
        <div className="hero__dots">
          {bannerSlides.map((_, i) => (
            <button key={i} className={`hero__dot ${i === currentSlide ? 'active' : ''}`} onClick={() => setCurrentSlide(i)}></button>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="categories section">
        <div className="container">
          <div className="categories__grid">
            <Link to="/dog" className="category-card category-card--dog">
              <span className="category-card__emoji">🐕</span>
              <h3>Thức ăn cho Chó</h3>
              <p>10+ sản phẩm</p>
            </Link>
            <Link to="/cat" className="category-card category-card--cat">
              <span className="category-card__emoji">🐈</span>
              <h3>Thức ăn cho Mèo</h3>
              <p>10+ sản phẩm</p>
            </Link>
            <Link to="/brands" className="category-card category-card--brand">
              <span className="category-card__emoji">⭐</span>
              <h3>Thương hiệu</h3>
              <p>9 thương hiệu</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Products */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Được Boss yêu thích 🐾</h2>
            <Link to="/dog" className="view-all-link">Xem tất cả <i className="fa-solid fa-arrow-right"></i></Link>
          </div>
          <div className="product-grid">
            {homeProducts.slice(0, 8).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Flash Sale */}
      <section className="flash-sale section" id="flash-sale">
        <div className="container">
          <div className="section-header">
            <div className="flash-sale__header">
              <h2 className="section-title">⚡ Flash Sale</h2>
              <div className="flash-sale__timer">
                <div className="flash-sale__time-box">{String(timeLeft.hours).padStart(2, '0')}</div>
                <span>:</span>
                <div className="flash-sale__time-box">{String(timeLeft.minutes).padStart(2, '0')}</div>
                <span>:</span>
                <div className="flash-sale__time-box">{String(timeLeft.seconds).padStart(2, '0')}</div>
              </div>
            </div>
          </div>
          <div className="product-grid">
            {flashSaleProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Knowledge */}
      <section className="section knowledge-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Chăm Boss Cùng Phong Đại 🐾</h2>
            <Link to="/" className="view-all-link">Xem tất cả <i className="fa-solid fa-arrow-right"></i></Link>
          </div>
          <div className="knowledge__grid">
            {knowledgeArticles.map(article => (
              <article key={article.id} className="knowledge-card">
                <div className="knowledge-card__image">
                  <img src={article.image} alt={article.title}
                    onError={(e) => { e.target.src = 'https://placehold.co/400x250/e8f0fe/234bbb?text=Blog'; }}
                  />
                </div>
                <div className="knowledge-card__content">
                  <h3>{article.title}</h3>
                  <p>{article.excerpt}</p>
                  <a href="#" className="knowledge-card__link">Đọc thêm <i className="fa-solid fa-arrow-right"></i></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Stores */}
      <section className="section stores-section">
        <div className="container">
          <div className="section-header" style={{ justifyContent: 'center' }}>
            <h2 className="section-title" style={{ textAlign: 'center' }}>Mua Trực Tiếp Tại Cửa Hàng</h2>
          </div>
          <div className="stores__grid">
            {stores.map(store => (
              <div key={store.id} className="store-card glass-card">
                <img src={store.image} alt={store.name} className="store-card__img"
                  onError={(e) => { e.target.src = 'https://placehold.co/600x300/e8f0fe/234bbb?text=Store'; }}
                />
                <div className="store-card__info">
                  <h3>{store.name}</h3>
                  <p><i className="fa-solid fa-location-dot"></i> {store.address}</p>
                  <a href={store.mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    <i className="fa-solid fa-map-location-dot"></i> Chỉ Đường
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials-section">
        <div className="container">
          <div className="section-header" style={{ justifyContent: 'center' }}>
            <h2 className="section-title" style={{ textAlign: 'center' }}>Đánh Giá Từ Khách Hàng ❤️</h2>
          </div>
          <div className="testimonials__grid">
            {testimonials.map(t => (
              <div key={t.id} className="testimonial-card glass-card">
                <div className="testimonial-card__header">
                  <span className="testimonial-card__avatar">{t.avatar}</span>
                  <div>
                    <h4>{t.name}</h4>
                    <div className="testimonial-card__stars">
                      {[...Array(t.rating)].map((_, i) => <i key={i} className="fa-solid fa-star"></i>)}
                    </div>
                  </div>
                </div>
                <p className="testimonial-card__text">"{t.comment}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
