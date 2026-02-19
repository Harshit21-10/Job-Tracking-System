import { DndContext, closestCenter } from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import SortableTask from './SortableTask';
import { useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

const STATUSES = ['Applied', 'Interviewing', 'Offered'];

const getInitialTasks = () => {
  const stored = localStorage.getItem('job-tasks');
  return stored ? JSON.parse(stored) : [];
};

export default function JobBoard() {
  const [tasks, setTasks] = useState(getInitialTasks);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  useEffect(() => {
    localStorage.setItem('job-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active.id !== over?.id) {
      const oldIndex = tasks.findIndex(task => task.id === active.id);
      const newIndex = tasks.findIndex(task => task.id === over?.id);
      setTasks(arrayMove(tasks, oldIndex, newIndex));
    }
  };

  const addTask = () => {
    if (!newTaskTitle.trim()) return;
    setTasks([...tasks, { id: uuidv4(), title: newTaskTitle.trim(), status: 'Applied' }]);
    setNewTaskTitle('');
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const editTask = (id, newTitle) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, title: newTitle } : task));
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md text-gray-800 dark:text-gray-100">
      <h2 className="text-lg font-semibold mb-4">Job Tracker</h2>
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={newTaskTitle}
          onChange={e => setNewTaskTitle(e.target.value)}
          placeholder="New task..."
          className="flex-grow p-2 rounded border dark:bg-gray-700 dark:border-gray-600"
        />
        <button onClick={addTask} className="bg-green-600 text-white px-4 py-2 rounded">Add</button>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        {STATUSES.map(status => (
          <div key={status} className="bg-gray-100 dark:bg-gray-700 p-3 rounded">
            <h3 className="text-sm font-bold mb-2">{status}</h3>
            <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              <SortableContext
                items={tasks.filter(t => t.status === status).map(t => t.id)}
                strategy={verticalListSortingStrategy}
              >
                <ul className="space-y-2">
                  {tasks.filter(task => task.status === status).map(task => (
                    <SortableTask
                      key={task.id}
                      id={task.id}
                      title={task.title}
                      onDelete={() => deleteTask(task.id)}
                      onEdit={(newTitle) => editTask(task.id, newTitle)}
                    />
                  ))}
                </ul>
              </SortableContext>
            </DndContext>
          </div>
        ))}
      </div>
    </div>
  );
}