import React from "react";
import { useNavigate } from "react-router-dom";

export default function CartButton({ product, inCart, add }) {
  const navigate = useNavigate();
  return (
    <button
      type="button"
      className={inCart ? "in-cart" : undefined}
      disabled={!product.isAvailable && !inCart}
      onClick={() => (inCart ? navigate("/cart") : add(product))}
    >
      <span aria-live="polite">{inCart ? "В корзине" : "В корзину"}</span>
    </button>
  );
}
