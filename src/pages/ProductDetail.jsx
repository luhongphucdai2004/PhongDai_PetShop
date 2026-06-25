import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { allProducts, formatPrice, getDiscount } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';
import './ProductDetail.css';

export default function ProductDetail() {
  const { id } = useParams();
  const product = allProducts.find(p => p.id === id);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) return (
    <main className="section"><div className="container" style={{ textAlign: 'center', padding: '80px 0' }}>
      <h2>Không tìm thấy sản phẩm</h2>
      <Link to="/" className="btn btn-primary" style={{ marginTop: 16 }}>Về trang chủ</Link>
    </div></main>
  );

  const discount = getDiscount(product.price, product.salePrice);
  const related = allProducts.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <main className="product-detail section">
      <div className="container">
        <div className="product-detail__breadcrumb">
          <Link to="/">Trang chủ</Link> / <Link to={`/${product.category}`}>{product.category === 'dog' ? 'Chó' : 'Mèo'}</Link> / <span>{product.brand}</span>
        </div>

        <div className="product-detail__main">
          <div className="product-detail__image">
            <img src={product.image} alt={product.name}
              onError={(e) => { e.target.src = `https://placehold.co/500x500/e8f0fe/234bbb?text=${encodeURIComponent(product.brand)}`; }}
            />
            {discount > 0 && <span className="badge badge-sale product-detail__badge">-{discount}%</span>}
          </div>

          <div className="product-detail__info">
            <span className="product-detail__brand">{product.brand}</span>
            <h1 className="product-detail__name">{product.name}</h1>
            <div className="product-detail__rating">
              {[...Array(5)].map((_, i) => (
                <i key={i} className={`fa-${i < Math.floor(product.rating) ? 'solid' : 'regular'} fa-star`}></i>
              ))}
              <span>({product.rating}) · Đã bán 120+</span>
            </div>

            <div className="product-detail__price-box">
              <span className="product-detail__sale-price">{formatPrice(product.salePrice)}</span>
              {product.price !== product.salePrice && (
                <span className="product-detail__original-price">{formatPrice(product.price)}</span>
              )}
              {discount > 0 && <span className="product-detail__save">Tiết kiệm {formatPrice(product.price - product.salePrice)}</span>}
            </div>

            <p className="product-detail__desc">{product.description}</p>

            <div className="product-detail__quantity">
              <span>Số lượng:</span>
              <div className="product-detail__qty-control">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>−</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)}>+</button>
              </div>
            </div>

            <div className="product-detail__actions">
              <button className={`btn ${added ? 'btn-success' : 'btn-primary'} product-detail__add-btn`} onClick={handleAddToCart} style={{ flex: 2 }}>
                {added ? <><i className="fa-solid fa-check"></i> Đã thêm vào giỏ!</> : <><i className="fa-solid fa-cart-plus"></i> Thêm vào giỏ hàng</>}
              </button>
              <button className={`btn btn-outline product-detail__wish-btn ${isInWishlist(product.id) ? 'active' : ''}`} onClick={() => toggleWishlist(product)}>
                <i className={`fa-${isInWishlist(product.id) ? 'solid' : 'regular'} fa-heart`}></i>
              </button>
            </div>

            <div className="product-detail__meta">
              <div><i className="fa-solid fa-truck"></i> Giao hàng miễn phí đơn từ 300.000₫</div>
              <div><i className="fa-solid fa-shield-check"></i> Hàng chính hãng 100%</div>
              <div><i className="fa-solid fa-rotate-left"></i> Đổi trả trong 7 ngày</div>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="product-detail__related">
            <h2 className="section-title">Sản phẩm liên quan</h2>
            <div className="product-grid" style={{ marginTop: 24 }}>
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
