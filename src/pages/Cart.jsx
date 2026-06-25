import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/products';
import './Cart.css';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const shippingFee = cartTotal >= 300000 ? 0 : 30000;

  return (
    <main className="cart-page section">
      <div className="container">
        <h1 className="cart-page__title">🛒 Giỏ Hàng</h1>

        {cart.length === 0 ? (
          <div className="cart-page__empty">
            <span className="cart-page__empty-icon">🛒</span>
            <h2>Giỏ hàng trống</h2>
            <p>Hãy thêm sản phẩm vào giỏ hàng để bắt đầu mua sắm!</p>
            <Link to="/" className="btn btn-primary">Tiếp tục mua sắm</Link>
          </div>
        ) : (
          <div className="cart-page__layout">
            <div className="cart-page__items">
              <div className="cart-table">
                <div className="cart-table__header">
                  <span style={{ flex: 2 }}>Sản phẩm</span>
                  <span>Đơn giá</span>
                  <span>Số lượng</span>
                  <span>Thành tiền</span>
                  <span style={{ width: 40 }}></span>
                </div>
                {cart.map(item => (
                  <div key={item.id} className="cart-table__row">
                    <div className="cart-table__product" style={{ flex: 2 }}>
                      <img src={item.image} alt={item.name}
                        onError={(e) => { e.target.src = `https://placehold.co/80x80/e8f0fe/234bbb?text=SP`; }}
                      />
                      <div>
                        <Link to={`/product/${item.id}`} className="cart-table__name">{item.name}</Link>
                        <span className="cart-table__brand">{item.brand}</span>
                      </div>
                    </div>
                    <span className="cart-table__price">{formatPrice(item.salePrice || item.price)}</span>
                    <div className="cart-table__qty">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                    </div>
                    <span className="cart-table__subtotal">{formatPrice((item.salePrice || item.price) * item.quantity)}</span>
                    <button className="cart-table__remove" onClick={() => removeFromCart(item.id)}>
                      <i className="fa-solid fa-trash-can"></i>
                    </button>
                  </div>
                ))}
              </div>
              <div className="cart-page__toolbar">
                <Link to="/" className="btn btn-outline"><i className="fa-solid fa-arrow-left"></i> Tiếp tục mua sắm</Link>
                <button className="btn btn-outline" onClick={clearCart}><i className="fa-solid fa-trash"></i> Xóa tất cả</button>
              </div>
            </div>

            <div className="cart-page__summary glass-card">
              <h3>Tóm tắt đơn hàng</h3>
              <div className="cart-summary__row">
                <span>Tạm tính</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              <div className="cart-summary__row">
                <span>Phí vận chuyển</span>
                <span>{shippingFee === 0 ? <strong style={{color:'var(--success)'}}>Miễn phí</strong> : formatPrice(shippingFee)}</span>
              </div>
              {shippingFee > 0 && <p className="cart-summary__note">Miễn phí vận chuyển cho đơn hàng từ 300.000₫</p>}
              <div className="cart-summary__divider"></div>
              <div className="cart-summary__row cart-summary__total">
                <span>Tổng cộng</span>
                <strong>{formatPrice(cartTotal + shippingFee)}</strong>
              </div>
              <Link to="/checkout" className="btn btn-accent cart-summary__checkout">
                <i className="fa-solid fa-credit-card"></i> Tiến hành thanh toán
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
