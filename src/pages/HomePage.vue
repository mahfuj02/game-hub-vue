<template>
  <div class="home-layout">
    <GenreList class="desktop-only" />

    <section>
      <GameHeading />
      <div class="toolbar">
        <PlatformSelector />
        <SortSelector />
      </div>
      <GameGrid />
    </section>
  </div>
</template>

<script setup lang="ts">
import GameGrid from '../components/GameGrid.vue';
import GameHeading from '../components/GameHeading.vue';
import GenreList from '../components/GenreList.vue';
import PlatformSelector from '../components/PlatformSelector.vue';
import SortSelector from '../components/SortSelector.vue';
</script>
