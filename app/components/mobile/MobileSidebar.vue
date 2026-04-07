<template>
  <div>
    <!-- Overlay -->
    <div v-if="isOpen" class="overlay" @click="close"></div>

    <!-- Offcanvas -->
    <div :class="['offcanvas', { open: isOpen }]">
      <div :class="mobile - sidebar">
        <div class="sidebar-header">
          <div class="logo">Пицца-и-роллы</div>
          <button class="close-sidebar" @click="close">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div class="sidebar-location">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#29a9e1"
            stroke-width="2"
          >
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
          <div class="loc-text">
            <strong>Краснодар</strong><br />
            <span>Изменить</span>
          </div>
        </div>
        <div class="sidebar-nav">
          <a href="#">Войти (Профиль)</a>
          <a href="#">Акции</a>
          <a href="#">О нас</a>
          <a href="#">Доставка</a>
          <a href="#">Контакты</a>
        </div>
        <div class="sidebar-footer">
          <div class="sidebar-phone">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#29a9e1"
              stroke-width="2"
            >
              <path
                d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
              ></path>
            </svg>
            <div class="phone-text">
              <strong>+7 (999) 999 99 99</strong><br />
              <span>Прием заказов с 9:00 до 23:00</span>
            </div>
          </div>
          <div class="sidebar-apps">
            <a href="#"
              ><img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Google_Play_Store_badge_EN.svg/2560px-Google_Play_Store_badge_EN.svg.png"
                alt="Google Play"
                height="30"
            /></a>
            <a href="#"
              ><img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Download_on_the_App_Store_Badge.svg/2560px-Download_on_the_App_Store_Badge.svg.png"
                alt="App Store"
                height="30"
            /></a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  isOpen: Boolean,
});

const emit = defineEmits(["close"]);

const close = () => {
  emit("close");
};
</script>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 998;
}

.offcanvas {
  position: fixed;
  top: 0;
  left: -1800px;
  width: 100%;
  max-width: 100%;
  height: 100%;
  background: white;
  color: white;
  padding: 20px;
  transition: 0.3s;
  z-index: 999;
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
}

.offcanvas.open {
  left: 0;
}

.close-btn {
  background: red;
  border: none;
  color: white;
  padding: 5px 10px;
  cursor: pointer;
}
</style>
