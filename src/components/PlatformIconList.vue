<template>
  <div class="platform-icons">
    <span v-for="platform in platforms" :key="platform.id" :title="platform.name">
      {{ iconFor(platform.slug) }}
    </span>
  </div>
</template>

<script setup lang="ts">
import type { Platform } from '../types/entities';

defineProps<{
  platforms: Platform[];
}>();

function iconFor(slug: string) {
  const map: Record<string, string> = {
    pc: '🖥️',
    playstation: '🎮',
    xbox: '🕹️',
    nintendo: '🎲',
    mac: '🍎',
    linux: '🐧',
    ios: '📱',
    android: '🤖',
    web: '🌐',
  };

  return map[slug] || '🎯';
}
</script>
