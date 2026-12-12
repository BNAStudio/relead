import { validateApiBaseUrl } from './validate-api-base-url';

export function getApiBaseUrl() {
  return validateApiBaseUrl(import.meta.env.VITE_API_BASE_URL);
}

export const isDevelopment = import.meta.env.DEV;
