function readApiBaseUrl(value: string | undefined): string {
  const baseUrl = value?.trim();
  if (!baseUrl) {
    throw new Error('VITE_API_BASE_URL is required. See frontend/.env.example.');
  }

  const url = URL.parse(baseUrl);
  if (
    !/^https?:\/\/[^/]/i.test(baseUrl) ||
    /[\\\s]/.test(baseUrl) ||
    !url?.hostname ||
    url.username ||
    url.password ||
    baseUrl.includes('?') ||
    baseUrl.includes('#')
  ) {
    throw new Error(
      'VITE_API_BASE_URL must be an absolute HTTP(S) URL without credentials, a query, or a fragment.',
    );
  }

  return baseUrl;
}

export const env = {
  apiBaseUrl: readApiBaseUrl(import.meta.env.VITE_API_BASE_URL),
} as const;

export const isDevelopment = import.meta.env.DEV;
