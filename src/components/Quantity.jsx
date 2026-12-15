import React, { useState } from "react";

export default function Quantity({ product, quantity, change, onRemove }) {
  const [draft, setDraft] = useState(null);
  const value = draft ?? String(quantity);
  const valid = /^\d+$/.test(value) && Number(value) <= 99;
  const amount = valid ? Number(value) : quantity;

  function commit(step = 0) {
    setDraft(null);
    if (!valid) return;
    const next = Math.max(0, Math.min(99, amount + step));
    if (next > quantity && !product.isAvailable) return;
    if (next !== quantity) change(product.id, next - quantity);
    if (next === 0 && onRemove) requestAnimationFrame(onRemove);
  }

  // Apply a pending edit and the clicked step together, without a separate blur.
  function keepDraft(event) {
    if (draft !== null) event.preventDefault();
  }

  return (
    <div className="quantity" role="group" aria-label={"Количество " + product.title}>
      <button
        type="button"
        aria-label={(amount === 1 ? "Убрать из корзины " : "Уменьшить количество ") + product.title}
        onPointerDown={keepDraft}
        onClick={() => commit(-1)}
      >
        −
      </button>
      <input
        type="text"
        inputMode="numeric"
        enterKeyHint="done"
        aria-label={"Количество " + product.title + " от 0 до 99"}
        aria-invalid={!valid}
        value={value}
        onFocus={(event) => event.target.select()}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={() => commit()}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            event.currentTarget.blur();
          }
          if (event.key === "Escape") setDraft(null);
        }}
      />
      <button
        type="button"
        aria-label={"Увеличить количество " + product.title}
        disabled={!product.isAvailable || amount >= 99}
        onPointerDown={keepDraft}
        onClick={() => commit(1)}
      >
        +
      </button>
    </div>
  );
}
