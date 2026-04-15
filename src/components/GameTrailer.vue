<template>
  <video v-if="video" class="media-player" :src="video" :poster="poster" controls />
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useTrailers } from '../composables/useTrailers';

const props = defineProps<{ gameId: number }>();
const { data } = useTrailers(props.gameId);

const firstTrailer = computed(() => data.value?.results[0]);
const video = computed(() => firstTrailer.value?.data[480] || firstTrailer.value?.data.max);
const poster = computed(() => firstTrailer.value?.preview);
</script>
