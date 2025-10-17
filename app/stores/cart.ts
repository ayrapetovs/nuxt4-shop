import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

export const useCartStore = defineStore('cart', () => {

  const items = ref<CartItem[]>([]);

  const totalPrice = computed(() =>
    items.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  );

  const totalQuantity = computed(() =>
    items.value.reduce((sum, item) => sum + item.quantity, 0)
  );

  function addToCart(product: CartItem) {
    const existing = items.value.find((item) => item.id === product.id);
    if (existing) {
      existing.quantity += product.quantity;
    } else {
      items.value.push({ ...product });
    }
  }

  function removeFromCart(productId: number) {
    items.value = items.value.filter((item) => item.id !== productId);
  }

  function clearCart() {
    items.value = [];
  }

  function increaseQuantity(productId: number) {
    const item = items.value.find((i) => i.id === productId);
    if (item) item.quantity++;
  }

  function decreaseQuantity(productId: number) {
    const item = items.value.find((i) => i.id === productId);
    if (item) {
      item.quantity--;
      if (item.quantity <= 0) removeFromCart(productId);
    }
  }

  return {
    items,
    totalPrice,
    totalQuantity,
    addToCart,
    removeFromCart,
    clearCart,
    increaseQuantity,
    decreaseQuantity,
  };
},
{
  persist: true
}
);