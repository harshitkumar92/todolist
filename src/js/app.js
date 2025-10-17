// Main JavaScript file for the To-Do List application
// This file initializes the application, sets up event listeners, and manages overall functionality

// Importing necessary modules
import { TaskStore } from './store.js';
import { UI } from './ui.js';
import { DragDrop } from './dragdrop.js';
import { Shortcuts } from './shortcuts.js';
import { Notifications } from '../components/notifications.js';

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    const taskStore = new TaskStore();
    const ui = new UI(taskStore);
    const dragDrop = new DragDrop(ui);
    const shortcuts = new Shortcuts(ui);
    const notifications = new Notifications();

    // Load existing tasks from storage
    ui.loadTasks();

    // Set up event listeners
    document.getElementById('add-task-btn').addEventListener('click', () => {
        const taskInput = document.getElementById('task-input');
        if (taskInput.value.trim()) {
            taskStore.addTask(taskInput.value.trim());
            ui.renderTask(taskInput.value.trim());
            taskInput.value = '';
            notifications.show('Task added successfully!', 'success');
        } else {
            notifications.show('Please enter a task!', 'error');
        }
    });

    document.getElementById('theme-toggle').addEventListener('click', () => {
        ui.toggleTheme();
    });

    // Handle task completion, editing, and deletion through event delegation
    document.getElementById('task-list').addEventListener('click', (event) => {
        const target = event.target;
        const taskId = target.closest('.task-card')?.dataset.id;

        if (target.classList.contains('complete-btn')) {
            taskStore.toggleTaskCompletion(taskId);
            ui.updateTaskStatus(taskId);
        } else if (target.classList.contains('edit-btn')) {
            ui.openEditModal(taskId);
        } else if (target.classList.contains('delete-btn')) {
            taskStore.deleteTask(taskId);
            ui.removeTask(taskId);
            notifications.show('Task deleted successfully!', 'success');
        }
    });

    // Initialize drag-and-drop functionality
    dragDrop.init();
});