import CartButton from "../components/CartButton";
import React from "react";
import { Link, useParams } from "react-router-dom";
import DataView from "../components/DataView";
import { asset, categories, money, price } from "../utils/shop";
export default function Product({ cart, change }) {
  const { productId } = useParams();
  return (
    <>
      <Link to="/catalog">Назад в каталог</Link>
      <DataView key={productId} id={productId}>
        {(p) =>
          p ? (
            <div className="detail">
              <img src={asset(p.image)} alt={p.title} />
              <section>
                <small>{categories[p.category]}</small>
                <h1>{p.title}</h1>
                <p>{p.description}</p>
                <dl>
                  {Object.entries({
                    Формат: p.format,
                    Подключение: p.connection,
                    Переключатели: p.switches,
                    Рейтинг: p.rating + " / 5",
                  }).map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <h2>{money(price(p))}</h2>
                <p>{p.isAvailable ? "В наличии" : "Нет в наличии"}</p>
                <CartButton product={p} quantity={cart[p.id]} change={change} />{" "}
                <Link to={"/order?product=" + p.id}>Оставить заявку</Link>
              </section>
            </div>
          ) : (
            <h1>Товар не найден</h1>
          )
        }
      </DataView>
    </>
  );
}
