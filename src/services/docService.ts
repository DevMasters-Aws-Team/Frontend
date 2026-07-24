import { DocItem } from '../types/docs';

export const INITIAL_LIBRARY_DOCS: DocItem[] = [
  { id: "doc-1", name: "Arquitectura_SRE_16_Microservicios.pdf", size: "1.4 MB", type: "pdf", desc: "Especificación técnica completa backend AWS" },
  { id: "doc-2", name: "Runbook_Resolución_Incidencias_AWS.pdf", size: "850 KB", type: "pdf", desc: "Manual SRE para Timeouts & DynamoDB" },
  { id: "doc-3", name: "Politicas_Escalamiento_AppRunner.md", size: "320 KB", type: "md", desc: "Métricas & reglas de Auto-Scaling" },
  { id: "doc-4", name: "Diagrama_Red_VPC_y_Subnets.pdf", size: "2.1 MB", type: "pdf", desc: "Topología de red y conectividad privada" },
  { id: "doc-5", name: "Swagger_Endpoints_Microservicios.json", size: "640 KB", type: "json", desc: "Especificación OpenAPI 3.0 de endpoints" },
  { id: "doc-6", name: "Guia_Monitoreo_CloudWatch_Metrics.txt", size: "150 KB", type: "txt", desc: "Consultas CloudWatch Insights predefinidas" }
];
