const API_BASE = 'http://localhost:3000/api';
let visitors = [];

document.addEventListener('DOMContentLoaded', loadVisitors);

document.getElementById('search').addEventListener('input', filterVisitors);

document.getElementById('editForm').addEventListener('submit', updateVisitor);
document.getElementById('cancelEdit').addEventListener('click', () => document.getElementById('editModal').classList.add('hidden'));

document.getElementById('confirmDelete').addEventListener('click', deleteVisitor);
document.getElementById('cancelDelete').addEventListener('click', () => document.getElementById('deleteModal').classList.add('hidden'));

async function loadVisitors() {
    try {
        const response = await fetch(`${API_BASE}/visitors`);
        if (!response.ok) throw new Error('Failed to load visitors');
        visitors = await response.json();
        renderTable(visitors);
    } catch (error) {
        console.error(error);
        showMessage('Error loading visitors.', 'error');
    }
}

function renderTable(data) {
    const tbody = document.getElementById('visitorTable');
    tbody.innerHTML = '';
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
        tbody.appendChild(row);
    });

    // Add event listeners
    document.querySelectorAll('.edit-btn').forEach(btn => btn.addEventListener('click', openEditModal));
    document.querySelectorAll('.delete-btn').forEach(btn => btn.addEventListener('click', openDeleteModal));
}

function filterVisitors() {
    const query = document.getElementById('search').value.toLowerCase();
    const filtered = visitors.filter(v =>
        v.name.toLowerCase().includes(query) ||
        v.email.toLowerCase().includes(query) ||
        (v.company && v.company.toLowerCase().includes(query))
    );
    renderTable(filtered);
}

function openEditModal(e) {
    const id = e.target.dataset.id;
    const visitor = visitors.find(v => v.id == id);
    if (!visitor) return;

    document.getElementById('editId').value = visitor.id;
    document.getElementById('editName').value = visitor.name;
    document.getElementById('editEmail').value = visitor.email;
    document.getElementById('editPhone').value = visitor.phone || '';
    document.getElementById('editCompany').value = visitor.company || '';
    document.getElementById('editModal').classList.remove('hidden');
}

async function updateVisitor(e) {
    e.preventDefault();
    const id = document.getElementById('editId').value;
    const name = document.getElementById('editName').value;
    const email = document.getElementById('editEmail').value;
    const phone = document.getElementById('editPhone').value;
    const company = document.getElementById('editCompany').value;

    try {
        const response = await fetch(`${API_BASE}/visitors/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, phone, company })
        });
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to update visitor');
        }
        showMessage('Visitor updated successfully.', 'success');
        document.getElementById('editModal').classList.add('hidden');
        loadVisitors(); // Reload
    } catch (error) {
        console.error(error);
        showMessage(error.message, 'error');
    }
}

function openDeleteModal(e) {
    const id = e.target.dataset.id;
    document.getElementById('confirmDelete').dataset.id = id;
    document.getElementById('deleteModal').classList.remove('hidden');
}

async function deleteVisitor() {
    const id = document.getElementById('confirmDelete').dataset.id;
    try {
        const response = await fetch(`${API_BASE}/visitors/${id}`, { method: 'DELETE' });
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to delete visitor');
        }
        showMessage('Visitor deleted successfully.', 'success');
        document.getElementById('deleteModal').classList.add('hidden');
        loadVisitors(); // Reload
    } catch (error) {
        console.error(error);
        showMessage(error.message, 'error');
    }
}

function showMessage(text, type) {
    const msg = document.getElementById('message');
    msg.textContent = text;
    msg.className = `block p-4 rounded-md ${type === 'error' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`;
    setTimeout(() => msg.classList.add('hidden'), 5000);
}