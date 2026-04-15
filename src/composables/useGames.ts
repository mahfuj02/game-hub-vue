import { computed } from 'vue';
import { useInfiniteQuery } from '@tanstack/vue-query';
import { APIClient } from '../lib/rawgClient';
import { useGameQueryStore } from '../stores/gameQuery';
import type { FetchResponse } from '../types/api';
import type { Game } from '../types/entities';

const apiClient = new APIClient<Game>('/games');

export function useGames() {
  const store = useGameQueryStore();

  const query = computed(() => store.gameQuery);

  return useInfiniteQuery<FetchResponse<Game>, Error>({
    queryKey: computed(() => ['games', query.value]),
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      apiClient.getAll({
        params: {
          genres: query.value.genreId,
          parent_platforms: query.value.platformId,
          ordering: query.value.sortOrder,
          search: query.value.searchText,
          page: pageParam,
        },
      }),
    getNextPageParam: (lastPage, allPages) =>
      lastPage.next ? allPages.length + 1 : undefined,
    staleTime: 24 * 60 * 60 * 1000,
  });
}
