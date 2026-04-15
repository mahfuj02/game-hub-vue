<template>
  <select class="select" :value="selectedOrder" @change="onChangeOrder">
    <option v-for="order in sortOrders" :key="order.value" :value="order.value">
      {{ order.label }}
    </option>
  </select>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { sortOrders } from '../constants/sortOrders';
import { useGameQueryStore } from '../stores/gameQuery';

const store = useGameQueryStore();
const selectedOrder = computed(() => store.gameQuery.sortOrder ?? '');

function onChangeOrder(event: Event) {
  const value = (event.target as HTMLSelectElement).value;
  store.setSortOrder(value || undefined);
}
</script>
