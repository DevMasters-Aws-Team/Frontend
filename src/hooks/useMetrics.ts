import { useQuery } from '@tanstack/react-query';
import { fetchMicroservices, fetchAlerts } from '../services/cloudwatchService';
import { Microservice } from '../types/metrics';

export function useMetrics() {
  const query = useQuery<Microservice[]>({
    queryKey: ['microservices'],
    queryFn: fetchMicroservices,
    refetchInterval: 5000, // Refresh cada 5s según specs
  });

  return {
    services: query.data || [],
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch
  };
}

export function useAlerts() {
  const query = useQuery({
    queryKey: ['alerts'],
    queryFn: fetchAlerts,
    refetchInterval: 5000,
  });

  return {
    alerts: query.data || [],
    isLoading: query.isLoading,
    refetch: query.refetch
  };
}
