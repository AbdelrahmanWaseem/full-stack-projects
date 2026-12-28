import { useEffect, useMemo, useState } from 'react';
import { fetchTasks, createTask, updateTask, deleteTask } from './api/tasksApi.js';
import { TaskForm } from './components/TaskForm.jsx';
import { TaskFilter } from './components/TaskFilter.jsx';
import { TaskList } from './components/TaskList.jsx';

/**
 * App.jsx is the "brain" of the frontend:
 * - Stores shared state (tasks, filter, loading, error)
 * - Calls tasksApi.js when the user performs an action
 * - Passes data and event handlers down to child components as props
 */
export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Load all tasks once when the component first mounts
  useEffect(() => {
    let ignore = false;

    async function load() {
      setLoading(true);
      setError('');
      try {
        // Fetching all tasks keeps filter tab counts accurate immediately.
        // For very large datasets, you can query the backend with fetchTasks(filter) instead.
        const data = await fetchTasks('all');
        if (!ignore) setTasks(data);
      } catch (err) {
        if (!ignore) {
          setError(
            `${err.message}. Make sure the backend server is running on port 5000 and MongoDB is started.`
          );
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, []);

  async function handleAddTask(payload) {
    setError('');
    try {
      const created = await createTask(payload);
      // Add new task to the top so it matches the server's newest-first sort
      setTasks((prev) => [created, ...prev]);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  async function handleToggleTask(task) {
    setError('');
    try {
      const updated = await updateTask(task._id, { completed: !task.completed });
      setTasks((prev) => prev.map((item) => (item._id === updated._id ? updated : item)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleEditTask(id, title) {
    setError('');
    try {
      const updated = await updateTask(id, { title });
      setTasks((prev) => prev.map((item) => (item._id === updated._id ? updated : item)));
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  async function handleDeleteTask(id) {
    setError('');
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  const counts = useMemo(() => {
    const completed = tasks.filter((task) => task.completed).length;
    return {
      all: tasks.length,
      active: tasks.length - completed,
      completed,
    };
  }, [tasks]);

  const visibleTasks = useMemo(() => {
    if (filter === 'active') return tasks.filter((task) => !task.completed);
    if (filter === 'completed') return tasks.filter((task) => task.completed);
    return tasks;
  }, [tasks, filter]);

  return (
    <main className="app-shell">
      <header className="app-header">
        <p className="eyebrow">MERN Learning Project</p>
        <h1>Task Tracker</h1>
        <p className="subtitle">
          React frontend &rarr; Express REST API &rarr; MongoDB database
        </p>
      </header>

      <section className="card">
        <TaskForm onAddTask={handleAddTask} disabled={loading} />

        {error && (
          <div className="error-banner" role="alert">
            {error}
          </div>
        )}

        <TaskFilter activeFilter={filter} onChange={setFilter} counts={counts} />

        {loading ? (
          <p className="empty-state">Loading tasks...</p>
        ) : (
          <TaskList
            tasks={visibleTasks}
            filter={filter}
            onToggle={handleToggleTask}
            onEdit={handleEditTask}
            onDelete={handleDeleteTask}
          />
        )}
      </section>
    </main>
  );
}
