import { useState } from 'react';

const PRIORITIES = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

/**
 * Controlled form component: React state holds the input values,
 * and submitting calls the onAddTask callback passed down from App.jsx.
 */
export function TaskForm({ onAddTask, disabled }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    setSubmitting(true);
    try {
      const created = await onAddTask({ title: trimmed, priority });
      if (created) {
        setTitle('');
        setPriority('medium');
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="task-input"
        placeholder="What do you need to get done?"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        maxLength={120}
        disabled={disabled || submitting}
        aria-label="New task title"
      />

      <select
        className="priority-select"
        value={priority}
        onChange={(event) => setPriority(event.target.value)}
        disabled={disabled || submitting}
        aria-label="Task priority"
      >
        {PRIORITIES.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>

      <button
        type="submit"
        className="btn btn-primary"
        disabled={disabled || submitting || !title.trim()}
      >
        {submitting ? 'Adding...' : 'Add Task'}
      </button>
    </form>
  );
}
