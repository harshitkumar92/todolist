// This file manages the user interface elements, including rendering tasks, handling user interactions, and updating the DOM.

class UI {
    constructor() {
        this.taskInput = document.querySelector('#task-input');
        this.taskList = document.querySelector('#task-list');
        this.themeToggle = document.querySelector('#theme-toggle');
        this.taskCount = document.querySelector('#task-count');
        this.init();
    }

    init() {
        this.themeToggle.addEventListener('click', this.toggleTheme.bind(this));
        this.renderTasks();
    }

    renderTasks(tasks = []) {
        this.taskList.innerHTML = '';
        tasks.forEach(task => {
            const taskCard = this.createTaskCard(task);
            this.taskList.appendChild(taskCard);
        });
        this.updateTaskCount(tasks.length);
    }

    createTaskCard(task) {
        const card = document.createElement('div');
        card.className = 'task-card';
        card.innerHTML = `
            <input type="checkbox" id="task-${task.id}" ${task.completed ? 'checked' : ''}>
            <label for="task-${task.id}">${task.title}</label>
            <button class="edit-btn" data-id="${task.id}">Edit</button>
            <button class="delete-btn" data-id="${task.id}">Delete</button>
        `;
        card.querySelector('input').addEventListener('change', () => this.toggleTaskCompletion(task.id));
        card.querySelector('.edit-btn').addEventListener('click', () => this.editTask(task.id));
        card.querySelector('.delete-btn').addEventListener('click', () => this.deleteTask(task.id));
        return card;
    }

    toggleTaskCompletion(taskId) {
        // Logic to toggle task completion
    }

    editTask(taskId) {
        // Logic to edit task
    }

    deleteTask(taskId) {
        // Logic to delete task
    }

    updateTaskCount(count) {
        this.taskCount.textContent = `${count} tasks remaining`;
    }

    toggleTheme() {
        document.body.classList.toggle('dark-theme');
        this.themeToggle.textContent = document.body.classList.contains('dark-theme') ? 'Light Mode' : 'Dark Mode';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new UI();
});