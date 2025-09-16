import express from 'express';
import { Task, CreateTaskRequest, UpdateTaskRequest } from '../types/task';
import { readTasksFromFile, writeTasksToFile, generateId } from '../utils/fileUtils';
import { validateTask, validateTaskUpdate } from '../middleware/validation';

const router = express.Router();

// GET /tasks - Get all tasks with optional status filter
router.get('/', (req, res) => {
  const tasks = readTasksFromFile();
  const status = req.query.status as string;
  
  if (status) {
    const filteredTasks = tasks.filter(task => task.status === status);
    res.json(filteredTasks);
  } else {
    res.json(tasks);
  }
});

// GET /tasks/completed - Get all completed tasks
router.get('/completed', (req, res) => {
  const tasks = readTasksFromFile();
  const completedTasks = tasks.filter(task => task.status === 'completed');
  res.json(completedTasks);
});

// GET /tasks/:id - Get a single task by ID
router.get('/:id', (req, res) => {
  const tasks = readTasksFromFile();
  const taskId = parseInt(req.params.id);
  
  if (isNaN(taskId)) {
    res.status(400).json({ error: 'Invalid task ID' });
    return;
  }
  
  const task = tasks.find(t => t.id === taskId);
  
  if (!task) {
    res.status(404).json({ error: 'Task not found' });
  } else {
    res.json(task);
  }
});

// POST /tasks - Create a new task
router.post('/', validateTask, (req, res) => {
  const tasks = readTasksFromFile();
  const { title, description, status = 'pending' }: CreateTaskRequest = req.body;
  
  const newTask: Task = {
    id: generateId(tasks),
    title: title.trim(),
    description: description.trim(),
    status,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  tasks.push(newTask);
  writeTasksToFile(tasks);
  
  res.status(201).json(newTask);
});

// PUT /tasks/:id - Update an existing task
router.put('/:id', validateTaskUpdate, (req, res) => {
  const tasks = readTasksFromFile();
  const taskId = parseInt(req.params.id);
  
  if (isNaN(taskId)) {
    res.status(400).json({ error: 'Invalid task ID' });
    return;
  }
  
  const taskIndex = tasks.findIndex(t => t.id === taskId);
  
  if (taskIndex === -1) {
    res.status(404).json({ error: 'Task not found' });
    return;
  }
  
  const { title, description, status }: UpdateTaskRequest = req.body;
  const updatedTask = { ...tasks[taskIndex] };
  
  if (title !== undefined) updatedTask.title = title.trim();
  if (description !== undefined) updatedTask.description = description.trim();
  if (status !== undefined) updatedTask.status = status;
  
  updatedTask.updatedAt = new Date().toISOString();
  tasks[taskIndex] = updatedTask;
  
  writeTasksToFile(tasks);
  res.json(updatedTask);
});

// DELETE /tasks/:id - Delete a task
router.delete('/:id', (req, res) => {
  const tasks = readTasksFromFile();
  const taskId = parseInt(req.params.id);
  
  if (isNaN(taskId)) {
    res.status(400).json({ error: 'Invalid task ID' });
    return;
  }
  
  const taskIndex = tasks.findIndex(t => t.id === taskId);
  
  if (taskIndex === -1) {
    res.status(404).json({ error: 'Task not found' });
    return;
  }
  
  tasks.splice(taskIndex, 1);
  writeTasksToFile(tasks);
  
  res.status(204).send();
});

export default router;