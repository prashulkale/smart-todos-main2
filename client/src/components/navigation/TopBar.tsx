'use client';

import { memo, useState } from 'react';
import { Menu, Bell, Search, Plus } from 'lucide-react';
import CreateTaskModal from '@/components/tasks/CreateTaskModal';

interface TopBarProps {
  onMenuClick: () => void;
}

const TopBar = memo(({ onMenuClick }: TopBarProps) => {
  const [showCreateTask, setShowCreateTask] = useState(false);

  return (
    <>
      <div className="sticky top-0 z-10 flex h-16 bg-white border-b border-gray-200">
        {/* Mobile menu button */}
        <button
          type="button"
          className="px-4 border-r border-gray-200 text-gray-500 hover:text-gray-600 lg:hidden"
          onClick={onMenuClick}
        >
          <Menu className="h-6 w-6" />
        </button>

        {/* Search and actions */}
        <div className="flex-1 px-4 flex items-center justify-between">
          {/* Search */}
          <div className="flex-1 max-w-lg">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Search tasks..."
                type="search"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="ml-4 flex items-center space-x-4">
            <button
              type="button"
              className="p-2 text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <Bell className="h-6 w-6" />
            </button>
            <button
              onClick={() => setShowCreateTask(true)}
              className="btn btn-primary btn-sm"
            >
              <Plus className="h-4 w-4 mr-1" />
              New Task
            </button>
          </div>
        </div>
      </div>

      {/* Create Task Modal */}
      {showCreateTask && (
        <CreateTaskModal
          isOpen={showCreateTask}
          onClose={() => setShowCreateTask(false)}
        />
      )}
    </>
  );
});

TopBar.displayName = 'TopBar';

export default TopBar;
