'use client';

import { useTasks } from '@/hooks/useTasks';
import { TaskStatus } from '@/types';
// import { DragDropContext, DropResult } from 'react-beautiful-dnd';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { memo, useCallback, useMemo } from 'react';
import TaskColumn from './TaskColumn';

const columns: { id: string; status: TaskStatus; title: string; color: string }[] = [
  { id: 'todo', status: 'To Do', title: 'To Do', color: 'bg-gray-100' },
  { id: 'inProgress', status: 'In Progress', title: 'In Progress', color: 'bg-blue-100' },
  { id: 'done', status: 'Done', title: 'Done', color: 'bg-green-100' },
];

// const TaskBoardTest = memo(() => {
//   const { tasks, updateTask } = useTasks();

//   const handleDragEnd = useCallback(async (result: any) => {
//     const { destination, source, draggableId } = result;

//     console.log('Drag end result:', result);

//     if (!destination) {
//       console.log('No destination');
//       return;
//     }
    
//     if (destination.droppableId === source.droppableId && destination.index === source.index) {
//       console.log('Same position');
//       return;
//     }

//     // Find the column to get the correct status
//     const column = columns.find(col => col.id === destination.droppableId);
//     if (!column) {
//       console.log('Column not found:', destination.droppableId);
//       return;
//     }

//     const newStatus = column.status;
//     console.log('Updating task to status:', newStatus);
    
//     try {
//       await updateTask( draggableId, { status: newStatus } );
//       console.log('Task updated successfully');
//     } catch (error) {
//       console.error('Failed to update task status:', error);
//     }
//   }, [updateTask]);

const TaskBoardTest = memo(() => {
  const { tasks, updateTask } = useTasks();

  const handleDragEnd = useCallback(async (result: any) => {
    const { destination, source, draggableId } = result;

    console.log('Drag end result:', result);

    if (!destination) {
      console.log('No destination');
      return;
    }
    
    if (destination.droppableId === source.droppableId && destination.index === source.index) {
      console.log('Same position');
      return;
    }

    // Find the column to get the correct status
    const column = columns.find(col => col.id === destination.droppableId);
    if (!column) {
      console.log('Column not found:', destination.droppableId);
      return;
    }

    const newStatus = column.status;
    console.log('Updating task to status:', newStatus);
    
    try {
      // Update this line
      await updateTask(draggableId, { status: newStatus });
      console.log('Task updated successfully');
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

  console.log('Tasks by status:', tasksByStatus);
  console.log('All tasks:', tasks);

  return (
    <div className="bg-white rounded-lg shadow-sm border">
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Task Board Test</h3>
        <p className="text-sm text-gray-500 mt-1">
          Drag and drop tasks between columns to update their status
        </p>
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="p-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {columns.map((column) => (
              console.log('Rendering column:', column),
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

TaskBoardTest.displayName = 'TaskBoardTest';

export default TaskBoardTest;
