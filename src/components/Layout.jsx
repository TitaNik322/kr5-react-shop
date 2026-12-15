import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
export const Favorites = React.createContext(null);
function saved(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
export default function Layout({ count, children }) {
  const { pathname, search } = useLocation();
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => saved("kr5.dark", false) === true);
  const [ids, setIds] = useState(() => {
    const value = saved("kr5.likes", []);
    return Array.isArray(value) ? value : [];
  });
  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [pathname, search]);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("kr5.dark", JSON.stringify(dark));
      localStorage.setItem("kr5.likes", JSON.stringify(ids));
    } catch {
      /* Настройки доступны в текущей вкладке */
    }
  }, [dark, ids]);
  function toggle(id) {
    setIds((old) =>
      old.includes(id) ? old.filter((item) => item !== id) : [...old, id],
    );
  }
  return (
    <Favorites.Provider value={{ ids, toggle }}>
      <div className="announcement" id="top">
        Хороший день начинается с хорошей клавиатуры
      </div>
      <header>
        <div className="bar">
          <Link className="brand" to="/">
            <span aria-hidden="true">k</span>KeyboardShop<sup>®</sup>
          </Link>
          <button
            className="menu"
            aria-expanded={open}
            aria-controls="navigation"
            onClick={() => setOpen(!open)}
          >
            Меню ☰
          </button>
          <nav
            id="navigation"
            aria-label="Основная навигация"
            className={open ? "expanded" : ""}
            onClick={() => setOpen(false)}
          >
            <NavLink to="/">Главная</NavLink>
            <NavLink to="/catalog">Каталог</NavLink>
            <NavLink to="/guide">Гид по выбору</NavLink>
            <NavLink to="/order">Заявка</NavLink>
          </nav>
          <div className="tools">
            <Link
              to="/catalog?favorites=1"
              aria-label={"Избранное: " + ids.length}
            >
              ♡ {ids.length}
            </Link>
            <Link to="/cart">
              Корзина <b>{count}</b>
            </Link>
            <button
              aria-label="Тёмная тема"
              aria-pressed={dark}
              onClick={() => setDark(!dark)}
            >
              {dark ? "☀" : "☾"}
            </button>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className="bottom">
        <div className="bar columns">
          <div>
            <Link className="brand" to="/">
              KeyboardShop®
            </Link>
            <p>
              Найди свой ритм
              <br />
              Начни с первого нажатия
            </p>
          </div>
          <nav aria-label="Навигация в подвале">
            <Link to="/catalog">Каталог</Link>
            <Link to="/catalog?favorites=1">Избранное</Link>
            <Link to="/cart">Корзина</Link>
          </nav>
          <nav aria-label="Помощь">
            <Link to="/guide">Как выбрать клавиатуру</Link>
            <Link to="/order">Обратная связь</Link>
            <a href="#top">Вернуться наверх</a>
          </nav>
        </div>
        <div className="bar credits">
          <span>© 2026 KeyboardShop</span>
          <a href="https://github.com/TitaNik322/kr4-js-shop#фотографии">
            Источники фотографий
          </a>
        </div>
      </footer>
    </Favorites.Provider>
  );
}
