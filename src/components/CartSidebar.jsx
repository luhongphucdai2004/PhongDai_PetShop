import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { formatPrice } from '../data/products';
import './CartSidebar.css';

export default function CartSidebar({ isOpen, onClose }) {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

  return (
    <>
      <div className={`cart-overlay ${isOpen ? 'active' : ''}`} onClick={onClose}></div>
      <aside className={`cart-sidebar ${isOpen ? 'active' : ''}`}>
        <div className="cart-sidebar__header">
          <h2><i className="fa-solid fa-cart-shopping"></i> Giỏ hàng <span>({cart.length})</span></h2>
          <button className="cart-sidebar__close" onClick={onClose}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="cart-sidebar__empty">
            <div className="cart-sidebar__empty-icon">🛒</div>
            <p>Giỏ hàng trống</p>
            <span>Hãy thêm sản phẩm yêu thích vào giỏ!</span>
            <button className="btn btn-primary" onClick={onClose}>Tiếp tục mua sắm</button>
          </div>
        ) : (
          <>
            <div className="cart-sidebar__items">
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} className="cart-item__img"
                    onError={(e) => { e.target.src = `https://placehold.co/80x80/e8f0fe/234bbb?text=SP`; }}
                  />
                  <div className="cart-item__info">
                    <h4 className="cart-item__name">{item.name}</h4>
                    <span className="cart-item__brand">{item.brand}</span>
                    <span className="cart-item__price">{formatPrice(item.salePrice || item.price)}</span>
                  </div>
                  <div className="cart-item__actions">
                    <div className="cart-item__quantity">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                    </div>
                    <button className="cart-item__remove" onClick={() => removeFromCart(item.id)}>
                      <i className="fa-solid fa-trash-can"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-sidebar__footer">
              <div className="cart-sidebar__total">
                <span>Tổng tiền:</span>
                <strong>{formatPrice(cartTotal)}</strong>
              </div>
              <Link to="/cart" className="btn btn-primary cart-sidebar__checkout-btn" onClick={onClose}>
                <i className="fa-solid fa-bag-shopping"></i> Xem giỏ hàng
              </Link>
              <Link to="/checkout" className="btn btn-accent cart-sidebar__checkout-btn" onClick={onClose}>
                <i className="fa-solid fa-credit-card"></i> Thanh toán ngay
              </Link>
              <button className="cart-sidebar__clear" onClick={clearCart}>Xóa tất cả</button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
