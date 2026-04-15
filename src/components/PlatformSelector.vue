<template>
  <div class="dropdown" ref="dropdownRef">
    <button class="dropdown-trigger" type="button" @click="toggleOpen">
      <span>{{ selectedPlatformName || 'Platform' }}</span>
      <span class="dropdown-arrow" :class="{ open: isOpen }">▾</span>
    </button>

    <Transition name="dropdown-fade">
      <ul v-if="isOpen" class="dropdown-menu">
        <li>
          <button class="dropdown-item" type="button" @click="selectPlatform(undefined)">
            All platforms
          </button>
        </li>
        <li v-for="platform in data?.results || []" :key="platform.id">
          <button class="dropdown-item" type="button" @click="selectPlatform(platform.id)">
            {{ platform.name }}
          </button>
        </li>
      </ul>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { usePlatforms } from '../composables/usePlatforms';
import { useGameQueryStore } from '../stores/gameQuery';

const store = useGameQueryStore();
const selectedPlatformId = computed(() => store.gameQuery.platformId);
const { data } = usePlatforms();
const isOpen = ref(false);
const dropdownRef = ref<HTMLElement | null>(null);

const selectedPlatformName = computed(() => {
  if (!selectedPlatformId.value) return '';
  return data.value?.results.find((p) => p.id === selectedPlatformId.value)?.name || '';
});

function toggleOpen() {
  isOpen.value = !isOpen.value;
}

function selectPlatform(platformId?: number) {
  store.setPlatformId(platformId);
  isOpen.value = false;
}

function onDocumentClick(event: MouseEvent) {
  if (!dropdownRef.value) return;
  const target = event.target as Node;
  if (!dropdownRef.value.contains(target)) {
    isOpen.value = false;
  }
}

onMounted(() => document.addEventListener('click', onDocumentClick));
onBeforeUnmount(() => document.removeEventListener('click', onDocumentClick));
</script>
