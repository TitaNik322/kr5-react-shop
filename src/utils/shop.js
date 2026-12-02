export const categories = {
  mechanical: "Механические",
  optical: "Оптические",
  scissor: "Ножничные",
};
export const price = (p) =>
  Math.round((p.price * (100 - p.discountPercent)) / 100);
export const money = (n) => new Intl.NumberFormat("ru-RU").format(n) + " ₽";
export const asset = (path) => import.meta.env.BASE_URL + path;
export function readCart() {
  try {
    const entries = Object.entries(
      JSON.parse(localStorage.getItem("kr5.cart")) || {},
    );
    return Object.fromEntries(
      entries.filter(
        ([id, n]) =>
          /^\d+$/.test(id) && Number.isInteger(n) && n > 0 && n <= 99,
      ),
    );
  } catch {
    return {};
  }
}
