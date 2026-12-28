/**
 * @typedef {'low' | 'medium' | 'high'} Priority
 *
 * @typedef {Object} Task
 * @property {string} _id
 * @property {string} title
 * @property {boolean} completed
 * @property {Priority} priority
 * @property {string} createdAt
 * @property {string} updatedAt
 */

// Uses Vite's dev proxy (/api -> http://localhost:5000/api) by default.
// In production, set VITE_API_URL in your client .env file.
const API_BASE = import.meta.env.VITE_API_URL || '/api';

/**
 * Shared fetch wrapper so every API call handles JSON parsing and errors the same way.
 */
async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.error || `Request failed with status ${response.status}`);
  }

  return data;
}

/** @returns {Promise<Task[]>} */
export function fetchTasks(status = 'all') {
  const query = status === 'all' ? '' : `?status=${encodeURIComponent(status)}`;
  return request(`/tasks${query}`);
}

/**
 * @param {{ title: string, priority: Priority }} payload
 * @returns {Promise<Task>}
 */
export function createTask(payload) {
  return request('/tasks', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

/**
 * @param {string} id
 * @param {Partial<Pick<Task, 'title' | 'completed' | 'priority'>>} updates
 * @returns {Promise<Task>}
 */
export function updateTask(id, updates) {
  return request(`/tasks/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: JSON.stringify(updates),
  });
}

/**
 * @param {string} id
 * @returns {Promise<{ message: string, id: string }>}
 */
export function deleteTask(id) {
  return request(`/tasks/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}
