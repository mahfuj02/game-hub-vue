<template>
  <div class="dropdown" ref="dropdownRef">
    <button class="dropdown-trigger" type="button" @click="toggleOpen">
      <span>{{ selectedOrderLabel }}</span>
      <span class="dropdown-arrow" :class="{ open: isOpen }">▾</span>
    </button>

    <Transition name="dropdown-fade">
      <ul v-if="isOpen" class="dropdown-menu">
        <li v-for="order in sortOrders" :key="order.value">
          <button class="dropdown-item" type="button" @click="selectOrder(order.value)">
            {{ order.label }}
          </button>
        </li>
      </ul>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { sortOrders } from '../constants/sortOrders';
import { useGameQueryStore } from '../stores/gameQuery';

const store = useGameQueryStore();
const selectedOrder = computed(() => store.gameQuery.sortOrder ?? '');
const isOpen = ref(false);
const dropdownRef = ref<HTMLElement | null>(null);

const selectedOrderLabel = computed(() => {
  const match = sortOrders.find((order) => order.value === selectedOrder.value);
  return `Order by: ${match?.label || 'Relevance'}`;
});

function toggleOpen() {
  isOpen.value = !isOpen.value;
}

function selectOrder(value: string) {
  store.setSortOrder(value || undefined);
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
