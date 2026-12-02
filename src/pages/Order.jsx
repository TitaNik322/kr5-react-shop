import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import DataView from "../components/DataView";
function Form({ products, initial }) {
  const blank = {
    name: "",
    email: "",
    phone: "",
    topic: "",
    comment: "",
    consent: false,
  };
  const [fields, setFields] = useState({ ...blank, topic: initial }),
    [errors, setErrors] = useState({}),
    [sent, setSent] = useState(false);
  function update(key, value) {
    setFields((old) => ({ ...old, [key]: value }));
    setErrors((old) => ({ ...old, [key]: undefined }));
    setSent(false);
  }
  function submit(event) {
    event.preventDefault();
    const problems = {};
    if (fields.name.trim().length < 2)
      problems.name = "Введите имя (минимум два символа)";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim()))
      problems.email = "Введите корректный email";
    if (
      !/^\+?[\d\s()-]+$/.test(fields.phone.trim()) ||
      !/^\d{10,15}$/.test(fields.phone.replace(/\D/g, ""))
    )
      problems.phone = "Введите телефон из 10–15 цифр";
    if (!fields.topic) problems.topic = "Выберите товар или тему";
    if (!fields.consent) problems.consent = "Требуется согласие";
    setErrors(problems);
    if (!Object.keys(problems).length) {
      setFields(blank);
      setSent(true);
    }
  }
  function props(key) {
    return {
      id: key,
      "aria-invalid": !!errors[key],
      "aria-describedby": errors[key] ? key + "-error" : undefined,
      value: fields[key],
      onChange: (e) => update(key, e.target.value),
    };
  }
  const error = (key) =>
    errors[key] && (
      <span className="error" id={key + "-error"} role="alert">
        {errors[key]}
      </span>
    );
  return (
    <form noValidate onSubmit={submit}>
      {[
        ["name", "Имя", "text"],
        ["email", "Email", "email"],
        ["phone", "Телефон", "tel"],
      ].map(([key, label, type]) => (
        <label key={key}>
          {label}
          <input type={type} {...props(key)} />
          {error(key)}
        </label>
      ))}
      <label>
        Товар или тема
        <select {...props("topic")}>
          <option value="">Выберите вариант</option>
          <option value="general">Консультация</option>
          <option value="cart">Заказ из корзины</option>
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.title}
            </option>
          ))}
        </select>
        {error("topic")}
      </label>
      <label>
        Комментарий
        <textarea {...props("comment")} rows="3" />
      </label>
      <label className="check">
        <input
          type="checkbox"
          checked={fields.consent}
          aria-invalid={!!errors.consent}
          aria-describedby={errors.consent ? "consent-error" : undefined}
          onChange={(e) => update("consent", e.target.checked)}
        />{" "}
        Согласен на обработку персональных данных
      </label>
      {error("consent")}
      <button>Отправить заявку</button>
      {sent && (
        <p role="status">
          Заявка принята в учебном режиме. Данные остались в браузере.
        </p>
      )}
    </form>
  );
}
export default function Order() {
  const [params] = useSearchParams();
  return (
    <>
      <h1>Заявка</h1>
      <p>Учебная форма. Можно использовать вымышленные контактные данные.</p>
      <DataView>
        {(products) => (
          <Form
            products={products}
            initial={
              products.some((p) => String(p.id) === params.get("product"))
                ? params.get("product")
                : params.get("topic") === "cart"
                  ? "cart"
                  : ""
            }
          />
        )}
      </DataView>
    </>
  );
}
