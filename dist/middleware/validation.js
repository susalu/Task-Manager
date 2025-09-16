"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateTaskUpdate = exports.validateTask = void 0;
const validateTask = (req, res, next) => {
    const { title, description } = req.body;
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
exports.validateTask = validateTask;
const validateTaskUpdate = (req, res, next) => {
    const { title, description, status } = req.body;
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
exports.validateTaskUpdate = validateTaskUpdate;
