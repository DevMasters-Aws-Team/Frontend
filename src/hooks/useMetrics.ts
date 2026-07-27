import { useQuery } from '@tanstack/react-query';
import { fetchMicroservices, fetchAlerts } from '../services/cloudwatchService';
import { Microservice } from '../types/metrics';

export function useMetrics(refetchInterval: number | false = false) {
  const query = useQuery<Microservice[]>({
    queryKey: ['microservices'],
    queryFn: fetchMicroservices,
    refetchInterval: refetchInterval,
    refetchOnWindowFocus: false, // Evita re-consultar al cambiar de pestaña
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
    refetchInterval: 120000, // Consulta silenciosa en segundo plano cada 2 minutos
    refetchOnWindowFocus: false, // Evita re-consultar al cambiar de pestaña
  });

  return {
    alerts: query.data || [],
    isLoading: query.isLoading,
    refetch: query.refetch
  };
}
