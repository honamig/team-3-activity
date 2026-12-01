import type { CartItem, Product } from "./types.mts";
import { getLocalStorage, setLocalStorage } from "./utils.mts";

export function productToCartItem(product: Product): CartItem {
  return {
    productId: product.id,
    productName: product.name,
    price: product.listPrice,
    finalPrice: product.finalPrice,
    productImageSrc: product.images.primaryMedium,
    productUrl: `/products/${product.id}`,
    productCategory: product.category,
    productColor: product.colors?.[0],
    quantity: product.quantity ?? 1,
  };
}

// Preserve carts saved before cart items had their own shape.
export function getCart(): CartItem[] {
  const saved = getLocalStorage("so-cart") ?? [];
  if (!Array.isArray(saved)) return [];
  const cart = saved.map((item: CartItem | Product) =>
    "productId" in item ? item : productToCartItem(item),
  );
  setLocalStorage("so-cart", cart);
  return cart;
}
