import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import Quantity from "./Quantity";

export default function CartButton({ product, quantity = 0, change }) {
  const navigate = useNavigate();
  const action = useRef(null);
  const inCart = quantity > 0;
  return (
    <div className="cart-controls">
      <button
        ref={action}
        type="button"
        className={inCart ? "in-cart" : undefined}
        disabled={!product.isAvailable && !inCart}
        onClick={() => (inCart ? navigate("/cart") : change(product.id, 1))}
      >
        <span aria-live="polite">{inCart ? "В корзине" : "В корзину"}</span>
      </button>
      {inCart && (
        <Quantity
          product={product}
          quantity={quantity}
          change={change}
          onRemove={() => action.current?.focus()}
        />
      )}
    </div>
  );
}
