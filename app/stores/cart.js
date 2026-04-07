import { ref, computed, watch } from "vue";

// Инициализация пустой корзины
export const cartItems = ref([]);

// Загружаем из localStorage только в браузере
if (typeof window !== "undefined" && window.localStorage) {
  const savedCart = JSON.parse(localStorage.getItem("cartItems") || "[]");
  cartItems.value = savedCart;
}

export function useCart() {
  const addItem = (item) => {
    const existing = cartItems.value.find((i) => i.id === item.id);
    if (existing) {
      existing.count = item.count; // обновляем количество
    } else {
      cartItems.value.push({ ...item });
    }
  };

  const updateItem = ({ id, count }) => {
    const item = cartItems.value.find((i) => i.id === id);
    if (item) item.count = count;
  };

  const removeItemById = (id) => {
    const index = cartItems.value.findIndex((i) => i.id === id);
    if (index !== -1) cartItems.value.splice(index, 1);
  };

  const totalPrice = computed(() =>
    cartItems.value.reduce((sum, item) => sum + item.price * item.count, 0),
  );

  if (typeof window !== "undefined" && window.localStorage) {
    watch(
      cartItems,
      (newVal) => {
        localStorage.setItem("cartItems", JSON.stringify(newVal));
      },
      { deep: true },
    );
  }

  return {
    cartItems,
    addItem,
    updateItem,
    removeItemById,
    totalPrice,
  };
}
