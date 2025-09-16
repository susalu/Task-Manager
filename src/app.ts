import express from 'express';
import taskRoutes from './routes/tasks';

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use('/tasks', taskRoutes);

// Basic route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Task Manager API',
    endpoints: {
      getAllTasks: 'GET /tasks',
      getTaskById: 'GET /tasks/:id',
      createTask: 'POST /tasks',
      updateTask: 'PUT /tasks/:id',
      deleteTask: 'DELETE /tasks/:id',
      getCompletedTasks: 'GET /tasks/completed'
    }
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

export default app;