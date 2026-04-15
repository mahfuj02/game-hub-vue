import { useQuery } from '@tanstack/vue-query';
import { APIClient } from '../lib/rawgClient';
import type { Screenshot } from '../types/entities';

export function useScreenshots(gameId?: number) {
  const apiClient = new APIClient<Screenshot>(`/games/${gameId}/screenshots`);

  return useQuery({
    queryKey: ['screenshots', gameId],
    queryFn: () => apiClient.getAll(),
    enabled: !!gameId,
  });
}
