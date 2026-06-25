import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { formatPrice, getDiscount } from '../data/products';
import './ProductCard.css';

export default function ProductCard({ product, showQuickView = true }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [added, setAdded] = useState(false);
  const inWishlist = isInWishlist(product.id);
  const discount = getDiscount(product.price, product.salePrice);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div className="product-card">
      <div className="product-card__image-wrap">
        <Link to={`/product/${product.id}`} className="product-card__image-link">
          {discount > 0 && <span className="product-card__badge badge-sale">-{discount}%</span>}
          <img src={product.image} alt={product.name} className="product-card__image" loading="lazy"
            onError={(e) => { e.target.src = `https://placehold.co/300x300/e8f0fe/234bbb?text=${encodeURIComponent(product.brand)}`; }}
          />
        </Link>
        <div className="product-card__overlay">
          <button className={`product-card__wishlist-btn ${inWishlist ? 'active' : ''}`} onClick={handleToggleWishlist} title={inWishlist ? 'Xóa khỏi Wishlist' : 'Thêm vào Wishlist'}>
            <i className={`fa-${inWishlist ? 'solid' : 'regular'} fa-heart`}></i>
          </button>
          <button className={`product-card__cart-btn btn ${added ? 'btn-success' : 'btn-primary'}`} onClick={handleAddToCart}>
            {added ? (
              <><i className="fa-solid fa-check"></i> Đã thêm</>
            ) : (
              <><i className="fa-solid fa-cart-plus"></i> Thêm vào giỏ</>
            )}
          </button>
          {showQuickView && (
            <Link to={`/product/${product.id}`} className="product-card__quickview-btn">
              <i className="fa-regular fa-eye"></i>
            </Link>
          )}
        </div>
      </div>

      <div className="product-card__info">
        <span className="product-card__brand">{product.brand}</span>
        <Link to={`/product/${product.id}`} className="product-card__name">{product.name}</Link>
        <div className="product-card__rating">
          {[...Array(5)].map((_, i) => (
            <i key={i} className={`fa-${i < Math.floor(product.rating) ? 'solid' : 'regular'} fa-star`}></i>
          ))}
          <span>({product.rating})</span>
        </div>
        <div className="product-card__price">
          <span className="product-card__price-sale">{formatPrice(product.salePrice)}</span>
          {product.price !== product.salePrice && (
            <span className="product-card__price-original">{formatPrice(product.price)}</span>
          )}
        </div>
      </div>
    </div>
  );
}
