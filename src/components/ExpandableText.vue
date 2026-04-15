<template>
  <p class="expandable-text">
    {{ summary }}
    <button
      v-if="needsToggle"
      class="link-btn"
      type="button"
      @click="expanded = !expanded"
    >
      {{ expanded ? 'show less' : 'show more' }}
    </button>
  </p>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';

const props = defineProps<{ text: string }>();

const expanded = ref(false);
const limit = 300;

const needsToggle = computed(() => props.text.length > limit);
const summary = computed(() => {
  if (!needsToggle.value || expanded.value) return props.text;
  return `${props.text.slice(0, limit)}...`;
});
</script>
