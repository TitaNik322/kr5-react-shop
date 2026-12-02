import React, { useState } from "react";
import DataView from "../components/DataView";
import ProductCard from "../components/ProductCard";
import { categories, price } from "../utils/shop";
export default function Catalog({ add }) {
  const [query, setQuery] = useState(""),
    [category, setCategory] = useState(""),
    [sort, setSort] = useState("");
  return (
    <>
      <h1>Каталог клавиатур</h1>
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
      </div>
      <DataView>
        {(products) => {
          const list = products.filter(
            (p) =>
              p.title.toLowerCase().includes(query.trim().toLowerCase()) &&
              (!category || p.category === category),
          );
          if (sort === "price") list.sort((a, b) => price(a) - price(b));
          if (sort === "title")
            list.sort((a, b) => a.title.localeCompare(b.title, "ru"));
          return list.length ? (
            <div className="grid">
              {list.map((p) => (
                <ProductCard key={p.id} product={p} add={add} />
              ))}
            </div>
          ) : (
            <p>
              {products.length
                ? "По вашему запросу ничего не найдено"
                : "Каталог пока пуст"}
            </p>
          );
        }}
      </DataView>
    </>
  );
}
