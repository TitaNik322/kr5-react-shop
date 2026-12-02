import React, { useState } from "react";
import { Link } from "react-router-dom";
import DataView from "../components/DataView";
import { money, price } from "../utils/shop";
export default function Cart({ cart, change }) {
  const [code, setCode] = useState("");
  const valid = code.trim().toUpperCase() === "KEY10";
  return (
    <>
      <h1>Корзина</h1>
      <DataView>
        {(products) => {
          const items = products.filter((p) => cart[p.id] && p.isAvailable);
          const subtotal = items.reduce(
            (sum, p) => sum + p.price * cart[p.id],
            0,
          );
          const sale = items.reduce((sum, p) => sum + price(p) * cart[p.id], 0);
          const discount = valid ? Math.round(sale * 0.1) : 0;
          if (!items.length)
            return (
              <section>
                <p>Корзина пуста</p>
                <Link to="/catalog">Выбрать клавиатуру</Link>
              </section>
            );
          return (
            <section>
              {items.map((p) => (
                <div className="row" key={p.id}>
                  <Link to={"/catalog/" + p.id}>{p.title}</Link>
                  <div>
                    <button
                      aria-label={"Уменьшить " + p.title}
                      disabled={cart[p.id] <= 1}
                      onClick={() => change(p.id, -1)}
                    >
                      −
                    </button>{" "}
                    {cart[p.id]}{" "}
                    <button
                      aria-label={"Увеличить " + p.title}
                      disabled={cart[p.id] >= 99}
                      onClick={() => change(p.id, 1)}
                    >
                      +
                    </button>
                  </div>
                  <strong>{money(price(p) * cart[p.id])}</strong>
                  <button onClick={() => change(p.id, -99)}>Удалить</button>
                </div>
              ))}
              <div className="summary">
                <label>
                  Промокод
                  <input
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="KEY10"
                  />
                </label>
                {code && (
                  <p role="status">
                    {valid ? "Промокод применён" : "Неизвестный промокод"}
                  </p>
                )}
                <p>Стоимость товаров: {money(subtotal)}</p>
                <p>Скидки на модели: {money(subtotal - sale)}</p>
                <p>Скидка по промокоду: {money(discount)}</p>
                <h2>Итого {money(sale - discount)}</h2>
                <Link className="btn" to="/order?topic=cart">
                  Оставить заявку
                </Link>
              </div>
            </section>
          );
        }}
      </DataView>
    </>
  );
}
