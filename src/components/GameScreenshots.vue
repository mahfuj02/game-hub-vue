<template>
  <div class="screenshot-grid">
    <img
      v-for="shot in data?.results || []"
      :key="shot.id"
      :src="shot.image"
      alt="Game screenshot"
      class="screenshot"
    />
  </div>
</template>

<script setup lang="ts">
import { useScreenshots } from '../composables/useScreenshots';

const props = defineProps<{ gameId: number }>();
const { data } = useScreenshots(props.gameId);
</script>
