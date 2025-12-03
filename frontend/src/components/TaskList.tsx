import React from "react";
import { MdEdit, MdDelete, MdCheckBox, MdCheckBoxOutlineBlank } from "react-icons/md";

interface Task {
  id: number;
  title: string;
  completed: boolean;
}

interface TaskListProps {
  tasks: Task[];
  toggleTask: (id: number) => void;
  deleteTask: (id: number) => void;
  editTask: (id: number) => void;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, toggleTask, deleteTask, editTask }) => {
  return (
    <div className="space-y-2">
      {tasks.map(task => (
        <div
          key={task.id}
          className="flex justify-between items-center p-2 border rounded hover:bg-gray-50"
        >
          {/* Checkbox + titre */}
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => toggleTask(task.id)}
          >
            {task.completed ? (
              <MdCheckBox className="text-green-500" size={24} />
            ) : (
              <MdCheckBoxOutlineBlank size={24} />
            )}
            <span className={task.completed ? "line-through text-gray-500" : ""}>
              {task.title}
            </span>
          </div>

          {/* Boutons éditer / supprimer */}
          <div className="flex gap-2">
            <button onClick={() => editTask(task.id)} className="text-blue-500">
              <MdEdit size={22} />
            </button>
            <button onClick={() => deleteTask(task.id)} className="text-red-500">
              <MdDelete size={22} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
