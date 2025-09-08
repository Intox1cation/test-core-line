import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from '@/components/App';
import RootProvider from '@/providers/RootProvider';

import '@/config/dayjs';
import '@/config/theme/index.scss';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RootProvider>
      <App />
    </RootProvider>
  </StrictMode>
);
