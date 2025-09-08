'use client';

import { QueryClientProvider as Provider } from '@tanstack/react-query';
import { queryClient } from '../config/query-clients';

interface ProviderProps {
  children?: React.ReactNode;
}

const QueryClientProvider = ({ children }: ProviderProps) => {
  return <Provider client={queryClient}>{children}</Provider>;
};

export default QueryClientProvider;
