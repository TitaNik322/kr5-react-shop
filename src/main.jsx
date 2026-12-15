import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Catalog from "./pages/Catalog";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Order from "./pages/Order";
import Guide from "./pages/Guide";
import { readCart } from "./utils/shop";
import "./style.css";
import Home from "./pages/Home";
import Layout from "./components/Layout";
function App() {
  const [{ cart, notice }, setShop] = useState(() => ({
    cart: readCart(),
    notice: null,
  }));
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => {
      setShop((state) => state.notice === notice ? { ...state, notice: null } : state);
    }, 3200);
    return () => clearTimeout(timer);
  }, [notice]);
  useEffect(() => {
    try {
      localStorage.setItem("kr5.cart", JSON.stringify(cart));
    } catch {
      /* Корзина доступна в памяти при запрете записи. */
    }
  }, [cart]);
  function change(id, delta, title) {
    setShop(({ cart: old }) => {
      const next = { ...old };
      const count = Math.max(0, Math.min(99, (old[id] || 0) + delta));
      if (count) next[id] = count;
      else delete next[id];
      let message = null;
      if (title) {
        message = count > (old[id] || 0)
          ? { text: `${title} добавлен в корзину · ${count} шт.` }
          : { text: `${title} уже в корзине в максимальном количестве (99 шт.)` };
      }
      return { cart: next, notice: message };
    });
  }
  function add(product) {
    if (product.isAvailable) change(product.id, 1, product.title);
  }
  return (
    <Layout count={Object.values(cart).reduce((a, b) => a + b, 0)}>
      <div className="cart-notice" role="status" aria-live="polite" aria-atomic="true">
        {notice?.text}
      </div>
      <Routes>
        <Route path="/guide" element={<Guide />} />
        <Route path="/" element={<Home add={add} />} />
        <Route path="/catalog" element={<Catalog add={add} />} />
        <Route path="/catalog/:productId" element={<Product add={add} />} />
        <Route path="/cart" element={<Cart cart={cart} change={change} />} />
        <Route path="/order" element={<Order />} />
        <Route
          path="*"
          element={
            <>
              <h1>Страница не найдена</h1>
              <p>Ошибка 404</p>
              <Link to="/">На главную</Link>
            </>
          }
        />
      </Routes>
    </Layout>
  );
}
createRoot(document.getElementById("root")).render(
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <App />
  </BrowserRouter>,
);
