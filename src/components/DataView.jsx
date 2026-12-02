import React, { useEffect, useState } from "react";
import { getProducts, getProductById } from "../api/productsApi";
export default function DataView({ id, children }) {
  const [attempt, retry] = useState(0);
  const [result, setResult] = useState({ loading: true });
  useEffect(() => {
    let active = true;
    setResult({ loading: true });
    const request = id === undefined ? getProducts() : getProductById(id);
    request
      .then((data) => active && setResult({ data }))
      .catch(() => active && setResult({ error: true }));
    return () => {
      active = false;
    };
  }, [id, attempt]);
  if (result.loading) return <p role="status">Загружаем каталог…</p>;
  if (result.error)
    return (
      <section role="alert">
        <h2>Каталог недоступен</h2>
        <p>Проверьте соединение и попробуйте снова.</p>
        <button onClick={() => retry((n) => n + 1)}>Повторить загрузку</button>
      </section>
    );
  return children(result.data);
}
