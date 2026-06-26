import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Category from './pages/Category';
import Product from './pages/Product';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Success from './pages/Success';
import Info from './pages/Info';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/category/:slug" element={<Category />} />
        <Route path="/product/:slug" element={<Product />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/success" element={<Success />} />
        <Route path="/about" element={<Info title="Про нас" />} />
        <Route path="/delivery" element={<Info title="Доставка та оплата" />} />
        <Route path="/returns" element={<Info title="Повернення та обмін" />} />
        <Route path="*" element={<Info title="Сторінку не знайдено" />} />
      </Routes>
    </Layout>
  );
}
