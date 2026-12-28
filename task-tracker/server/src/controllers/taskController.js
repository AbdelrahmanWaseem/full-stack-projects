import mongoose from 'mongoose';
import { Task, TASK_PRIORITIES } from '../models/Task.js';

/**
 * Helper to validate MongoDB ObjectId strings before querying.
 * Without this, an invalid ID throws a CastError (still caught by errorHandler).
 */
function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

/**
 * GET /api/tasks?status=all|active|completed
 * Fetches tasks sorted newest-first.
 */
export async function getTasks(req, res, next) {
  try {
    const { status = 'all' } = req.query;
    const filter = {};

    if (status === 'active') filter.completed = false;
    if (status === 'completed') filter.completed = true;

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/tasks/:id
 * Fetches a single task by ID.
 */
export async function getTaskById(req, res, next) {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ error: 'Invalid task ID format' });
    }

    const task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json(task);
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/tasks
 * Body: { title: string, priority?: 'low' | 'medium' | 'high' }
 */
export async function createTask(req, res, next) {
  try {
    const { title, priority } = req.body ?? {};

    if (typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({ error: 'Title is required' });
    }

    const taskData = { title: title.trim() };
    if (priority !== undefined) {
      if (!TASK_PRIORITIES.includes(priority)) {
        return res.status(400).json({ error: 'Priority must be low, medium, or high' });
      }
      taskData.priority = priority;
    }

    const task = await Task.create(taskData);
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
}

/**
 * PATCH /api/tasks/:id
 * Body: subset of { title?: string, completed?: boolean, priority?: 'low' | 'medium' | 'high' }
 */
export async function updateTask(req, res, next) {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ error: 'Invalid task ID format' });
    }

    // Explicitly pick allowed fields so clients can't overwrite arbitrary DB properties
    const updates = {};
    const { title, completed, priority } = req.body ?? {};

    if (title !== undefined) {
      if (typeof title !== 'string' || title.trim() === '') {
        return res.status(400).json({ error: 'Title cannot be empty' });
      }
      updates.title = title.trim();
    }

    if (completed !== undefined) {
      if (typeof completed !== 'boolean') {
        return res.status(400).json({ error: 'Completed must be a boolean' });
      }
      updates.completed = completed;
    }

    if (priority !== undefined) {
      if (!TASK_PRIORITIES.includes(priority)) {
        return res.status(400).json({ error: 'Priority must be low, medium, or high' });
      }
      updates.priority = priority;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: 'No valid fields provided to update' });
    }

    const task = await Task.findByIdAndUpdate(id, updates, {
      new: true, // return the updated document instead of the old one
      runValidators: true, // enforce schema rules on updates too
    });

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json(task);
  } catch (error) {
    next(error);
  }
}

/**
 * DELETE /api/tasks/:id
 * Deletes a task permanently.
 */
export async function deleteTask(req, res, next) {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ error: 'Invalid task ID format' });
    }

    const task = await Task.findByIdAndDelete(id);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.status(200).json({ message: 'Task deleted', id: task._id });
  } catch (error) {
    next(error);
  }
}
