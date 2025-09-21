'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useEffect, useState, memo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/layout/DashboardLayout';
import TaskBoardTest from '@/components/tasks/TaskBoardTest';
import TaskFilters from '@/components/tasks/TaskFilters';
import TaskStats from '@/components/tasks/TaskStats';
import { useTasks } from '@/hooks/useTasks';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

const DashboardPage = memo(() => {
  const { isAuthenticated, isLoading, user } = useAuth();
  const { tasks, users, isLoading: tasksLoading } = useTasks();
  const router = useRouter();
  const [filters, setFilters] = useState({});
  const [sortOptions, setSortOptions] = useState({ field: 'createdAt', direction: 'desc' });

  useEffect(() => {
    if (!isAuthenticated && !isLoading) {
      router.push('/');
    }
  }, [isAuthenticated, isLoading, router]);

  const handleFiltersChange = useCallback((newFilters: any) => {
    setFilters(newFilters);
  }, []);

  const handleSortChange = useCallback((newSort: any) => {
    setSortOptions(newSort);
  }, []);

  if (isLoading || tasksLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" text="Loading dashboard..." />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Will redirect to login
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Welcome back, {user?.username}!
              </h1>
              <p className="text-gray-600 mt-1">
                Manage your tasks and collaborate with your team
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Last updated</p>
              <p className="text-sm font-medium text-gray-900">
                {new Date().toLocaleTimeString()}
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <TaskStats />

        {/* Filters */}
        <TaskFilters 
          filters={filters}
          setFilters={handleFiltersChange}
          sortOptions={sortOptions}
          setSortOptions={handleSortChange}
          users={users}
        />

        {/* Task Board */}
        <TaskBoardTest />
      </div>
    </DashboardLayout>
  );
});

DashboardPage.displayName = 'DashboardPage';

export default DashboardPage;
