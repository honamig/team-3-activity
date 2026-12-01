import type { CartItem, Product } from "./types.mts";
import { setLocalStorage } from "./utils.mts";
import { getCart, productToCartItem } from "./cart.mts";
import { findProductById } from "./productData.mts";

function addProductToCart(product: Product) {
  const item: CartItem = productToCartItem(product);
  const color = document.querySelector<HTMLSelectElement>("#productColor")?.value;
  item.productColor = product.colors?.find((option) => option.colorCode === color);
  item.productSize = document.querySelector<HTMLSelectElement>("#productSize")?.value;
  item.productZipper = document.querySelector<HTMLSelectElement>("#productZipper")?.value;

  const cart = getCart();
  const existing = cart.find((entry) =>
    entry.productId === item.productId &&
    entry.productColor?.colorCode === item.productColor?.colorCode &&
    entry.productSize === item.productSize &&
    entry.productZipper === item.productZipper,
  );
  if (existing) existing.quantity += 1;
  else cart.push(item);
  setLocalStorage("so-cart", cart);
  window.dispatchEvent(new Event("cart-updated"));
}

async function addToCartHandler(e: Event) {
  const target = e.currentTarget as HTMLButtonElement;
  if (target.dataset.id) {
    const product = await findProductById(target.dataset.id);
    addProductToCart(product);
  }
}

document.getElementById("addToCart")?.addEventListener("click", addToCartHandler);
