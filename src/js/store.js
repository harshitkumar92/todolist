// This file handles the storage and retrieval of tasks using localStorage or IndexedDB, including methods for adding, editing, deleting, and persisting tasks.

class TaskStore {
    constructor() {
        this.tasks = this.loadTasks();
    }

    // Load tasks from localStorage
    loadTasks() {
        const tasksJSON = localStorage.getItem('tasks');
        return tasksJSON ? JSON.parse(tasksJSON) : [];
    }

    // Save tasks to localStorage
    saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }

    // Add a new task
    addTask(task) {
        this.tasks.push(task);
        this.saveTasks();
    }

    // Edit an existing task
    editTask(taskId, updatedTask) {
        const taskIndex = this.tasks.findIndex(task => task.id === taskId);
        if (taskIndex > -1) {
            this.tasks[taskIndex] = { ...this.tasks[taskIndex], ...updatedTask };
            this.saveTasks();
        }
    }

    // Delete a task
    deleteTask(taskId) {
        this.tasks = this.tasks.filter(task => task.id !== taskId);
        this.saveTasks();
    }

    // Mark a task as complete
    toggleTaskCompletion(taskId) {
        const task = this.tasks.find(task => task.id === taskId);
        if (task) {
            task.completed = !task.completed;
            this.saveTasks();
        }
    }

    // Get all tasks
    getAllTasks() {
        return this.tasks;
    }

    // Clear all tasks (for testing purposes)
    clearTasks() {
        this.tasks = [];
        this.saveTasks();
    }
}

// Export an instance of TaskStore for use in other modules
const taskStore = new TaskStore();
export default taskStore;