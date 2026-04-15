<template>
  <span v-if="emoji" class="emoji-badge">{{ emoji }}</span>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{ ratingTop: number }>();

const emoji = computed(() => {
  if (props.ratingTop >= 5) return '🎯';
  if (props.ratingTop >= 4) return '👍';
  if (props.ratingTop >= 3) return '🙂';
  return '';
});
</script>
