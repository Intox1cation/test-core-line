'use client';

import QueryClientProvider from './QueryClientProvider';
import ReduxProvider from './ReduxProvider';

interface IRootProvider {
  children?: React.ReactNode;
}

const RootProvider = ({ children }: IRootProvider) => {
  return (
    <QueryClientProvider>
      <ReduxProvider>{children}</ReduxProvider>
    </QueryClientProvider>
  );
};

export default RootProvider;
