import { useQuery } from '@tanstack/react-query';
import { fetchLogs } from '../services/cloudwatchService';
import { CloudWatchLogEntry } from '../types/logs';

export function useCloudWatchLogs(refetchInterval: number | false = false) {
  const query = useQuery<CloudWatchLogEntry[]>({
    queryKey: ['cloudwatch-logs'],
    queryFn: fetchLogs,
    refetchInterval: refetchInterval,
    refetchOnWindowFocus: false, // Evita re-consultar al cambiar de pestaña
  });

  return {
    logs: query.data || [],
    isLoading: query.isLoading,
    refetch: query.refetch
  };
}
