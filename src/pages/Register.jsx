import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Register.css';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    fullname: '',
    birthDate: '',
    gender: 'male',
    address: '',
    phoneNumber: '',
    email: '',
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validateField = (name, value) => {
    let error = '';
    const trimmed = value.trim();

    switch (name) {
      case 'username':
        const usernameRegex = /^[a-zA-Z0-9_]{8,}$/;
        if (!usernameRegex.test(trimmed)) {
          error = 'Tên đăng nhập ít nhất 8 ký tự và chỉ chứa chữ, số và dấu gạch dưới.';
        }
        break;
      case 'password':
        if (trimmed.length < 8) {
          error = 'Mật khẩu phải có ít nhất 8 ký tự.';
        }
        break;
      case 'confirmPassword':
        if (trimmed !== formData.password.trim()) {
          error = 'Mật khẩu nhập lại không trùng khớp.';
        }
        break;
      case 'fullname':
        // Hỗ trợ cả tiếng Việt có dấu, ít nhất 3 từ
        const fullnameRegex = /^[a-zA-ZÀ-ỹ\u00C0-\u1EF9]+(\s+[a-zA-ZÀ-ỹ\u00C0-\u1EF9]+){2,}$/;
        if (!fullnameRegex.test(trimmed)) {
          error = 'Họ và tên phải có ít nhất 3 từ và không chứa ký tự đặc biệt.';
        }
        break;
      case 'birthDate':
        if (!trimmed) {
          error = 'Vui lòng chọn ngày sinh.';
        } else {
          const birth = new Date(trimmed);
          const now = new Date();
          if (birth >= now) {
            error = 'Ngày sinh phải ở trong quá khứ.';
          }
        }
        break;
      case 'phoneNumber':
        const phoneRegex = /^\d{10}$/;
        if (!phoneRegex.test(trimmed)) {
          error = 'Số điện thoại phải có đúng 10 chữ số.';
        }
        break;
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(trimmed)) {
          error = 'Địa chỉ email không hợp lệ.';
        }
        break;
      default:
        break;
    }
    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (touched[name]) {
      const error = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate all fields
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      if (key !== 'gender' && key !== 'address') {
        const error = validateField(key, formData[key]);
        if (error) {
          newErrors[key] = error;
        }
      }
    });

    setErrors(newErrors);
    setTouched(
      Object.keys(formData).reduce((acc, key) => {
        acc[key] = true;
        return acc;
      }, {})
    );

    if (Object.keys(newErrors).length === 0) {
      const accountData = {
        username: formData.username.trim(),
        password: formData.password.trim(),
        fullname: formData.fullname.trim(),
        birthDate: formData.birthDate,
        gender: formData.gender,
        address: formData.address.trim(),
        phoneNumber: formData.phoneNumber.trim(),
        email: formData.email.trim(),
      };

      // Register the account (saves to localStorage and sets as current user)
      register(accountData);
      
      // Save original format account to localStorage 'account' for compliance
      localStorage.setItem('account', JSON.stringify(accountData));

      // Show success alert & redirect
      alert('Đăng ký tài khoản thành công!');
      navigate('/');
    } else {
      // Focus the first input with error
      const firstErrorKey = Object.keys(newErrors)[0];
      const element = document.getElementById(firstErrorKey);
      if (element) {
        element.focus();
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  return (
    <main className="register-page" style={{ backgroundImage: "url('/img/backgroundDangKy.webp')" }}>
      <div className="container register-container">
        <form onSubmit={handleSubmit} className="register-form glass-card">
          <h1 className="register-title">Đăng Ký Tài Khoản</h1>
          
          <div className="form-section">
            <h2 className="form-section-title">Thông tin đăng nhập</h2>
            
            <div className="form-group">
              <label htmlFor="username">Tên đăng nhập *</label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`form-control ${errors.username ? 'is-invalid' : ''}`}
                placeholder="Nhập ít nhất 8 ký tự (chữ, số, _)"
              />
              {errors.username && <small className="error-text">{errors.username}</small>}
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="password">Mật khẩu *</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                  placeholder="Mật khẩu từ 8 ký tự"
                />
                {errors.password && <small className="error-text">{errors.password}</small>}
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword">Nhập lại mật khẩu *</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`}
                  placeholder="Xác nhận lại mật khẩu"
                />
                {errors.confirmPassword && <small className="error-text">{errors.confirmPassword}</small>}
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2 className="form-section-title">Thông tin cá nhân</h2>

            <div className="form-group">
              <label htmlFor="fullname">Họ và tên *</label>
              <input
                type="text"
                id="fullname"
                name="fullname"
                value={formData.fullname}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`form-control ${errors.fullname ? 'is-invalid' : ''}`}
                placeholder="Nhập đầy đủ họ và tên (ví dụ: Nguyễn Văn A)"
              />
              {errors.fullname && <small className="error-text">{errors.fullname}</small>}
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="birthDate">Ngày sinh *</label>
                <input
                  type="date"
                  id="birthDate"
                  name="birthDate"
                  value={formData.birthDate}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`form-control ${errors.birthDate ? 'is-invalid' : ''}`}
                />
                {errors.birthDate && <small className="error-text">{errors.birthDate}</small>}
              </div>

              <div className="form-group">
                <label>Giới tính *</label>
                <div className="gender-options">
                  <label className="gender-label">
                    <input
                      type="radio"
                      name="gender"
                      value="male"
                      checked={formData.gender === 'male'}
                      onChange={handleChange}
                    />
                    <span>Nam</span>
                  </label>
                  <label className="gender-label">
                    <input
                      type="radio"
                      name="gender"
                      value="female"
                      checked={formData.gender === 'female'}
                      onChange={handleChange}
                    />
                    <span>Nữ</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="address">Địa chỉ</label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="form-control"
                placeholder="Nhập địa chỉ của bạn"
              />
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="phoneNumber">Điện thoại *</label>
                <input
                  type="text"
                  id="phoneNumber"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`form-control ${errors.phoneNumber ? 'is-invalid' : ''}`}
                  placeholder="Ví dụ: 0867677891"
                />
                {errors.phoneNumber && <small className="error-text">{errors.phoneNumber}</small>}
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                  placeholder="Ví dụ: petshop@gmail.com"
                />
                {errors.email && <small className="error-text">{errors.email}</small>}
              </div>
            </div>
          </div>

          <button type="submit" className="btn btn-accent btn-register">
            Đăng Ký Tài Khoản
          </button>

          <div className="register-footer">
            <span>Đã có tài khoản? </span>
            <Link to="/" className="login-link">Quay lại trang chủ để Đăng nhập</Link>
          </div>
        </form>
      </div>
    </main>
  );
}
