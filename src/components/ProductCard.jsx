import CartButton from "./CartButton";
import { Favorites } from "./Layout";
import React from "react";
import { Link } from "react-router-dom";
import { asset, categories, money, price } from "../utils/shop";
export default function ProductCard({ product: p, quantity, change }) {
  const { ids, toggle } = React.useContext(Favorites);
  const liked = ids.includes(p.id);
  return (
    <article>
      <button
        className="heart"
        aria-label={"В избранное: " + p.title}
        aria-pressed={liked}
        onClick={() => toggle(p.id)}
      >
        {liked ? "♥" : "♡"}
      </button>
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
        <div className="buy">
          <strong>
            {p.discountPercent > 0 && <del>{money(p.price)}</del>}
            {money(price(p))}
          </strong>
          <CartButton product={p} quantity={quantity} change={change} />
        </div>
      </div>
    </article>
  );
}
