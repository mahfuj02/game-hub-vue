<template>
  <header class="top-nav">
    <RouterLink class="brand" to="/">Game Hub</RouterLink>

    <div class="nav-actions">
      <SearchInput />
      <button
        class="theme-toggle"
        type="button"
        @click="toggleTheme"
        :aria-label="`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`"
      >
        {{ theme === 'dark' ? 'Light' : 'Dark' }}
      </button>
    </div>
  </header>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { RouterLink } from 'vue-router';
import SearchInput from './SearchInput.vue';

type Theme = 'light' | 'dark';

const theme = ref<Theme>('light');

function applyTheme(nextTheme: Theme) {
  theme.value = nextTheme;
  document.documentElement.setAttribute('data-theme', nextTheme);
  localStorage.setItem('gamehub-theme', nextTheme);
}

function toggleTheme() {
  applyTheme(theme.value === 'dark' ? 'light' : 'dark');
}

onMounted(() => {
  const saved = localStorage.getItem('gamehub-theme') as Theme | null;
  if (saved === 'dark' || saved === 'light') {
    applyTheme(saved);
    return;
  }

  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(systemPrefersDark ? 'dark' : 'light');
});
</script>
