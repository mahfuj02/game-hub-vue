import { useQuery } from '@tanstack/vue-query';
import { APIClient } from '../lib/rawgClient';
import type { Platform } from '../types/entities';

const apiClient = new APIClient<Platform>('/platforms/lists/parents');

export function usePlatforms() {
  return useQuery({
    queryKey: ['platforms'],
    queryFn: () => apiClient.getAll(),
    staleTime: 24 * 60 * 60 * 1000,
  });
}
