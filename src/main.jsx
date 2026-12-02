import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, NavLink, Link } from "react-router-dom";
import Catalog from "./pages/Catalog";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Order from "./pages/Order";
import Guide from "./pages/Guide";
import { asset, readCart } from "./utils/shop";
import "./style.css";
function Home() {
  return (
    <section className="hero">
      <div>
        <h1>Клавиатуры для работы и игр</h1>
        <p>
          Сравните раскладки, подключение и переключатели, чтобы выбрать свою
          модель.
        </p>
        <Link className="btn" to="/catalog">
          Открыть каталог
        </Link>
      </div>
      <img
        src={asset("images/hero-studio-1200.webp")}
        alt="Рабочее место с клавиатурой"
      />
    </section>
  );
}
function App() {
  const [cart, setCart] = useState(readCart);
  useEffect(() => {
    try {
      localStorage.setItem("kr5.cart", JSON.stringify(cart));
    } catch {
      /* Корзина доступна в памяти при запрете записи. */
    }
  }, [cart]);
  function change(id, delta) {
    setCart((old) => {
      const next = { ...old };
      const count = Math.max(0, Math.min(99, (old[id] || 0) + delta));
      if (count) next[id] = count;
      else delete next[id];
      return next;
    });
  }
  const add = (id) => change(id, 1);
  return (
    <>
      <header>
        <div className="bar">
          <Link className="brand" to="/">
            KeyboardShop
          </Link>
          <nav>
            <NavLink to="/guide">Гид по выбору</NavLink>
            <NavLink to="/catalog">Каталог</NavLink>
            <NavLink to="/order">Заявка</NavLink>
            <NavLink to="/cart">
              Корзина ({Object.values(cart).reduce((a, b) => a + b, 0)})
            </NavLink>
          </nav>
        </div>
      </header>
      <main>
        <Routes>
          <Route path="/guide" element={<Guide />} />
          <Route path="/" element={<Home />} />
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
      </main>
    </>
  );
}
createRoot(document.getElementById("root")).render(
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <App />
  </BrowserRouter>,
);
