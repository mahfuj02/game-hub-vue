<template>
  <header class="top-nav">
    <RouterLink class="brand" to="/">Game Hub</RouterLink>
    <SearchInput />
  </header>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router';
import SearchInput from './SearchInput.vue';
</script>
