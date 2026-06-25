import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/products';
import './Wishlist.css';

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleMoveToCart = (item) => {
    addToCart(item);
    removeFromWishlist(item.id);
  };

  return (
    <main className="wishlist-page section">
      <div className="container">
        <h1 className="wishlist-page__title">❤️ Sản Phẩm Yêu Thích</h1>

        {wishlist.length === 0 ? (
          <div className="wishlist-page__empty">
            <span className="wishlist-page__empty-icon">💝</span>
            <h2>Chưa có sản phẩm yêu thích</h2>
            <p>Hãy khám phá và thêm sản phẩm vào danh sách yêu thích!</p>
            <Link to="/" className="btn btn-primary">Khám phá sản phẩm</Link>
          </div>
        ) : (
          <div className="wishlist-grid">
            {wishlist.map(item => (
              <div key={item.id} className="wishlist-item glass-card">
                <img src={item.image} alt={item.name} className="wishlist-item__img"
                  onError={(e) => { e.target.src = `https://placehold.co/120x120/e8f0fe/234bbb?text=SP`; }}
                />
                <div className="wishlist-item__info">
                  <span className="wishlist-item__brand">{item.brand}</span>
                  <Link to={`/product/${item.id}`} className="wishlist-item__name">{item.name}</Link>
                  <span className="wishlist-item__price">{formatPrice(item.salePrice)}</span>
                </div>
                <div className="wishlist-item__actions">
                  <button className="btn btn-primary btn--sm" onClick={() => handleMoveToCart(item)}>
                    <i className="fa-solid fa-cart-plus"></i> Thêm giỏ hàng
                  </button>
                  <button className="wishlist-item__remove" onClick={() => removeFromWishlist(item.id)}>
                    <i className="fa-solid fa-trash-can"></i> Xóa
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
