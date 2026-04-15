<template>
  <span class="critic-score" :class="scoreClass">{{ score }}</span>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{ score: number }>();

const scoreClass = computed(() => {
  if (props.score > 75) return 'high';
  if (props.score > 60) return 'mid';
  return 'low';
});
</script>
