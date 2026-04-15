<template>
  <div v-if="isPending">Loading game details...</div>
  <div v-else-if="error">{{ error.message }}</div>
  <div v-else-if="game" class="detail-layout">
    <section>
      <h1 class="page-title">{{ game.name }}</h1>
      <ExpandableText :text="game.description_raw" />
      <GameAttributes :game="game" />
    </section>

    <section>
      <GameTrailer :game-id="game.id" />
      <GameScreenshots :game-id="game.id" />
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useGame } from '../composables/useGame';
import ExpandableText from '../components/ExpandableText.vue';
import GameAttributes from '../components/GameAttributes.vue';
import GameScreenshots from '../components/GameScreenshots.vue';
import GameTrailer from '../components/GameTrailer.vue';

const route = useRoute();
const slug = computed(() => String(route.params.slug || ''));
const { data: game, error, isPending } = useGame(slug);
</script>
