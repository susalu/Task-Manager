import { Task } from '../types/task';
import fs from 'fs';
import path from 'path';

const dataPath = path.join(__dirname, '../data/tasks.json');

export const readTasksFromFile = (): Task[] => {
  if (fs.existsSync(dataPath)) {
    const data = fs.readFileSync(dataPath, 'utf-8');
    if (data.trim() === '') {
      return [];
    }
    return JSON.parse(data);
  } else {
    return [];
  }
};

export const writeTasksToFile = (tasks: Task[]): void => {
  const data = JSON.stringify(tasks, null, 2);
  // Create directory if it doesn't exist
  const dir = path.dirname(dataPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(dataPath, data, 'utf-8');
};

export const generateId = (tasks: Task[]): number => {
  if (tasks.length === 0) {
    return 1;
  }
  const maxId = Math.max(...tasks.map(task => task.id));
  return maxId + 1;
};