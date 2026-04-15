<template>
  <form class="search-form" @submit.prevent="submitSearch">
    <input
      v-model="searchText"
      class="search-input"
      type="search"
      placeholder="Search games..."
      aria-label="Search games"
    />
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useGameQueryStore } from '../stores/gameQuery';

const router = useRouter();
const store = useGameQueryStore();
const searchText = ref(store.gameQuery.searchText || '');

function submitSearch() {
  store.setSearchText(searchText.value.trim());
  router.push('/');
}
</script>
