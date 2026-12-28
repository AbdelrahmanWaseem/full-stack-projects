import { TaskItem } from './TaskItem.jsx';

/**
 * Renders the list of visible tasks or a helpful empty state message.
 */
export function TaskList({ tasks, filter, onToggle, onEdit, onDelete }) {
  if (tasks.length === 0) {
    const messages = {
      all: 'No tasks yet. Add your first one above!',
      active: 'All caught up — no active tasks.',
      completed: 'No completed tasks yet.',
    };

    return <p className="empty-state">{messages[filter] || messages.all}</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
