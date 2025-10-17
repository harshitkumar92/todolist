// This file defines the task card component that displays individual tasks, including their details and actions (edit, delete, complete).

class TaskCard {
    constructor(task, onEdit, onDelete, onToggleComplete) {
        this.task = task;
        this.onEdit = onEdit;
        this.onDelete = onDelete;
        this.onToggleComplete = onToggleComplete;
    }

    createCard() {
        const card = document.createElement('div');
        card.className = 'task-card';
        card.setAttribute('data-id', this.task.id);

        const title = document.createElement('h3');
        title.textContent = this.task.title;
        card.appendChild(title);

        const description = document.createElement('p');
        description.textContent = this.task.description;
        card.appendChild(description);

        const actions = document.createElement('div');
        actions.className = 'task-actions';

        const completeButton = document.createElement('button');
        completeButton.textContent = this.task.completed ? 'Undo' : 'Complete';
        completeButton.className = 'btn-complete';
        completeButton.onclick = () => {
            this.onToggleComplete(this.task.id);
            completeButton.textContent = this.task.completed ? 'Undo' : 'Complete';
        };
        actions.appendChild(completeButton);

        const editButton = document.createElement('button');
        editButton.textContent = 'Edit';
        editButton.className = 'btn-edit';
        editButton.onclick = () => this.onEdit(this.task.id);
        actions.appendChild(editButton);

        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.className = 'btn-delete';
        deleteButton.onclick = () => this.onDelete(this.task.id);
        actions.appendChild(deleteButton);

        card.appendChild(actions);

        return card;
    }
}

// Export the TaskCard class for use in other modules
export default TaskCard;