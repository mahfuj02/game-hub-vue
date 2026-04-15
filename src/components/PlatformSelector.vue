<template>
  <select
    class="select"
    :value="selectedPlatformId ?? ''"
    @change="onChangePlatform"
  >
    <option value="">Platform</option>
    <option v-for="platform in data?.results || []" :key="platform.id" :value="platform.id">
      {{ platform.name }}
    </option>
  </select>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { usePlatforms } from '../composables/usePlatforms';
import { useGameQueryStore } from '../stores/gameQuery';

const store = useGameQueryStore();
const selectedPlatformId = computed(() => store.gameQuery.platformId);
const { data } = usePlatforms();

function onChangePlatform(event: Event) {
  const value = Number((event.target as HTMLSelectElement).value);
  store.setPlatformId(Number.isNaN(value) || value === 0 ? undefined : value);
}
</script>
