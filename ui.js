export class Modal {
    constructor(modalId) {
        this.modal = document.getElementById(modalId);
        this.isOpen = false;
    }

    open() {
        this.modal.classList.remove('hidden');
        this.isOpen = true;
    }

    close() {
        this.modal.classList.add('hidden');
        this.isOpen = false;
    }

    toggle() {
        this.isOpen ? this.close() : this.open();
    }
}

export class Table {
    constructor(tableId, columns) {
        this.table = document.getElementById(tableId);
        this.columns = columns;
        this.data = [];
    }

    render(data) {
        this.data = data;
        const tbody = this.table.querySelector('tbody') || this.table;
        tbody.innerHTML = '';

        const fragment = document.createDocumentFragment();
        data.forEach(item => {
            const row = document.createElement('tr');
            this.columns.forEach(col => {
                const cell = document.createElement('td');
                cell.className = 'px-6 py-4 whitespace-nowrap text-sm text-gray-900';
                cell.textContent = item[col] || '';
                row.appendChild(cell);
            });
            fragment.appendChild(row);
        });

        tbody.appendChild(fragment);
    }

    addRow(data) {
        const row = document.createElement('tr');
        this.columns.forEach(col => {
            const cell = document.createElement('td');
            cell.className = 'px-6 py-4 whitespace-nowrap text-sm text-gray-900';
            cell.textContent = data[col] || '';
            row.appendChild(cell);
        });
        const tbody = this.table.querySelector('tbody') || this.table;
        tbody.appendChild(row);
        this.data.push(data);
    }

    clear() {
        const tbody = this.table.querySelector('tbody') || this.table;
        tbody.innerHTML = '';
        this.data = [];
    }
}

export class FormHandler {
    constructor(formId, onSubmit) {
        this.form = document.getElementById(formId);
        this.onSubmit = onSubmit;
        this.form.addEventListener('submit', this.handleSubmit.bind(this));
    }

    handleSubmit(e) {
        e.preventDefault();
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData);
        this.onSubmit(data);
    }

    reset() {
        this.form.reset();
    }

    getData() {
        const formData = new FormData(this.form);
        return Object.fromEntries(formData);
    }
}