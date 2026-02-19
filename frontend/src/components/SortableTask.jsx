import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useState } from 'react';

export default function SortableTask({ id, title, onDelete, onEdit }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(title);

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <li
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="bg-white dark:bg-gray-800 p-3 rounded border dark:border-gray-600 shadow"
    >
      {isEditing ? (
        <div className="flex gap-2">
          <input
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="flex-grow p-1 rounded border dark:bg-gray-700 dark:border-gray-600"
          />
          <button onClick={() => { onEdit(editText); setIsEditing(false); }} className="text-green-600">✔</button>
        </div>
      ) : (
        <div className="flex justify-between items-center">
          <span>{title}</span>
          <div className="space-x-2">
            <button onClick={() => setIsEditing(true)} className="text-yellow-500">✎</button>
            <button onClick={onDelete} className="text-red-600">🗑</button>
          </div>
        </div>
      )}
    </li>
  );
}
