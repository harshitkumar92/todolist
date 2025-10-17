// This file implements drag-and-drop functionality for reordering tasks within the list.

class DragDrop {
    constructor(taskListElement) {
        this.taskListElement = taskListElement;
        this.draggedTask = null;
        this.init();
    }

    init() {
        this.taskListElement.addEventListener('dragstart', this.handleDragStart.bind(this));
        this.taskListElement.addEventListener('dragover', this.handleDragOver.bind(this));
        this.taskListElement.addEventListener('drop', this.handleDrop.bind(this));
        this.taskListElement.addEventListener('dragend', this.handleDragEnd.bind(this));
    }

    handleDragStart(event) {
        this.draggedTask = event.target;
        event.target.classList.add('dragging');
    }

    handleDragOver(event) {
        event.preventDefault();
        const afterElement = this.getDragAfterElement(event.clientY);
        const draggingElement = document.querySelector('.dragging');
        if (afterElement == null) {
            this.taskListElement.appendChild(draggingElement);
        } else {
            this.taskListElement.insertBefore(draggingElement, afterElement);
        }
    }

    handleDrop(event) {
        event.preventDefault();
        this.draggedTask.classList.remove('dragging');
        this.draggedTask = null;
    }

    handleDragEnd(event) {
        event.target.classList.remove('dragging');
    }

    getDragAfterElement(y) {
        const draggableElements = [...this.taskListElement.querySelectorAll('.task-card:not(.dragging)')];

        return draggableElements.reduce((closest, child) => {
            const box = child.getBoundingClientRect();
            const offset = y - box.top - box.height / 2;
            if (offset < 0 && offset > closest.offset) {
                return { offset: offset, element: child };
            } else {
                return closest;
            }
        }, { offset: Number.NEGATIVE_INFINITY }).element;
    }
}

// Usage example (to be included in app.js):
// const taskListElement = document.querySelector('.task-list');
// new DragDrop(taskListElement);