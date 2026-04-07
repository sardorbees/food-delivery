<template>
  <main>
    <section class="hero-section container">
      <Swiper
        :modules="[Navigation, Pagination, Autoplay]"
        :navigation="true"
        :loop="true"
        :pagination="{ clickable: true }"
        :autoplay="{ delay: 2000 }"
        class="hero-banner"
      >
        <!-- Slide 1 -->
        <SwiperSlide>
          <div class="slide">
            <img
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1200&h=400&auto=format&fit=crop"
              alt="Пицца"
            />
            <div class="hero-content">
              <h2>ПИЦЦА В ПОДАРОК —</h2>
              <div class="promo-code">ПО ПРОМОКОДУ LETO23</div>
            </div>
          </div>
        </SwiperSlide>

        <!-- Slide 2 -->
        <SwiperSlide>
          <div class="slide">
            <img
              src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
              alt="Food"
            />
            <div class="hero-content">
              <h2>СКИДКИ ДО 50%</h2>
            </div>
          </div>
        </SwiperSlide>

        <!-- Slide 3 -->
        <SwiperSlide>
          <div class="slide">
            <img
              src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe"
              alt="Food"
            />
            <div class="hero-content">
              <h2>БЫСТРАЯ ДОСТАВКА</h2>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </section>

    <section class="special-offers container">
      <div class="offers-list">
        <div class="offer-card combo">
          <img
            src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=300&h=300&fit=crop"
            alt="Комбо"
          />
          <h3>КОМБО НАБОР МЕСЯЦА «ИТЛЕ»</h3>
          <div class="price-badge">1 290 ₽</div>
        </div>
        <div class="offer-card rolls">
          <img
            src="https://images.unsplash.com/photo-1553621042-f6e147245754?w=300&h=300&fit=crop"
            alt="Роллы"
          />
          <h3>РОЛЛЫ МЕСЯЦА «С УГРЁМ»</h3>
          <div class="price-badge">389 ₽</div>
        </div>
        <div class="offer-card combo">
          <img
            src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=300&h=300&fit=crop"
            alt="Комбо"
          />
          <h3>КОМБО НАБОР МЕСЯЦА «ИТЛЕ»</h3>
          <div class="price-badge">1 290 ₽</div>
        </div>
        <div class="offer-card rolls">
          <img
            src="https://images.unsplash.com/photo-1553621042-f6e147245754?w=300&h=300&fit=crop"
            alt="Роллы"
          />
          <h3>РОЛЛЫ МЕСЯЦА «С УГРЁМ»</h3>
          <div class="price-badge">389 ₽</div>
        </div>
        <div class="offer-card combo">
          <img
            src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=300&h=300&fit=crop"
            alt="Комбо"
          />
          <h3>КОМБО НАБОР МЕСЯЦА «ИТЛЕ»</h3>
          <div class="price-badge">1 290 ₽</div>
        </div>
        <div class="offer-card rolls">
          <img
            src="https://images.unsplash.com/photo-1553621042-f6e147245754?w=300&h=300&fit=crop"
            alt="Роллы"
          />
          <h3>РОЛЛЫ МЕСЯЦА «С УГРЁМ»</h3>
          <div class="price-badge">389 ₽</div>
        </div>
      </div>
    </section>

    <section class="menu-section container">
      <div class="section-header">
        <h2>Роллы</h2>
        <SearchBar class="filtaa" />
        <br />
        <SwiperOne class="filtaa" />
        <div class="filters mob ile-scroll-filters filtes">
          <button class="filter-btn active">Роллы</button>
          <button class="filter-btn">Пицца</button>
          <button class="filter-btn">Комбо наборы</button>
          <button class="filter-btn">Сеты</button>
          <button class="filter-btn">Вок и закуски</button>
          <button class="filter-btn">Салаты</button>
          <button class="filter-btn">Десерты</button>
          <button class="filter-btn">Напитки</button>
        </div>
      </div>
      <div class="product-grid">
        <div v-for="product in products" :key="product.id" class="product-card">
          <div class="product-img-wrapper">
            <img
              :src="product.img"
              :alt="product.title"
              style="object-fit: cover; width: 100%; height: 100%"
            />
          </div>
          <div class="product-info">
            <h4>{{ product.title }}</h4>
            <p>{{ product.desc }}</p>
            <p v-if="showDescription">{{ product.description }}</p>

            <!-- Кнопка "Выбрать" -->
            <div v-if="!product.isSelected" class="product-action add-action">
              <div class="price">
                {{ product.price }} ₽ <span>/ {{ product.weight }}</span>
              </div>
              <button class="btn" @click="selectProduct(product)">
                Добавить
              </button>
              <div v-if="count === 0">
                <button class="btn-add" @click="addToCart">+</button>
              </div>
            </div>

            <!-- Счётчик количества -->
            <div v-else class="product-action counter-action">
              <div
                class="quantity-counter"
                style="
                  display: flex;
                  justify-content: space-between;
                  align-items: center;
                  background: #f4f4f4;
                  border-radius: 12px;
                  padding: 5px 15px;
                  width: 100%;
                  margin-top: 10px;
                "
              >
                <button
                  class="minus"
                  @click="decrease(product)"
                  style="
                    border: none;
                    background: transparent;
                    font-size: 20px;
                    color: #29a9e1;
                    cursor: pointer;
                  "
                >
                  -
                </button>
                <span class="count" style="font-weight: 600">{{
                  product.count
                }}</span>
                <button
                  class="plus"
                  @click="increase(product)"
                  style="
                    border: none;
                    background: transparent;
                    font-size: 20px;
                    color: #29a9e1;
                    cursor: pointer;
                  "
                >
                  +
                </button>
              </div>
            </div>
          </div>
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

    <section class="menu-section container">
      <div class="section-header">
        <h2>Пицца</h2>
      </div>
      <div class="product-grid">
        <!-- Pizzas -->
        <div class="product-card">
          <div class="product-img-wrapper">
            <img
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=400&fit=crop"
              alt="Пицца"
              style="object-fit: cover; width: 100%; height: 100%"
            />
          </div>
          <div class="product-info">
            <h4>Пепперони Фреш</h4>
            <p style="display: none">Томатный соус...</p>
            <div
              class="product-action add-action"
              style="
                display: flex;
                justify-content: space-between;
                align-items: flex-end;
                margin-top: auto;
              "
            >
              <div class="price-container">
                <div class="price" style="font-weight: 700">от 500 ₽</div>
                <div class="weight" style="font-size: 11px; color: #999">
                  280 г
                </div>
              </div>
              <button
                class="btn btn-add"
                style="
                  background: #29a9e1;
                  color: white;
                  width: 36px;
                  height: 36px;
                  border-radius: 12px;
                  border: none;
                  display: flex;
                  justify-content: center;
                  align-items: center;
                  font-size: 20px;
                  cursor: pointer;
                "
              >
                +
              </button>
            </div>
          </div>
        </div>
        <div class="product-card">
          <div class="product-img-wrapper">
            <img
              src="https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=400&h=400&fit=crop"
              alt="Пицца"
              style="object-fit: cover; width: 100%; height: 100%"
            />
          </div>
          <div class="product-info">
            <h4>Пепперони Фреш</h4>
            <p style="display: none">Томатный соус...</p>
            <div
              class="product-action add-action"
              style="
                display: flex;
                justify-content: space-between;
                align-items: flex-end;
                margin-top: auto;
              "
            >
              <div class="price-container">
                <div class="price" style="font-weight: 700">
                  500 ₽
                  <span
                    class="old-price"
                    style="
                      font-size: 12px;
                      color: #999;
                      text-decoration: line-through;
                      font-weight: normal;
                    "
                    >870 ₽</span
                  >
                </div>
                <div class="weight" style="font-size: 11px; color: #999">
                  280 г
                </div>
              </div>
              <button
                class="btn btn-add"
                style="
                  background: #29a9e1;
                  color: white;
                  width: 36px;
                  height: 36px;
                  border-radius: 12px;
                  border: none;
                  display: flex;
                  justify-content: center;
                  align-items: center;
                  font-size: 20px;
                  cursor: pointer;
                "
              >
                +
              </button>
            </div>
          </div>
        </div>
        <div class="product-card">
          <div class="product-img-wrapper">
            <img
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=400&fit=crop"
              alt="Пицца"
            />
          </div>
          <div class="product-info">
            <h4>Пепперони Фреш</h4>
            <p>Томатный соус, моцарелла, копченая колбаска, томаты, пере...</p>
            <div class="product-action">
              <div class="price">от 379 ₽</div>
              <button class="btn">Выбрать</button>
            </div>
          </div>
        </div>
        <div class="product-card">
          <div class="product-img-wrapper">
            <img
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=400&fit=crop"
              alt="Пицца"
            />
          </div>
          <div class="product-info">
            <h4>Пепперони Фреш</h4>
            <p>Томатный соус, моцарелла, копченая колбаска, томаты, пере...</p>
            <div class="product-action">
              <div class="price">от 379 ₽</div>
              <button class="btn">Выбрать</button>
            </div>
          </div>
        </div>
        <div class="product-card">
          <div class="product-img-wrapper">
            <img
              src="https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=400&h=400&fit=crop"
              alt="Пицца"
            />
          </div>
          <div class="product-info">
            <h4>Пепперони Фреш</h4>
            <p>Томатный соус, моцарелла, копченая колбаска, томаты, пере...</p>
            <div class="product-action">
              <div class="price">от 379 ₽</div>
              <button class="btn">Выбрать</button>
            </div>
          </div>
        </div>
        <div class="product-card">
          <div class="product-img-wrapper">
            <img
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=400&fit=crop"
              alt="Пицца"
            />
          </div>
          <div class="product-info">
            <h4>Пепперони Фреш</h4>
            <p>Томатный соус, моцарелла, копченая колбаска, томаты, пере...</p>
            <div class="product-action">
              <div class="price">от 379 ₽</div>
              <button class="btn">Выбрать</button>
            </div>
          </div>
        </div>
        <div class="product-card">
          <div class="product-img-wrapper">
            <img
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=400&fit=crop"
              alt="Пицца"
            />
          </div>
          <div class="product-info">
            <h4>Пепперони Фреш</h4>
            <p>Томатный соус, моцарелла, копченая колбаска, томаты, пере...</p>
            <div class="product-action">
              <div class="price">от 379 ₽</div>
              <button class="btn">Выбрать</button>
            </div>
          </div>
        </div>
        <div class="product-card">
          <div class="product-img-wrapper">
            <img
              src="https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=400&h=400&fit=crop"
              alt="Пицца"
            />
          </div>
          <div class="product-info">
            <h4>Пепперони Фреш</h4>
            <p>Томатный соус, моцарелла, копченая колбаска, томаты, пере...</p>
            <div class="product-action">
              <div class="price">от 379 ₽</div>
              <button class="btn">Выбрать</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <a class="floating-mobile-cart" id="floatingCart" @click.prevent="openCart">
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        stroke-width="2"
      >
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <path d="M16 10a4 4 0 0 1-8 0"></path>
      </svg>
      <div class="badge" v-if="cartCount !== null">
        {{ cartCount || 0 }}
      </div>
    </a>

    <!-- Overlay -->
    <div v-if="isOpen" class="cart-overlay" @click="closeCart">
      <div class="cart-drawer" @click.stop>
        <!-- Header -->
        <div class="cart-header">
          <span>🛒 Корзина</span>
          <button @click="closeCart" class="cart-popup-item-remove-btn">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#999"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <!-- Body -->
        <div class="cart-body">
          <div v-for="item in cartItems" :key="item.id" class="cart-item">
            <img :src="item.img" />
            <div class="info">
              <span class="ttt">{{ item.title }}</span>
              <span class="ttt">{{ item.price * item.count }} UZS</span>
              <span class="ttt">{{ item.count }} шт</span>
            </div>
            <!-- ✅ При удалении из корзины — сбрасываем состояние продукта -->
            <button
              @click="removeFromCart(item.id)"
              class="cart-popup-item-remove-btn"
            >
              ✕
            </button>
          </div>
        </div>

        <!-- Footer -->
        <div class="cart-popup-footer" v-if="cartItems.length > 0">
          <span>Итого: {{ totalPrice }} UZS</span>
          <button class="btn-to-cart">Перейти к оформлению</button>
        </div>

        <div v-else style="padding: 20px">Корзина пуста</div>
      </div>
    </div>

    <a href="#" class="scroll-to-top" id="top">
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        stroke-width="2"
      >
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </a>
  </main>
</template>

<script setup>
import SwiperOne from "../../pro/pro.vue";
import SearchBar from "./search/SearchBar.vue";
import { Swiper, SwiperSlide } from "swiper/vue";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { useCart } from "../stores/cart";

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

// Список товаров (роллы)
const products = reactive([
  {
    id: 1,
    title: "Банзай one",
    desc: "Нори, японский рис, творожный сыр Cremette, креветки темпура",
    price: 379,
    weight: "240 г",
    img: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&h=300&fit=crop",
    count: 1,
    isSelected: false,
  },
  {
    id: 2,
    title: "Бонито с лососем",
    desc: "Нори, японский рис, творожный сыр Cremette, креветки темпура",
    price: 379,
    weight: "240 г",
    img: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&h=300&fit=crop",
    count: 1,
    isSelected: false,
  },
  {
    id: 3,
    title: "Сет",
    desc: "Нори, японский рис, творожный сыр Cremette, креветки темпура",
    price: 379,
    weight: "240 г",
    img: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&h=300&fit=crop",
    count: 1,
    isSelected: false,
  },
  {
    id: 4,
    title: "Сет",
    desc: "Нори, японский рис, творожный сыр Cremette, креветки темпура",
    price: 379,
    weight: "240 г",
    img: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&h=300&fit=crop",
    count: 1,
    isSelected: false,
  },
]);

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
@media only screen and (min-width: 1440px) and (max-width: 2000px) {
  .filtaa {
    display: none;
  }
}
@media only screen and (min-width: 1200px) and (max-width: 1440px) {
  .filtaa {
    display: none;
  }
  .container {
    width: 1200px;
  }
}
@media only screen and (min-width: 1000px) and (max-width: 1200px) {
  .filtaa {
    display: none;
  }
  .container {
    width: 1000px;
  }
}
@media only screen and (min-width: 993px) and (max-width: 1000px) {
  .filtaa {
    display: none;
  }
  .container {
    width: 950px;
  }
  .main-nav {
    display: flex;
    gap: 15px;
    font-weight: 600;
    font-size: 15px;
  }
}
@media only screen and (min-width: 700px) and (max-width: 993px) {
  .filtaa {
    display: none;
  }
  .product-grid {
    grid-template-columns: repeat(3, 1fr) !important;
  }
  .main-nav {
    display: flex;
    gap: 15px;
    font-weight: 600;
    font-size: 15px;
  }
}
@media only screen and (min-width: 480px) and (max-width: 700px) {
  .filtaa {
    display: block;
  }
  .filtes {
    display: none !important;
  }
}
@media only screen and (min-width: 430px) and (max-width: 480px) {
  .filtaa {
    display: block;
  }
  .filtes {
    display: none !important;
  }
  .product-grid {
    grid-template-columns: repeat(2, 1fr) !important;
  }
  .price {
    font-size: 13px !important;
  }
  .product-info h4 {
    font-size: 16px !important;
    font-weight: 700;
    margin-bottom: 8px;
  }
  .btn {
    background: var(--primary-color);
    color: white;
    border: none;
    padding: 10px 10px;
    border-radius: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.3s;
  }
  .product-info p {
    font-size: 14px !important;
    color: var(--text-light);
    margin-bottom: 35px;
    height: 82px !important;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
  .btn {
    background: var(--primary-color);
    color: white;
    border: none;
    padding: 10px 10px !important;
    border-radius: 24px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.3s;
  }
}
@media only screen and (min-width: 400px) and (max-width: 430px) {
  .filtaa {
    display: block;
  }
  .filtes {
    display: none !important;
  }
  .product-grid {
    grid-template-columns: repeat(2, 1fr) !important;
  }
  .price {
    font-size: 12px !important;
    margin-top: 5px;
  }
  .product-info h4 {
    font-size: 16px !important;
    font-weight: 700;
    margin-bottom: 8px;
  }
  .btn {
    background: var(--primary-color);
    color: white;
    border: none;
    padding: 10px 10px;
    border-radius: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.3s;
    position: relative;
    left: 7px !important;
  }
  .product-info p {
    font-size: 14px !important;
    color: var(--text-light);
    margin-bottom: 35px;
    height: 82px !important;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
  .btn {
    margin-top: 5px;
    margin-left: -5px;
    background: var(--primary-color);
    color: white;
    border: none;
    padding: 10px 10px !important;
    border-radius: 24px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.3s;
  }
}
@media only screen and (min-width: 342px) and (max-width: 400px) {
  .filtaa {
    display: block;
  }
  .product-info p {
    font-size: 14px;
    color: var(--text-light);
    margin-bottom: 35px;
    height: 82px;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
  .filtes {
    display: none !important;
  }
  .product-grid {
    grid-template-columns: repeat(1, 1fr) !important;
  }
  .price {
    font-size: 20px !important;
  }
  .product-info h4 {
    font-size: 16px !important;
    font-weight: 700;
    margin-bottom: 8px;
  }
  .btn {
    background: var(--primary-color);
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.3s;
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

.cart-drawer {
  position: absolute;
  bottom: 0;
  width: 100%;
  max-height: 100%;
  background: #e2e8f0;
  border-radius: 20px 20px 0 0;
  display: flex;
  flex-direction: column;
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}

.cart-header {
  display: flex;
  justify-content: space-between;
  padding: 20px;
  font-weight: bold;
  border-bottom: 1px solid #eee;
}

.cart-body {
  overflow-y: auto;
  padding: 10px;
}

.cart-item {
  display: flex;
  gap: 10px;
  align-items: center;
  margin-bottom: 10px;
  justify-content: space-around;
  background-color: #ffffff;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  overflow: hidden;
  --card-radius: 0.375rem;
  --card-padding: 1.25rem;
  --card-shadow:
    0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  height: 9vh;
  width: 100%;
  border-radius: 1rem;
}
.ttt {
  font-weight: 500;
  line-height: 1.2;
  font-size: 14px;
}

.cart-item img {
  width: 70px;
  height: 60px;
  -o-object-fit: cover;
  object-fit: cover;
  border-radius: 10%;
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
