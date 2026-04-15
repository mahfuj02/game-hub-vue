import { useQuery } from '@tanstack/vue-query';
import { APIClient } from '../lib/rawgClient';
import type { Genre } from '../types/entities';

const apiClient = new APIClient<Genre>('/genres');

export function useGenres() {
  return useQuery({
    queryKey: ['genres'],
    queryFn: () => apiClient.getAll(),
    staleTime: 24 * 60 * 60 * 1000,
  });
}
