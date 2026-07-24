import { useQuery } from '@tanstack/react-query';
import { fetchLogs } from '../services/cloudwatchService';
import { CloudWatchLogEntry } from '../types/logs';

export function useCloudWatchLogs() {
  const query = useQuery<CloudWatchLogEntry[]>({
    queryKey: ['cloudwatch-logs'],
    queryFn: fetchLogs,
    refetchInterval: 5000,
  });

  return {
    logs: query.data || [],
    isLoading: query.isLoading,
    refetch: query.refetch
  };
}
