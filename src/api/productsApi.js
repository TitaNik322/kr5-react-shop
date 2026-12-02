export async function getProducts() {
  const response = await fetch(import.meta.env.BASE_URL + "products.json");
  if (!response.ok) throw new Error("Не удалось загрузить каталог");
  const products = await response.json();
  if (!Array.isArray(products)) throw new Error("Некорректный каталог");
  return products;
}
export async function getProductById(productId) {
  return (await getProducts()).find(
    (product) => String(product.id) === productId,
  );
}
