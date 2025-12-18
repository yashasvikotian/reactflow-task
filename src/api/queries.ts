import { useQuery } from '@tanstack/react-query';
import { fetchApps, fetchGraph } from './mockApi';

export function useApps() {
  return useQuery({
    queryKey: ['apps'],
    queryFn: fetchApps,
  });
}

export function useGraph(appId: string) {
  return useQuery({
    queryKey: ['graph', appId],
    queryFn: () => fetchGraph(appId),
    enabled: !!appId, // 🔥 IMPORTANT
  });
}
