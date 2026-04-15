<template>
  <div class="attributes-grid">
    <section>
      <h3>Platform</h3>
      <p v-for="entry in game.parent_platforms" :key="entry.platform.id">{{ entry.platform.name }}</p>
    </section>

    <section>
      <h3>Metascore</h3>
      <CriticScore :score="game.metacritic" />
    </section>

    <section>
      <h3>Genres</h3>
      <p v-for="genre in game.genres" :key="genre.id">{{ genre.name }}</p>
    </section>

    <section>
      <h3>Publishers</h3>
      <p v-for="publisher in game.publishers" :key="publisher.id">{{ publisher.name }}</p>
    </section>
  </div>
</template>

<script setup lang="ts">
import type { Game } from '../types/entities';
import CriticScore from './CriticScore.vue';

defineProps<{ game: Game }>();
</script>
