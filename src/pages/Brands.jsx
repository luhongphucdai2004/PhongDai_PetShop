import { Link } from 'react-router-dom';
import { brands, allProducts } from '../data/products';
import './Brands.css';

export default function Brands() {
  return (
    <main className="brands-page section">
      <div className="container">
        <h1 className="brands-page__title">⭐ Thương Hiệu Nổi Bật</h1>
        <p className="brands-page__subtitle">Phong Đại PetShop hợp tác với các thương hiệu uy tín hàng đầu thế giới</p>

        <div className="brands-grid">
          {brands.map(brand => {
            const productCount = allProducts.filter(p => p.brand === brand.name).length;
            return (
              <div key={brand.id} className="brand-card glass-card">
                <div className="brand-card__image">
                  <img src={brand.image} alt={brand.name}
                    onError={(e) => { e.target.src = `https://placehold.co/200x200/e8f0fe/234bbb?text=${encodeURIComponent(brand.name)}`; }}
                  />
                </div>
                <div className="brand-card__info">
                  <h3>{brand.name}</h3>
                  <p>{brand.description}</p>
                  <span className="brand-card__count">{productCount} sản phẩm</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
