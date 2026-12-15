import React from "react";

export default function Quantity({ product, quantity, change, onRemove }) {
  return (
    <div className="quantity" role="group" aria-label={"Количество " + product.title}>
      <button
        type="button"
        aria-label={(quantity === 1 ? "Убрать из корзины " : "Уменьшить количество ") + product.title}
        onClick={() => {
          change(product.id, -1);
          if (quantity === 1) onRemove?.();
        }}
      >
        −
      </button>
      <output aria-live="polite">{quantity}</output>
      <button
        type="button"
        aria-label={"Увеличить количество " + product.title}
        disabled={!product.isAvailable || quantity >= 99}
        onClick={() => change(product.id, 1)}
      >
        +
      </button>
    </div>
  );
}
