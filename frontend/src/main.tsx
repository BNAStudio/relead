import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { App } from '@/app/App';
import { getApiBaseUrl } from '@/config/env';

const root = createRoot(document.getElementById('root')!);

try {
  getApiBaseUrl();
  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
} catch {
  root.render(
    <main aria-labelledby="startup-error">
      <title>Configuration error | ReLead</title>
      <h1 id="startup-error">ReLead could not start</h1>
      <p>Set VITE_API_BASE_URL to a valid API URL and restart the frontend.</p>
    </main>,
  );
}
