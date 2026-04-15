<template>
  <section>
    <p v-if="error">{{ error.message }}</p>
    <div class="game-grid">
      <GameCard v-for="game in games" :key="game.id" :game="game" />
    </div>

    <div ref="sentinelRef" class="scroll-sentinel" aria-hidden="true"></div>
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useGames } from '../composables/useGames';
import GameCard from './GameCard.vue';

const { data, error, fetchNextPage, hasNextPage, isFetchingNextPage } = useGames();
const sentinelRef = ref<HTMLElement | null>(null);
let observer: IntersectionObserver | null = null;

const games = computed(() =>
  data.value?.pages.flatMap((page) => page.results) || []
);

function tryFetchNext() {
  if (!hasNextPage.value || isFetchingNextPage.value) return;
  fetchNextPage();
}

function onWindowScroll() {
  const fromBottom = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
  if (fromBottom < 700) {
    tryFetchNext();
  }
}

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      const [entry] = entries;
      if (!entry.isIntersecting) return;
      tryFetchNext();
    },
    {
      root: null,
      rootMargin: '700px 0px',
      threshold: 0,
    }
  );

  if (sentinelRef.value) {
    observer.observe(sentinelRef.value);
  }

  window.addEventListener('scroll', onWindowScroll, { passive: true });
});

onBeforeUnmount(() => {
  observer?.disconnect();
  window.removeEventListener('scroll', onWindowScroll);
});
</script>
