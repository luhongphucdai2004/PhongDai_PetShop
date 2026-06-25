import { useState, useMemo } from 'react';
import ProductCard from '../components/ProductCard';
import { catProducts } from '../data/products';
import './ProductsPage.css';

export default function CatProducts() {
  const [sortBy, setSortBy] = useState('default');
  const [brandFilter, setBrandFilter] = useState('all');
  const [priceRange, setPriceRange] = useState('all');

  const brands = [...new Set(catProducts.map(p => p.brand))];

  const filtered = useMemo(() => {
    let result = [...catProducts];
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
            <h1 className="products-page__title">🐈 Thức Ăn Cho Mèo</h1>
            <p className="products-page__subtitle">Hạt, pate, súp thưởng, bánh thưởng dinh dưỡng dành cho mèo</p>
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
          <h2>THỨC ĂN CHO MÈO</h2>
          <p><strong>Thức ăn cho mèo</strong> cung cấp đầy đủ dinh dưỡng theo từng giai đoạn phát triển. Đảm bảo chúng sẽ không bị còi xương hoặc béo phì. Các sản phẩm chăm sóc và phục hồi lông giúp giảm thiểu tình trạng rụng lông rõ rệt.</p>
        </div>
      </div>
    </main>
  );
}
