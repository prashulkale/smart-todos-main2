'use client';

import { useTasks } from '@/hooks/useTasks';
import { TaskStatus } from '@/types';
import TaskColumn from './TaskColumn';
// import { DragDropContext, DropResult } from 'react-beautiful-dnd';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { memo, useCallback, useMemo } from 'react';

const columns: { id: string; status: TaskStatus; title: string; color: string }[] = [
  { id: 'todo', status: 'To Do', title: 'To Do', color: 'bg-gray-100' },
  { id: 'inProgress', status: 'In Progress', title: 'In Progress', color: 'bg-blue-100' },
  { id: 'done', status: 'Done', title: 'Done', color: 'bg-green-100' },
];

const TaskBoard = memo(() => {
  const { tasks, updateTask } = useTasks();

  const handleDragEnd = useCallback(async (result:any) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    // Find the column to get the correct status
    const column = columns.find(col => col.id === destination.droppableId);
    if (!column) return;

    const newStatus = column.status;
    
    try {
      await updateTask({ id: draggableId, updates: { status: newStatus } });
    } catch (error) {
      console.error('Failed to update task status:', error);
    }
  }, [updateTask]);

  const tasksByStatus = useMemo(() => {
    return columns.reduce((acc, column) => {
      acc[column.id] = tasks.filter((task: any) => task.status === column.status);
      return acc;
    }, {} as Record<string, any[]>);
  }, [tasks]);

  return (
    <div className="bg-white rounded-lg shadow-sm border">
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Task Board</h3>
        <p className="text-sm text-gray-500 mt-1">
          Drag and drop tasks between columns to update their status
        </p>
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="p-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {columns.map((column) => (
              <TaskColumn
                key={column.id}
                droppableId={column.id}
                status={column.status}
                title={column.title}
                color={column.color}
                tasks={tasksByStatus[column.id] || []}
              />
            ))}
          </div>
        </div>
      </DragDropContext>
    </div>
  );
});

TaskBoard.displayName = 'TaskBoard';

export default TaskBoard;
