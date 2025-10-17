// This file defines the modal component used for editing tasks, including opening, closing, and submitting changes.

class Modal {
    constructor() {
        this.modal = document.createElement('div');
        this.modal.classList.add('modal');
        this.modal.innerHTML = `
            <div class="modal-content">
                <span class="close-button">&times;</span>
                <h2>Edit Task</h2>
                <input type="text" id="task-input" placeholder="Task name" />
                <label for="due-date">Due Date:</label>
                <input type="date" id="due-date" />
                <div class="modal-actions">
                    <button id="save-button">Save</button>
                    <button id="cancel-button">Cancel</button>
                </div>
            </div>
        `;
        document.body.appendChild(this.modal);
        this.closeButton = this.modal.querySelector('.close-button');
        this.saveButton = this.modal.querySelector('#save-button');
        this.cancelButton = this.modal.querySelector('#cancel-button');
        this.taskInput = this.modal.querySelector('#task-input');
        this.dueDateInput = this.modal.querySelector('#due-date');

        this.closeButton.addEventListener('click', () => this.close());
        this.cancelButton.addEventListener('click', () => this.close());
        this.saveButton.addEventListener('click', () => this.save());
    }

    open(task) {
        this.task = task;
        this.taskInput.value = task.name;
        this.dueDateInput.value = task.dueDate || '';
        this.modal.classList.add('open');
    }

    close() {
        this.modal.classList.remove('open');
        this.taskInput.value = '';
        this.dueDateInput.value = '';
    }

    save() {
        const updatedTask = {
            ...this.task,
            name: this.taskInput.value,
            dueDate: this.dueDateInput.value,
        };
        // Trigger an event or callback to update the task in the main app
        document.dispatchEvent(new CustomEvent('taskUpdated', { detail: updatedTask }));
        this.close();
    }
}

// Export the Modal class for use in other modules
export default Modal;