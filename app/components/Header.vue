<template>
  <Offcanvas :isOpen="isMobile" @close="isMobile = false" />

  <header class="header">
    <div class="container header-top">
      <div class="logo">Пицца-и-роллы</div>
      <div class="city-selector">
        <svg
          width="14"
          height="18"
          viewBox="0 0 14 18"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7 0C3.134 0 0 3.134 0 7C0 12.25 7 18 7 18C7 18 14 12.25 14 7C14 3.134 10.866 0 7 0ZM7 9.5C5.619 9.5 4.5 8.381 4.5 7C4.5 5.619 5.619 4.5 7 4.5C8.381 4.5 9.5 5.619 9.5 7C9.5 8.381 8.381 9.5 7 9.5Z"
            fill="#999"
          />
        </svg>
        Краснодар
      </div>
      <nav class="top-nav">
        <a href="#top">Акции</a>
        <a href="#">О нас</a>
        <a href="#">Доставка</a>
        <a href="#">Контакты</a>
      </nav>
      <div class="header-contact">
        <div class="phone">+998 95 588 34 96</div>
        <div class="work-time">Прием заказов с 11:00 до 23:00</div>
      </div>
      <button class="hamburger" @click="isMobile = true" style="display: none">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#333"
          stroke-width="2"
        >
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </button>
    </div>

    <div class="container header-bottom">
      <nav class="main-nav">
        <a href="#" class="nav-title">Комбо наборы</a>
        <a href="#" class="nav-title">Пицца</a>
        <a href="#" class="nav-title">Роллы</a>
        <a href="#" class="nav-title">Суши</a>
        <a href="#" class="nav-title">Сеты</a>
        <a href="#" class="nav-title">Вок и закуски</a>
        <a href="#" class="nav-title">Салаты</a>
        <a href="#" class="nav-title">Десерты</a>
        <a href="#" class="nav-title">Напитки</a>
      </nav>
      <div class="user-actions">
        <a class="search-btn" @click.prevent="toggleDropdown">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#666"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        </a>

        <div class="separator"></div>

        <div class="cart-wrapper" style="position: relative">
          <button class="new-cart-btn" @click="isOpen = !isOpen" type="button">
            <div class="cart-icon">
              <svg
                width="23"
                height="26"
                viewBox="0 0 23 26"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6.73266 9.69302V7.48876M16.198 9.69302V7.48876M6.73266 7.48876H4C2.89543 7.48876 2 8.38419 2 9.48876V23.1229C2 24.2274 2.89543 25.1229 4 25.1229H18.9307C20.0352 25.1229 20.9307 24.2274 20.9307 23.1229V9.48876C20.9307 8.38419 20.0352 7.48876 18.9307 7.48876H16.198M6.73266 7.48876H16.198M6.73266 7.48876V5.2845C6.73266 2.84879 8.85645 0.875977 11.4653 0.875977C14.0801 0.875977 16.198 2.8543 16.198 5.2845V7.48876"
                  stroke="#242424"
                  stroke-width="1.5"
                  stroke-linecap="round"
                />
                <path
                  d="M10.7464 17.9008L9.02881 16.4209"
                  stroke="#242424"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M14.296 15.0393L10.7455 17.903"
                  stroke="#242424"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              <span class="badge">{{ cartCount }}</span>
            </div>
            <span>{{ totalPrice }}₽</span>
          </button>

          <!-- Popup корзины -->
          <div v-if="isOpen" class="cart-popup">
            <div
              v-for="item in cartItems"
              :key="item.id"
              class="cart-popup-item"
            >
              <img :src="item.img" :alt="item.title" />

              <span class="cart-item-title">{{ item.title }}</span>
              <span class="cart-item-title">{{ item.count }} шт</span>

              <span class="cart-item-price"
                >{{ item.price * item.count }} ₽</span
              >
            </div>

            <div class="cart-popup-footer" v-if="cartItems.length > 0">
              <span>Итого: {{ totalPrice }} ₽</span>
              <button class="btn-to-cart">Перейти к оформлению</button>
            </div>
            <div v-else style="padding: 10px">Корзина пуста</div>
          </div>
        </div>

        <a href="#" class="profile-btn">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#666"
            stroke-width="2"
          >
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
          <span>174 💎</span>
        </a>
      </div>
    </div>

    <div class="search-dropdown" v-show="isOpened" id="searchDropdown">
      <div class="container search-dropdown-inner">
        <div class="search-input-wrapper">
          <input
            type="text"
            placeholder="Поиск..."
            class="search-input"
            v-model="query"
            @focus="isOpened = true"
          />
          <button class="search-clear" @click="clearInput">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#999"
              stroke-width="2"
            >
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <button class="btn btn-find" @click="search">Найти</button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed } from "vue";
import { useCart } from "../stores/cart";
import Offcanvas from "./mobile/MobileSidebar.vue";

// ── Stores ────────────────────────────────────────────────────
const { cartItems, totalPrice } = useCart();

const cartCount = computed(() => cartItems.value.length);

const isOpen = ref(false);
const isOpened = ref(false);

const isMobile = ref(false);

const query = ref("");

const openSidebar = () => {
  isMobile.value = true;
};

const closeSidebar = () => {
  isMobile.value = false;
};

// Открытие/закрытие dropdown
function toggleDropdown() {
  isOpened.value = !isOpened.value;
}

// Очистка input
function clearInput() {
  query.value = "";
}

// Пример функции поиска
function search() {
  if (query.value.trim()) {
    console.log("Ищем:", query.value);
    // Здесь можно редиректить или делать API запрос
  }
}
</script>

<style scoped>
.cart-popup {
  position: absolute;
  top: 100%;
  right: 0;
  width: 430px;
  background: #fff;
  border: 1px solid #ddd;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12);
  z-index: 50;
  border-radius: 8px;
  overflow: hidden;
}
.cart-popup-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-bottom: 1px solid #f0f0f0;
}
.cart-popup-item img {
  width: 48px;
  height: 48px;
  object-fit: cover;
  border-radius: 6px;
  flex-shrink: 0;
}
.cart-item-title {
  flex: 1;
  font-size: 13px;
  color: #333;
}
.cart-item-price {
  font-size: 13px;
  font-weight: 700;
  color: #333;
  white-space: nowrap;
}

/* ✅ Счётчик +/− */
.cart-item-counter {
  display: flex;
  align-items: center;
  gap: 6px;
  background: #f4f4f4;
  border-radius: 10px;
  padding: 3px 8px;
  flex-shrink: 0;
}
.counter-btn {
  border: none;
  background: transparent;
  font-size: 18px;
  color: #29a9e1;
  cursor: pointer;
  line-height: 1;
  padding: 0 2px;
  font-weight: 700;
}
.counter-btn:hover {
  color: #1a8fc4;
}
.counter-val {
  font-size: 14px;
  font-weight: 600;
  min-width: 16px;
  text-align: center;
}
.cart-popup-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 12px;
}
</style>
