import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import AppProvider from '@/contexts/AppProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Smart Task Manager',
  description: 'A collaborative task management application with real-time updates',
  keywords: ['task management', 'collaboration', 'productivity', 'real-time'],
  authors: [{ name: 'Task Manager Team' }],
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <body className={`${inter.className} h-full bg-gray-50`} suppressHydrationWarning>
        <AppProvider>
          <div className="min-h-full">
            {children}
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
