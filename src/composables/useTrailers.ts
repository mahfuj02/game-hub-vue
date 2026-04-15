import { useQuery } from '@tanstack/vue-query';
import { APIClient } from '../lib/rawgClient';
import type { Trailer } from '../types/entities';

export function useTrailers(gameId?: number) {
  const apiClient = new APIClient<Trailer>(`/games/${gameId}/movies`);

  return useQuery({
    queryKey: ['trailers', gameId],
    queryFn: () => apiClient.getAll(),
    enabled: !!gameId,
  });
}
