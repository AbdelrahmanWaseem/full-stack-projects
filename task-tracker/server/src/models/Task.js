import mongoose from 'mongoose';

/**
 * Allowed priority values.
 * Keeping constants like this makes migrating to TypeScript unions easy later:
 * type Priority = 'low' | 'medium' | 'high';
 */
export const TASK_PRIORITIES = ['low', 'medium', 'high'];

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Task title is required'],
      trim: true,
      maxlength: [120, 'Task title must be 120 characters or fewer'],
    },
    completed: {
      type: Boolean,
      default: false,
    },
    priority: {
      type: String,
      enum: {
        values: TASK_PRIORITIES,
        message: 'Priority must be low, medium, or high',
      },
      default: 'medium',
    },
  },
  {
    // Automatically adds createdAt and updatedAt fields
    timestamps: true,
  }
);

export const Task = mongoose.model('Task', taskSchema);
