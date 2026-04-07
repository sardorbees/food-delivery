<template>
  <main>
    <section class="menu-sectiona container">
      <div class="section-header">
        <div class="filters mobile-scroll-filters">
          <swiper
            :modules="modules"
            :slides-per-view="'auto'"
            :space-between="25"
            :free-mode="true"
            class="filters-swiper"
          >
            <swiper-slide
              v-for="(item, index) in categories"
              :key="index"
              class="filter-slide"
            >
              <button
                class="filter-btn"
                :class="{ active: activeFilter === item }"
                @click="setFilter(item, index)"
              >
                {{ item }}
              </button>
            </swiper-slide>
          </swiper>
        </div>
      </div>
    </section>

    <div class="search-dropdown" v-show="isOpenaa">
      <div class="container search-dropdown-inner">
        <div class="search-input-wrapper">
          <input
            type="text"
            placeholder="Поиск..."
            class="search-input"
            v-model="query"
            @focus="isOpenaa = true"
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
  </main>
</template>

<script setup>
import { Swiper, SwiperSlide } from "swiper/vue";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { FreeMode } from "swiper/modules";

import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css/free-mode";
import { ref, nextTick } from "vue";

const activeFilter = ref("Все"); // по умолчанию первая кнопка активна

const categories = ["Все", "Рамадан BOX", "Комбо", "30X", "BARAKALI Maxi BOX", "BARAKALI Maxi BOX", "BARAKALI Maxi BOX", "BARAKALI Maxi BOX", "BARAKALI Maxi BOX", "BARAKALI Maxi BOX", "BARAKALI Maxi BOX"];

const modules = [FreeMode];

const setFilter = async (category, index) => {
  activeFilter.value = category;

  // Плавно центрируем выбранную кнопку
  await nextTick();
  const swiperInstance = swiperRef.value?.swiper;
  if (swiperInstance) {
    swiperInstance.slideTo(index, 250);
  }
};

const swiperRef = ref(null);

// ✅ Получаем cartItems из store
const { cartItems, addItem, updateItem, removeItemById, totalPrice } =
  useCart();

const isOpen = ref(false);
const isOpenaa = ref(false);

const query = ref("");

function toggleDropdown() {
  isOpenaa.value = !isOpenaa.value;
}

function clearInput() {
  query.value = "";
}

function search() {
  if (query.value.trim()) {
    console.log("Ищем:", query.value);
    // Здесь можно сделать API-запрос или редирект
  }
}

function openCart() {
  isOpen.value = true;
}

function closeCart() {
  isOpen.value = false;
}

// ✅ Количество уникальных товаров в корзине
const cartCount = computed(() => cartItems.value.length);

// ✅ Выбрать товар — добавить в корзину
function selectProduct(product) {
  product.isSelected = true;
  product.count = 1;
  addItem({
    id: product.id,
    title: product.title,
    price: product.price,
    count: product.count,
    img: product.img,
  });
}

// ✅ Увеличить количество
function increase(product) {
  product.count++;
  updateItem({ id: product.id, count: product.count });
}

// ✅ Уменьшить количество или удалить из корзины
function decrease(product) {
  if (product.count > 1) {
    product.count--;
    updateItem({ id: product.id, count: product.count });
  } else {
    // Количество = 0 → полностью удаляем, показываем кнопку "Выбрать"
    resetProduct(product);
    removeItemById(product.id);
  }
}

// ✅ Удалить из корзины (кнопка ✕ в drawer)
// Находим соответствующий product и сбрасываем его состояние
function removeFromCart(itemId) {
  const product = products.find((p) => p.id === itemId);
  if (product) {
    resetProduct(product);
  }
  removeItemById(itemId);
}

// ✅ Сброс состояния продукта → кнопка "Выбрать" снова появится
function resetProduct(product) {
  product.isSelected = false;
  product.count = 1;
}

function decreaseProduct() {
  quantity.value--;
  if (quantity.value <= 0) {
    added.value = false;
    quantity.value = 1;
    showDescription.value = false;
  }
}

function addProduct() {
  added.value = true;
  showDescription.value = true;
}

const added = ref(false);
const quantity = ref(1);
const showDescription = ref(false);
</script>

<style>
.filters-wrapper {
  padding: 12px 0;
  background: #fff;
  overflow: hidden;
}

.filters-swiper {
  padding: 0 4px; /* небольшой отступ от краёв экрана */
}

/* Каждая кнопка как на скриншоте */
.filter-slide {
  width: auto !important;
}

.filter-btn {
  white-space: nowrap;
  padding: 9px 18px;
  background: none;
  border: none;
  border-radius: 30px;
  font-size: 15px;
  font-weight: 500;
  color: #333;
  transition: all 0.25s ease;
}

.filter-btn.active {
  background: #000;
  color: #fff;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.15);
}

/* Мобильная оптимизация */
@media (max-width: 768px) {
  .filter-btn {
    padding: 8px 16px;
    font-size: 14.5px;
  }

  .filters-wrapper {
    padding: 10px 0;
  }
}
.info {
  display: flex;
  column-gap: 15px;
}
.hero-banner {
  width: 100%;
  height: 400px;
  border-radius: 12px;
  overflow: hidden;
}

.slide {
  position: relative;
  width: 100%;
  height: 100%;
}

.slide img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.8;
}

.hero-content {
  position: absolute;
  top: 30%;
  left: 40px;
  color: white;
}

.promo-code {
  background: #ff6600;
  padding: 10px 15px;
  border-radius: 6px;
}

.cart-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.4);
  z-index: 999;
}

@keyframes slideUp {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}

.cart-body {
  overflow-y: auto;
  padding: 10px;
}


@media only screen and (min-width: 700px) and (max-width: 992px) {
  .search-dropdown {
    position: fixed !important;
    top: 6% !important;
  }
}
@media only screen and (min-width: 600px) and (max-width: 700px) {
  .search-dropdown {
    position: fixed !important;
    top: 7% !important;
  }
}
@media only screen and (min-width: 500px) and (max-width: 600px) {
  .search-dropdown {
    position: fixed !important;
    top: 7% !important;
  }
}
@media only screen and (min-width: 400px) and (max-width: 500px) {
  .search-dropdown {
    position: fixed !important;
    top: 7% !important;
  }
}
@media only screen and (min-width: 342px) and (max-width: 400px) {
  .search-dropdown {
    position: fixed !important;
    top: 7% !important;
  }
}
</style>
