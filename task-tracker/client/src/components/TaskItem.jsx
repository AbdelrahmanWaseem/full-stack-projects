import { useState } from 'react';

/**
 * Renders one task row with toggle complete, inline title edit, and delete actions.
 */
export function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);
  const [busy, setBusy] = useState(false);

  async function handleSave(event) {
    event.preventDefault();
    const trimmed = draftTitle.trim();
    if (!trimmed) return;

    if (trimmed === task.title) {
      setIsEditing(false);
      return;
    }

    setBusy(true);
    try {
      const updated = await onEdit(task._id, trimmed);
      if (updated) setIsEditing(false);
    } finally {
      setBusy(false);
    }
  }

  function handleCancel() {
    setDraftTitle(task.title);
    setIsEditing(false);
  }

  async function handleToggle() {
    setBusy(true);
    try {
      await onToggle(task);
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete() {
    setBusy(true);
    try {
      await onDelete(task._id);
    } finally {
      setBusy(false);
    }
  }

  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        className="task-checkbox"
        checked={task.completed}
        onChange={handleToggle}
        disabled={busy}
        aria-label={`Mark "${task.title}" as ${task.completed ? 'active' : 'completed'}`}
      />

      {isEditing ? (
        <form className="edit-form" onSubmit={handleSave}>
          <input
            type="text"
            className="edit-input"
            value={draftTitle}
            onChange={(event) => setDraftTitle(event.target.value)}
            maxLength={120}
            autoFocus
            disabled={busy}
          />
          <button type="submit" className="btn btn-small btn-primary" disabled={busy || !draftTitle.trim()}>
            Save
          </button>
          <button type="button" className="btn btn-small btn-ghost" onClick={handleCancel} disabled={busy}>
            Cancel
          </button>
        </form>
      ) : (
        <>
          <div className="task-content">
            <span className="task-title">{task.title}</span>
            <span className={`badge badge-${task.priority}`}>{task.priority}</span>
          </div>

          <div className="task-actions">
            <button
              type="button"
              className="btn btn-small btn-ghost"
              onClick={() => {
                setDraftTitle(task.title);
                setIsEditing(true);
              }}
              disabled={busy}
            >
              Edit
            </button>
            <button
              type="button"
              className="btn btn-small btn-danger"
              onClick={handleDelete}
              disabled={busy}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </li>
  );
}
