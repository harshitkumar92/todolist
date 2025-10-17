// This file manages the display and functionality of subtasks, allowing users to create and manage nested tasks.

class Subtask {
    constructor(id, title, completed = false) {
        this.id = id;
        this.title = title;
        this.completed = completed;
    }
}

class SubtaskManager {
    constructor() {
        this.subtasks = [];
    }

    addSubtask(title) {
        const newSubtask = new Subtask(this.generateId(), title);
        this.subtasks.push(newSubtask);
        this.renderSubtasks();
    }

    deleteSubtask(id) {
        this.subtasks = this.subtasks.filter(subtask => subtask.id !== id);
        this.renderSubtasks();
    }

    toggleSubtaskCompletion(id) {
        const subtask = this.subtasks.find(subtask => subtask.id === id);
        if (subtask) {
            subtask.completed = !subtask.completed;
            this.renderSubtasks();
        }
    }

    generateId() {
        return '_' + Math.random().toString(36).substr(2, 9);
    }

    renderSubtasks() {
        const subtaskContainer = document.getElementById('subtask-container');
        subtaskContainer.innerHTML = '';

        this.subtasks.forEach(subtask => {
            const subtaskElement = document.createElement('div');
            subtaskElement.className = 'subtask';
            subtaskElement.innerHTML = `
                <input type="checkbox" id="${subtask.id}" ${subtask.completed ? 'checked' : ''} />
                <label for="${subtask.id}">${subtask.title}</label>
                <button class="delete-subtask" data-id="${subtask.id}">Delete</button>
            `;
            subtaskContainer.appendChild(subtaskElement);
        });

        this.addEventListeners();
    }

    addEventListeners() {
        const deleteButtons = document.querySelectorAll('.delete-subtask');
        deleteButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                this.deleteSubtask(id);
            });
        });

        const checkboxes = document.querySelectorAll('input[type="checkbox"]');
        checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                const id = e.target.id;
                this.toggleSubtaskCompletion(id);
            });
        });
    }
}

const subtaskManager = new SubtaskManager();

// Example usage
// subtaskManager.addSubtask('Learn JavaScript');
// subtaskManager.addSubtask('Build a To-Do List App');