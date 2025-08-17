import mongoose from 'mongoose';
const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  completed: { type: Boolean, default: false },
  assignedTo: { type: String, default: '' },
  dueDate: { type: Date }
}, { timestamps: true });

const listSchema = new mongoose.Schema({
  title: { type: String, required: true },
  tasks: [taskSchema]
}, { timestamps: true });

const boardSchema = new mongoose.Schema({
  title: { type: String, required: true },
  lists: [listSchema],
  members: [{ type: String }]
}, { timestamps: true });

export const Board = mongoose.model('Board', boardSchema);
