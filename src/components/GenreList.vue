<template>
  <aside class="genre-list">
    <h2>Genres</h2>
    <p v-if="isPending">Loading genres...</p>
    <p v-if="error">Failed to load genres.</p>

    <ul v-if="data?.results">
      <li v-for="genre in data.results" :key="genre.id">
        <button
          class="genre-button"
          :class="{ selected: genre.id === selectedGenreId }"
          @click="store.setGenreId(genre.id)"
        >
          {{ genre.name }}
        </button>
      </li>
    </ul>
  </aside>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useGenres } from '../composables/useGenres';
import { useGameQueryStore } from '../stores/gameQuery';

const store = useGameQueryStore();
const selectedGenreId = computed(() => store.gameQuery.genreId);
const { data, error, isPending } = useGenres();
</script>
