import React, { useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

interface Task {
  id: number;
  title: string;
  completed: boolean;
}

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [notification, setNotification] = useState<string>("");

  const addTask = (title: string) => {
    const newTask: Task = {
      id: Date.now(),
      title,
      completed: false
    };
    setTasks([...tasks, newTask]);
    setNotification(`Tâche "${title}" ajoutée !`);
    setTimeout(() => setNotification(""), 2000);
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const editTask = (id: number) => {
    const taskToEdit = tasks.find(t => t.id === id);
    if (!taskToEdit) return;
    const newTitle = prompt("Modifier la tâche :", taskToEdit.title);
    if (newTitle && newTitle.trim() !== "") {
      setTasks(tasks.map(t => t.id === id ? { ...t, title: newTitle } : t));
      setNotification(`Tâche modifiée !`);
      setTimeout(() => setNotification(""), 2000);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen flex justify-center pt-10 px-2">
      <div className="bg-white p-6 rounded shadow w-full max-w-md flex flex-col gap-4">
        <h1 className="text-3xl font-bold mb-4 text-center">Ma Todo List</h1>

        {notification && (
          <div className="bg-green-100 text-green-800 p-2 rounded text-center">{notification}</div>
        )}

        <TaskForm addTask={addTask} />
        <TaskList
          tasks={tasks}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
          editTask={editTask}
        />
      </div>
    </div>
  );
};

export default App;
