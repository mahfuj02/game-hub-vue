<template>
  <article class="game-card">
    <img :src="getCroppedImageUrl(game.background_image)" :alt="game.name" class="game-image" />
    <div class="game-body">
      <div class="game-meta-row">
        <PlatformIconList :platforms="game.parent_platforms.map((p) => p.platform)" />
        <CriticScore :score="game.metacritic" />
      </div>
      <RouterLink class="game-title" :to="`/games/${game.slug}`">
        {{ game.name }}
        <EmojiBadge :rating-top="game.rating_top" />
      </RouterLink>
    </div>
  </article>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router';
import { getCroppedImageUrl } from '../lib/imageUrl';
import type { Game } from '../types/entities';
import CriticScore from './CriticScore.vue';
import EmojiBadge from './EmojiBadge.vue';
import PlatformIconList from './PlatformIconList.vue';

defineProps<{ game: Game }>();
</script>
