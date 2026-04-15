<template>
  <section>
    <p v-if="error">{{ error.message }}</p>
    <div class="game-grid">
      <GameCard v-for="game in games" :key="game.id" :game="game" />
    </div>

    <div class="load-more-wrap">
      <button
        v-if="hasNextPage"
        class="secondary-btn"
        :disabled="isFetchingNextPage"
        @click="fetchNextPage()"
      >
        {{ isFetchingNextPage ? 'Loading...' : 'Load more' }}
      </button>
      <p v-else-if="!isPending">No more games.</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useGames } from '../composables/useGames';
import GameCard from './GameCard.vue';

const { data, error, fetchNextPage, hasNextPage, isFetchingNextPage, isPending } = useGames();

const games = computed(() =>
  data.value?.pages.flatMap((page) => page.results) || []
);
</script>
