import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './AuthModal.css';

export default function AuthModal({ onClose }) {
  const [isLogin, setIsLogin] = useState(true);
  const { login, register } = useAuth();
  const [form, setForm] = useState({ username: '', password: '', confirmPassword: '', fullname: '', birthDate: '', gender: 'male', address: '', phoneNumber: '', email: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const result = login(form.username, form.password);
    if (result.success) {
      setMessage('Đăng nhập thành công!');
      setTimeout(onClose, 1000);
    } else {
      setMessage(result.message);
    }
  };

  const validate = () => {
    const errs = {};
    if (!/^[a-zA-Z0-9_]{8,}$/.test(form.username)) errs.username = 'Ít nhất 8 ký tự, chỉ chữ/số/gạch dưới';
    if (form.password.length < 8) errs.password = 'Mật khẩu ít nhất 8 ký tự';
    if (form.password !== form.confirmPassword) errs.confirmPassword = 'Mật khẩu không khớp';
    if (!form.fullname.trim()) errs.fullname = 'Vui lòng nhập họ tên';
    if (!form.birthDate) errs.birthDate = 'Vui lòng chọn ngày sinh';
    if (!/^\d{10}$/.test(form.phoneNumber)) errs.phoneNumber = 'Số điện thoại phải có 10 số';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Email không hợp lệ';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (!validate()) return;
    register(form);
    setMessage('Đăng ký thành công!');
    setTimeout(onClose, 1000);
  };

  return (
    <div className="auth-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="auth-modal">
        <button className="auth-modal__close" onClick={onClose}><i className="fa-solid fa-xmark"></i></button>

        <div className="auth-modal__tabs">
          <button className={`auth-modal__tab ${isLogin ? 'active' : ''}`} onClick={() => { setIsLogin(true); setMessage(''); }}>Đăng nhập</button>
          <button className={`auth-modal__tab ${!isLogin ? 'active' : ''}`} onClick={() => { setIsLogin(false); setMessage(''); }}>Đăng ký</button>
        </div>

        {message && <div className={`auth-modal__message ${message.includes('thành công') ? 'success' : 'error'}`}>{message}</div>}

        {isLogin ? (
          <form className="auth-modal__form" onSubmit={handleLogin}>
            <div className="auth-modal__field">
              <label>Tài khoản</label>
              <input type="text" name="username" value={form.username} onChange={handleChange} placeholder="Nhập tên đăng nhập" required />
            </div>
            <div className="auth-modal__field">
              <label>Mật khẩu</label>
              <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Nhập mật khẩu" required />
            </div>
            <button type="submit" className="btn btn-primary auth-modal__submit">Đăng nhập</button>
          </form>
        ) : (
          <form className="auth-modal__form" onSubmit={handleRegister}>
            <div className="auth-modal__field">
              <label>Tên đăng nhập</label>
              <input type="text" name="username" value={form.username} onChange={handleChange} placeholder="Ít nhất 8 ký tự" />
              {errors.username && <small className="auth-modal__error">{errors.username}</small>}
            </div>
            <div className="auth-modal__row">
              <div className="auth-modal__field">
                <label>Mật khẩu</label>
                <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Ít nhất 8 ký tự" />
                {errors.password && <small className="auth-modal__error">{errors.password}</small>}
              </div>
              <div className="auth-modal__field">
                <label>Nhập lại mật khẩu</label>
                <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} />
                {errors.confirmPassword && <small className="auth-modal__error">{errors.confirmPassword}</small>}
              </div>
            </div>
            <div className="auth-modal__field">
              <label>Họ và tên</label>
              <input type="text" name="fullname" value={form.fullname} onChange={handleChange} />
              {errors.fullname && <small className="auth-modal__error">{errors.fullname}</small>}
            </div>
            <div className="auth-modal__row">
              <div className="auth-modal__field">
                <label>Ngày sinh</label>
                <input type="date" name="birthDate" value={form.birthDate} onChange={handleChange} />
                {errors.birthDate && <small className="auth-modal__error">{errors.birthDate}</small>}
              </div>
              <div className="auth-modal__field">
                <label>Giới tính</label>
                <div className="auth-modal__radios">
                  <label><input type="radio" name="gender" value="male" checked={form.gender === 'male'} onChange={handleChange} /> Nam</label>
                  <label><input type="radio" name="gender" value="female" checked={form.gender === 'female'} onChange={handleChange} /> Nữ</label>
                </div>
              </div>
            </div>
            <div className="auth-modal__field">
              <label>Địa chỉ</label>
              <input type="text" name="address" value={form.address} onChange={handleChange} />
            </div>
            <div className="auth-modal__row">
              <div className="auth-modal__field">
                <label>Điện thoại</label>
                <input type="text" name="phoneNumber" value={form.phoneNumber} onChange={handleChange} placeholder="10 số" />
                {errors.phoneNumber && <small className="auth-modal__error">{errors.phoneNumber}</small>}
              </div>
              <div className="auth-modal__field">
                <label>Email</label>
                <input type="email" name="email" value={form.email} onChange={handleChange} />
                {errors.email && <small className="auth-modal__error">{errors.email}</small>}
              </div>
            </div>
            <button type="submit" className="btn btn-accent auth-modal__submit">Đăng ký</button>
          </form>
        )}
      </div>
    </div>
  );
}
