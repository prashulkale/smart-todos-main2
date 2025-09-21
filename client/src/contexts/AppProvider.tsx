'use client';

import { ReactNode, memo } from 'react';
import { AuthProvider } from './AuthContext';
import { TaskProvider } from './TaskContext';
import { Toaster } from 'react-hot-toast';

interface AppProviderProps {
  children: ReactNode;
}

const AppProvider = memo(({ children }: AppProviderProps) => {
  return (
    <AuthProvider>
      <TaskProvider>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: '#22c55e',
                secondary: '#fff',
              },
            },
            error: {
              duration: 5000,
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff',
              },
            },
          }}
        />
      </TaskProvider>
    </AuthProvider>
  );
});

AppProvider.displayName = 'AppProvider';

export default AppProvider;
