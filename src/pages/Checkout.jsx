import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { formatPrice } from '../data/products';
import { Link, useNavigate } from 'react-router-dom';
import './Checkout.css';

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: user?.fullname || '', phone: user?.phoneNumber || '', address: user?.address || '', note: '', payment: 'cod' });
  const [submitted, setSubmitted] = useState(false);
  const shippingFee = cartTotal >= 300000 ? 0 : 30000;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    clearCart();
  };

  if (submitted) {
    return (
      <main className="checkout-page section">
        <div className="container">
          <div className="checkout-success">
            <span className="checkout-success__icon">✅</span>
            <h1>Đặt Hàng Thành Công!</h1>
            <p>Cảm ơn bạn đã mua sắm tại Phong Đại PetShop. Đơn hàng của bạn sẽ được xử lý trong vòng 24 giờ.</p>
            <div className="checkout-success__info">
              <p><strong>Người nhận:</strong> {form.name}</p>
              <p><strong>Số điện thoại:</strong> {form.phone}</p>
              <p><strong>Địa chỉ:</strong> {form.address}</p>
              <p><strong>Phương thức thanh toán:</strong> {form.payment === 'cod' ? 'Thanh toán khi nhận hàng' : 'Chuyển khoản ngân hàng'}</p>
            </div>
            <Link to="/" className="btn btn-primary">Tiếp tục mua sắm</Link>
          </div>
        </div>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="checkout-page section">
        <div className="container" style={{ textAlign: 'center', padding: '80px 0' }}>
          <h2>Giỏ hàng trống</h2>
          <p style={{ color: 'var(--text-secondary)', margin: '12px 0 24px' }}>Vui lòng thêm sản phẩm vào giỏ hàng trước khi thanh toán</p>
          <Link to="/" className="btn btn-primary">Mua sắm ngay</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page section">
      <div className="container">
        <h1 className="checkout-page__title">💳 Thanh Toán</h1>
        <div className="checkout-page__layout">
          <form className="checkout-form glass-card" onSubmit={handleSubmit}>
            <h2>Thông tin giao hàng</h2>
            <div className="checkout-form__field">
              <label>Họ và tên *</label>
              <input type="text" name="name" value={form.name} onChange={handleChange} required />
            </div>
            <div className="checkout-form__field">
              <label>Số điện thoại *</label>
              <input type="tel" name="phone" value={form.phone} onChange={handleChange} required />
            </div>
            <div className="checkout-form__field">
              <label>Địa chỉ giao hàng *</label>
              <input type="text" name="address" value={form.address} onChange={handleChange} required />
            </div>
            <div className="checkout-form__field">
              <label>Ghi chú</label>
              <textarea name="note" value={form.note} onChange={handleChange} placeholder="Ghi chú cho đơn hàng..." rows="3"></textarea>
            </div>

            <h2>Phương thức thanh toán</h2>
            <div className="checkout-payment">
              <label className={`checkout-payment__option ${form.payment === 'cod' ? 'active' : ''}`}>
                <input type="radio" name="payment" value="cod" checked={form.payment === 'cod'} onChange={handleChange} />
                <i className="fa-solid fa-money-bill-wave"></i>
                <div>
                  <strong>Thanh toán khi nhận hàng (COD)</strong>
                  <span>Thanh toán bằng tiền mặt khi nhận hàng</span>
                </div>
              </label>
              <label className={`checkout-payment__option ${form.payment === 'bank' ? 'active' : ''}`}>
                <input type="radio" name="payment" value="bank" checked={form.payment === 'bank'} onChange={handleChange} />
                <i className="fa-solid fa-building-columns"></i>
                <div>
                  <strong>Chuyển khoản ngân hàng</strong>
                  <span>Chuyển khoản qua tài khoản ngân hàng</span>
                </div>
              </label>
            </div>

            <button type="submit" className="btn btn-accent checkout-form__submit">
              <i className="fa-solid fa-lock"></i> Đặt hàng - {formatPrice(cartTotal + shippingFee)}
            </button>
          </form>

          <div className="checkout-summary glass-card">
            <h3>Đơn hàng ({cart.length} sản phẩm)</h3>
            <div className="checkout-summary__items">
              {cart.map(item => (
                <div key={item.id} className="checkout-summary__item">
                  <div className="checkout-summary__item-img-wrap">
                    <img src={item.image} alt={item.name}
                      onError={(e) => { e.target.src = `https://placehold.co/50x50/e8f0fe/234bbb?text=SP`; }}
                    />
                    <span className="checkout-summary__qty-badge">{item.quantity}</span>
                  </div>
                  <span className="checkout-summary__item-name">{item.name}</span>
                  <span className="checkout-summary__item-price">{formatPrice((item.salePrice || item.price) * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="checkout-summary__row"><span>Tạm tính</span><span>{formatPrice(cartTotal)}</span></div>
            <div className="checkout-summary__row"><span>Vận chuyển</span><span>{shippingFee === 0 ? <strong style={{color:'var(--success)'}}>Miễn phí</strong> : formatPrice(shippingFee)}</span></div>
            <div className="checkout-summary__divider"></div>
            <div className="checkout-summary__row checkout-summary__total"><span>Tổng cộng</span><strong>{formatPrice(cartTotal + shippingFee)}</strong></div>
          </div>
        </div>
      </div>
    </main>
  );
}
