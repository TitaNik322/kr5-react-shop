import React from "react";
import { Link } from "react-router-dom";
import DataView from "../components/DataView";
import ProductCard from "../components/ProductCard";
import { asset } from "../utils/shop";
export default function Home({ cart, change }) {
  return (
    <>
      <section className="hero">
        <div>
          <small>Меньше шума. Больше характера</small>
          <h1>
            Твой стол
            <br />
            Твои правила
            <br />
            <em>Твоя клавиатура</em>
          </h1>
          <p>Для кода, любимых игр и больших идей</p>
          <div className="actions">
            <Link className="btn" to="/catalog">
              Найти свою
            </Link>
            <a href="#popular">Посмотреть коллекцию</a>
          </div>
        </div>
        <figure>
          <picture>
            <source
              media="(max-width:640px)"
              srcSet={asset("images/hero-studio-640.webp")}
            />
            <img
              src={asset("images/hero-studio-1200.webp")}
              alt="Кремовая клавиатура на столе рядом с чашкой кофе"
            />
          </picture>
          <figcaption>Всё начинается с нажатия</figcaption>
        </figure>
      </section>
      <section className="features">
        {[
          ["Раскладка", "От компактной TKL до полноразмерной"],
          ["Переключатели", "Механика, оптика и ножничные модели"],
          ["Подключение", "USB, Bluetooth и комбинированные варианты"],
        ].map(([name, text], i) => (
          <div key={name}>
            <small>0{i + 1}</small>
            <div>
              <strong>{name}</strong>
              <br />
              {text}
            </div>
          </div>
        ))}
      </section>
      <section id="popular">
        <div className="row">
          <h2>Найди свой характер</h2>
          <Link to="/catalog">Весь каталог</Link>
        </div>
        <DataView>
          {(products) =>
            products.length ? (
              <>
                <p>
                  {products.length} моделей ·{" "}
                  {products.filter((p) => p.isAvailable).length} в наличии
                </p>
                <div className="grid">
                  {products.slice(0, 3).map((p) => (
                    <ProductCard key={p.id} product={p} quantity={cart[p.id]} change={change} />
                  ))}
                </div>
              </>
            ) : (
              <p>Каталог пока пуст</p>
            )
          }
        </DataView>
      </section>
      <section className="help">
        <div>
          <h2>Начни с ощущений</h2>Сравни формат, переключатели и подключение
        </div>
        <Link className="btn" to="/guide">
          Гид по выбору
        </Link>
      </section>
    </>
  );
}
