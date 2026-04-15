import { useQuery } from '@tanstack/vue-query';
import { computed, type MaybeRefOrGetter, toValue } from 'vue';
import { APIClient } from '../lib/rawgClient';
import type { Game } from '../types/entities';

const apiClient = new APIClient<Game>('/games');

export function useGame(slug: MaybeRefOrGetter<string>) {
  const resolvedSlug = computed(() => toValue(slug));

  return useQuery({
    queryKey: computed(() => ['game', resolvedSlug.value]),
    queryFn: () => apiClient.get(resolvedSlug.value),
    enabled: computed(() => !!resolvedSlug.value),
  });
}
