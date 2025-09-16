"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const tasks_1 = __importDefault(require("./routes/tasks"));
const app = (0, express_1.default)();
// Middleware
app.use(express_1.default.json());
// Routes
app.use('/tasks', tasks_1.default);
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
exports.default = app;
