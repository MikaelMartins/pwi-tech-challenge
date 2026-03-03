import { useEffect, useState } from "react";
import { Task } from "../types/Task";
import { loadTasks, saveTasks } from "../storage/taskStorage";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    loadTasks().then(data => {
      // make sure older tasks without completed field still work
      const normalized = data.map(t => ({ ...t, completed: t.completed ?? false }));
      setTasks(normalized);
    });
  }, []);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  function addTask(title: string) {
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      completed: false,
    };
    setTasks(prev => [...prev, newTask]);
  }

  function updateTask(id: string, title: string) {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, title } : task
      )
    );
  }

  function toggleTaskCompleted(id: string) {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function removeTask(id: string) {
    setTasks(prev => prev.filter(task => task.id !== id));
  }

  return { tasks, addTask, updateTask, toggleTaskCompleted, removeTask };
}