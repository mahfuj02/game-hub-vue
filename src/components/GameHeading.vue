<template>
  <h1 class="page-title">{{ heading }}</h1>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useGenres } from '../composables/useGenres';
import { usePlatforms } from '../composables/usePlatforms';
import { useGameQueryStore } from '../stores/gameQuery';

const store = useGameQueryStore();
const { data: genreData } = useGenres();
const { data: platformData } = usePlatforms();

const heading = computed(() => {
  const genre = genreData.value?.results.find((g) => g.id === store.gameQuery.genreId);
  const platform = platformData.value?.results.find((p) => p.id === store.gameQuery.platformId);

  return `${platform?.name || ''} ${genre?.name || ''} Games`.trim() || 'Games';
});
</script>
