import { Favorites } from "../components/Layout";
import { Link, useSearchParams } from "react-router-dom";
import React, { useState } from "react";
import DataView from "../components/DataView";
import ProductCard from "../components/ProductCard";
import { categories, price } from "../utils/shop";
export default function Catalog({ cart, change }) {
  const [params] = useSearchParams();
  const favorites = params.get("favorites") === "1";
  const { ids } = React.useContext(Favorites);
  const [available, setAvailable] = useState(false);
  const [query, setQuery] = useState(""),
    [category, setCategory] = useState(""),
    [sort, setSort] = useState("");
  return (
    <>
      <h1>{favorites ? "Избранное" : "Каталог клавиатур"}</h1>
      {favorites && <Link to="/catalog">Весь каталог</Link>}
      <div className="filters">
        <label>
          Название
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Например, Keychron"
          />
        </label>
        <label>
          Категория
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Все категории</option>
            {Object.entries(categories).map(([key, title]) => (
              <option key={key} value={key}>
                {title}
              </option>
            ))}
          </select>
        </label>
        <label>
          Сортировка
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="">По умолчанию</option>
            <option value="price">Сначала дешевле</option>
            <option value="title">По названию</option>
          </select>
        </label>
        <label className="check">
          <input
            type="checkbox"
            checked={available}
            onChange={(e) => setAvailable(e.target.checked)}
          />{" "}
          Только в наличии
        </label>
        <button
          onClick={() => {
            setQuery("");
            setCategory("");
            setSort("");
            setAvailable(false);
          }}
        >
          Сбросить
        </button>
      </div>
      <DataView>
        {(products) => {
          const list = products.filter(
            (p) =>
              (!favorites || ids.includes(p.id)) &&
              (!available || p.isAvailable) &&
              p.title.toLowerCase().includes(query.trim().toLowerCase()) &&
              (!category || p.category === category),
          );
          if (sort === "price") list.sort((a, b) => price(a) - price(b));
          if (sort === "title")
            list.sort((a, b) => a.title.localeCompare(b.title, "ru"));
          return list.length ? (
            <div className="grid">
              {list.map((p) => (
                <ProductCard key={p.id} product={p} quantity={cart[p.id]} change={change} />
              ))}
            </div>
          ) : (
            <p>
              {favorites && !ids.length
                ? "В избранном пока нет моделей"
                : products.length
                  ? "По вашему запросу ничего не найдено"
                  : "Каталог пока пуст"}
            </p>
          );
        }}
      </DataView>
    </>
  );
}
