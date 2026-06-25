import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';

import Header from './components/Header';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import DogProducts from './pages/DogProducts';
import CatProducts from './pages/CatProducts';
import Brands from './pages/Brands';
import Wishlist from './pages/Wishlist';
import Register from './pages/Register';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <Router>
            <div className="app-wrapper">
              <Header />
              <div className="main-content-wrapper">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/dog" element={<DogProducts />} />
                  <Route path="/cat" element={<CatProducts />} />
                  <Route path="/brands" element={<Brands />} />
                  <Route path="/wishlist" element={<Wishlist />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/product/:id" element={<ProductDetail />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/checkout" element={<Checkout />} />
                </Routes>
              </div>
              <Footer />
            </div>
          </Router>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
}
