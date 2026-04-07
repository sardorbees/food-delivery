<script setup>
useHead({
  title: "Пицца-и-роллы в Ташкенте",
  meta: [{ name: "description", content: "My amazing site." }],
});
import Header from './components/Header.vue';
import Main from './components/Main.vue';
import Footer from './components/Footer.vue';
import '../app/assets/css/media.css'
import '../app/assets/css/style.css'
</script>

<template>
  <div>
    <Header/>
    <Main/>
    <Footer/>
  </div>
</template>
