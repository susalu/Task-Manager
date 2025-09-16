import { Request, Response, NextFunction } from 'express';
import { CreateTaskRequest, UpdateTaskRequest } from '../types/task';

export const validateTask = (req: Request, res: Response, next: NextFunction): void => {
  const { title, description }: CreateTaskRequest = req.body;
  
  if (!title || title.trim() === '') {
    res.status(400).json({ error: 'Title is required' });
    return;
  }
  
  if (!description || description.trim() === '') {
    res.status(400).json({ error: 'Description is required' });
    return;
  }
  
  next();
};

export const validateTaskUpdate = (req: Request, res: Response, next: NextFunction): void => {
  const { title, description, status }: UpdateTaskRequest = req.body;
  
  if (title !== undefined && title.trim() === '') {
    res.status(400).json({ error: 'Title cannot be empty' });
    return;
  }
  
  if (description !== undefined && description.trim() === '') {
    res.status(400).json({ error: 'Description cannot be empty' });
    return;
  }
  
  if (status !== undefined && !['pending', 'in progress', 'completed'].includes(status)) {
    res.status(400).json({ error: 'Status must be one of: pending, in progress, completed' });
    return;
  }
  
  next();
};