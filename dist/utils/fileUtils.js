"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateId = exports.writeTasksToFile = exports.readTasksFromFile = void 0;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const dataPath = path_1.default.join(__dirname, '../data/tasks.json');
const readTasksFromFile = () => {
    if (fs_1.default.existsSync(dataPath)) {
        const data = fs_1.default.readFileSync(dataPath, 'utf-8');
        if (data.trim() === '') {
            return [];
        }
        return JSON.parse(data);
    }
    else {
        return [];
    }
};
exports.readTasksFromFile = readTasksFromFile;
const writeTasksToFile = (tasks) => {
    const data = JSON.stringify(tasks, null, 2);
    // Create directory if it doesn't exist
    const dir = path_1.default.dirname(dataPath);
    if (!fs_1.default.existsSync(dir)) {
        fs_1.default.mkdirSync(dir, { recursive: true });
    }
    fs_1.default.writeFileSync(dataPath, data, 'utf-8');
};
exports.writeTasksToFile = writeTasksToFile;
const generateId = (tasks) => {
    if (tasks.length === 0) {
        return 1;
    }
    const maxId = Math.max(...tasks.map(task => task.id));
    return maxId + 1;
};
exports.generateId = generateId;
