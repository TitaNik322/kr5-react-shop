import React from "react";
import { Link } from "react-router-dom";
import { asset, categories, money, price } from "../utils/shop";
export default function ProductCard({ product: p, add }) {
  return (
    <article>
      <Link to={"/catalog/" + p.id}>
        <img src={asset(p.image)} alt={p.title} />
      </Link>
      <div className="body">
        <small>
          {categories[p.category]} ·{" "}
          {p.isAvailable ? "В наличии" : "Нет в наличии"}
        </small>
        <h2>
          <Link to={"/catalog/" + p.id}>{p.title}</Link>
        </h2>
        <p>{p.description}</p>
        <footer>
          <strong>{money(price(p))}</strong>
          <button disabled={!p.isAvailable} onClick={() => add(p.id)}>
            В корзину
          </button>
        </footer>
      </div>
    </article>
  );
}
