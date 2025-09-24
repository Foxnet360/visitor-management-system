import ApiService from './api.js';
import { showMessage, debounce } from './utils.js';
import { Modal, Table } from './ui.js';

class ManageApp {
    constructor() {
        this.visitors = [];
        this.table = new Table('visitorTable', ['id', 'name', 'email', 'phone', 'company']);
        this.editModal = new Modal('editModal');
        this.deleteModal = new Modal('deleteModal');
        this.init();
    }

    init() {
        document.addEventListener('DOMContentLoaded', () => this.loadVisitors());
        document.getElementById('search').addEventListener('input', debounce(this.filterVisitors.bind(this), 300));
        document.getElementById('editForm').addEventListener('submit', this.updateVisitor.bind(this));
        document.getElementById('cancelEdit').addEventListener('click', () => this.editModal.close());
        document.getElementById('confirmDelete').addEventListener('click', this.deleteVisitor.bind(this));
        document.getElementById('cancelDelete').addEventListener('click', () => this.deleteModal.close());

        // Event delegation for table buttons
        document.getElementById('visitorTable').addEventListener('click', this.handleTableClick.bind(this));
    }

    async loadVisitors() {
        try {
            this.visitors = await ApiService.getVisitors();
            this.renderTable(this.visitors);
        } catch (error) {
            showMessage('message', 'Error loading visitors.', 'error');
        }
    }

    renderTable(data) {
        this.table.clear();
        const fragment = document.createDocumentFragment();

        data.forEach(visitor => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${visitor.id}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${visitor.name}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${visitor.email}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${visitor.phone || ''}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${visitor.company || ''}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <button class="text-blue-600 hover:text-blue-900 edit-btn" data-id="${visitor.id}">Edit</button>
                    <button class="ml-4 text-red-600 hover:text-red-900 delete-btn" data-id="${visitor.id}">Delete</button>
                </td>
            `;
            fragment.appendChild(row);
        });

        const tbody = document.getElementById('visitorTable');
        tbody.appendChild(fragment);
    }

    filterVisitors() {
        const query = document.getElementById('search').value.toLowerCase();
        const filtered = this.visitors.filter(v =>
            v.name.toLowerCase().includes(query) ||
            v.email.toLowerCase().includes(query) ||
            (v.company && v.company.toLowerCase().includes(query))
        );
        this.renderTable(filtered);
    }

    handleTableClick(e) {
        if (e.target.classList.contains('edit-btn')) {
            this.openEditModal(e);
        } else if (e.target.classList.contains('delete-btn')) {
            this.openDeleteModal(e);
        }
    }

    openEditModal(e) {
        const id = e.target.dataset.id;
        const visitor = this.visitors.find(v => v.id == id);
        if (!visitor) return;

        document.getElementById('editId').value = visitor.id;
        document.getElementById('editName').value = visitor.name;
        document.getElementById('editEmail').value = visitor.email;
        document.getElementById('editPhone').value = visitor.phone || '';
        document.getElementById('editCompany').value = visitor.company || '';
        this.editModal.open();
    }

    async updateVisitor(e) {
        e.preventDefault();
        const id = document.getElementById('editId').value;
        const data = {
            name: document.getElementById('editName').value,
            email: document.getElementById('editEmail').value,
            phone: document.getElementById('editPhone').value,
            company: document.getElementById('editCompany').value
        };

        try {
            await ApiService.updateVisitor(id, data);
            showMessage('message', 'Visitor updated successfully.', 'success');
            this.editModal.close();
            this.loadVisitors();
        } catch (error) {
            showMessage('message', error.message, 'error');
        }
    }

    openDeleteModal(e) {
        const id = e.target.dataset.id;
        document.getElementById('confirmDelete').dataset.id = id;
        this.deleteModal.open();
    }

    async deleteVisitor() {
        const id = document.getElementById('confirmDelete').dataset.id;
        try {
            await ApiService.deleteVisitor(id);
            showMessage('message', 'Visitor deleted successfully.', 'success');
            this.deleteModal.close();
            this.loadVisitors();
        } catch (error) {
            showMessage('message', error.message, 'error');
        }
    }
}

// Initialize the app
new ManageApp();