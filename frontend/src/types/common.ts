/**
 * Shared API & system types for VYORA AI.
 */
export interface ApiMessageResponse {
  message: string;
}

export interface HealthCheckResponse {
  status: 'ok' | 'degraded';
  service: string;
  environment?: string;
  timestamp?: string;
}
