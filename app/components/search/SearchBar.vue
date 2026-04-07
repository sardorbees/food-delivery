<script setup>
import { ref } from "vue";

const searchQuery = ref("");
const isFocused = ref(false);

const handleSearch = (e) => {
  e.preventDefault();
  if (searchQuery.value.trim()) {
    console.log("Поиск:", searchQuery.value);
    // navigateTo(`/search?q=${searchQuery.value}`)
  }
};

const clearSearch = () => {
  searchQuery.value = "";
};
</script>

<template>
  <form @submit="handleSearch" class="search-form">
    <div class="search-container" :class="{ focused: isFocused }">
      <!-- Иконка поиска -->
      <div class="search-icon">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2.5"
            d="M21 21l-6-6m2-5a7 7 0 01-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>

      <!-- Поле ввода -->
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Поиск"
        class="search-input"
        @focus="isFocused = true"
        @blur="isFocused = false"
      />

      <!-- Кнопка очистки -->
      <button
        v-if="searchQuery"
        type="button"
        class="clear-btn"
        @click="clearSearch"
      >
        ✕
      </button>
    </div>
  </form>
</template>

<style scoped>
.search-form {
  width: 100%;
  max-width: 640px;
  margin: 0 auto;
  padding: 0 16px;
}

.search-container {
  position: relative;
  display: flex;
  align-items: center;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 9999px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  transition: all 0.2s ease;
  overflow: hidden;
}

.search-container.focused {
  border-color: #29a9e1;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
}

.search-icon {
  padding-left: 20px;
  color: #9ca3af;
  display: flex;
  align-items: center;
}

.search-input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  padding: 14px 12px;
  font-size: 16px;
  color: #374151;
}

.search-input::placeholder {
  color: #9ca3af;
}

.clear-btn {
  background: none;
  border: none;
  color: #9ca3af;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  padding: 0 8px;
  transition: color 0.2s;
}

.clear-btn:hover {
  color: #6b7280;
}

.filter-btn {
  border: 1px solid black;
  color: #9ca3af;
  padding: 0 20px 0 14px;
  cursor: pointer;
  align-items: center;
  transition: color 0.2s;
  height: 45px;
  width: 50px;
  margin-top: 5px;
  margin-bottom: 5px;
  position: relative;
  left: -15px;
  top: 15px;
}

.filter-btn:hover {
  color: #6b7280;
}

/* Адаптивность */
@media (max-width: 640px) {
  .search-form {
    padding: 0 12px;
  }

  .search-input {
    padding: 13px 10px;
    font-size: 15px;
  }
}
</style>
