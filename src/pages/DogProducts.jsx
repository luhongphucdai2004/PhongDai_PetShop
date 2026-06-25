import { useState, useMemo } from 'react';
import ProductCard from '../components/ProductCard';
import { dogProducts } from '../data/products';
import './ProductsPage.css';

export default function DogProducts() {
  const [sortBy, setSortBy] = useState('default');
  const [brandFilter, setBrandFilter] = useState('all');
  const [priceRange, setPriceRange] = useState('all');

  const brands = [...new Set(dogProducts.map(p => p.brand))];

  const filtered = useMemo(() => {
    let result = [...dogProducts];
    if (brandFilter !== 'all') result = result.filter(p => p.brand === brandFilter);
    if (priceRange === 'low') result = result.filter(p => p.salePrice < 50000);
    else if (priceRange === 'mid') result = result.filter(p => p.salePrice >= 50000 && p.salePrice < 100000);
    else if (priceRange === 'high') result = result.filter(p => p.salePrice >= 100000);
    if (sortBy === 'price-asc') result.sort((a, b) => a.salePrice - b.salePrice);
    else if (sortBy === 'price-desc') result.sort((a, b) => b.salePrice - a.salePrice);
    else if (sortBy === 'name') result.sort((a, b) => a.name.localeCompare(b.name));
    return result;
  }, [sortBy, brandFilter, priceRange]);

  return (
    <main className="products-page section">
      <div className="container">
        <div className="products-page__header">
          <div>
            <h1 className="products-page__title">🐕 Thức Ăn Cho Chó</h1>
            <p className="products-page__subtitle">Bao gồm các loại hạt, pate, bánh thưởng, xương gặm dành cho chó</p>
          </div>
        </div>

        <div className="products-page__layout">
          <aside className="products-page__sidebar">
            <div className="filter-group">
              <h3>Thương hiệu</h3>
              <label className="filter-option">
                <input type="radio" name="brand" checked={brandFilter === 'all'} onChange={() => setBrandFilter('all')} />
                <span>Tất cả</span>
              </label>
              {brands.map(brand => (
                <label key={brand} className="filter-option">
                  <input type="radio" name="brand" checked={brandFilter === brand} onChange={() => setBrandFilter(brand)} />
                  <span>{brand}</span>
                </label>
              ))}
            </div>
            <div className="filter-group">
              <h3>Khoảng giá</h3>
              {[['all', 'Tất cả'], ['low', 'Dưới 50.000₫'], ['mid', '50.000₫ - 100.000₫'], ['high', 'Trên 100.000₫']].map(([val, label]) => (
                <label key={val} className="filter-option">
                  <input type="radio" name="price" checked={priceRange === val} onChange={() => setPriceRange(val)} />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </aside>

          <div className="products-page__content">
            <div className="products-page__toolbar">
              <span>{filtered.length} sản phẩm</span>
              <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="products-page__sort">
                <option value="default">Sắp xếp mặc định</option>
                <option value="price-asc">Giá thấp → cao</option>
                <option value="price-desc">Giá cao → thấp</option>
                <option value="name">Theo tên A-Z</option>
              </select>
            </div>
            <div className="product-grid">
              {filtered.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            {filtered.length === 0 && (
              <div className="products-page__empty">
                <p>Không tìm thấy sản phẩm phù hợp</p>
                <button className="btn btn-outline" onClick={() => { setBrandFilter('all'); setPriceRange('all'); }}>Xóa bộ lọc</button>
              </div>
            )}
          </div>
        </div>

        <div className="products-page__info">
          <h2>THỨC ĂN CHO CHÓ</h2>
          <p>Bao gồm các loại <strong>hạt cho chó, pate chó, súp thưởng, bánh mềm, xương gặm sạch răng, thịt sấy khô,...</strong> nhằm cung cấp một chế độ dinh dưỡng đầy đủ cho chó. Mỗi giống chó ở mỗi giai đoạn phát triển khác nhau sẽ cần các loại thức ăn và các chế độ dinh dưỡng khác nhau. Phong Đại luôn mang đến những thương hiệu thức ăn tốt nhất trên thế giới.</p>
        </div>
      </div>
    </main>
  );
}
