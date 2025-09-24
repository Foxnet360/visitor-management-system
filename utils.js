export function parsePDF417(data) {
    // Assume format: "Name:John Doe;Email:john@example.com;Phone:1234567890;Company:ABC"
    const pairs = data.split(';');
    const result = {};
    pairs.forEach(pair => {
        const [key, value] = pair.split(':');
        if (key && value) {
            result[key.trim().toLowerCase()] = value.trim();
        }
    });
    return result.name && result.email ? result : null;
}

export function showMessage(elementId, text, type = 'info') {
    const msg = document.getElementById(elementId);
    if (!msg) return;

    msg.textContent = text;
    msg.className = `block p-4 rounded-md ${
        type === 'error' ? 'bg-red-100 text-red-700' :
        type === 'success' ? 'bg-green-100 text-green-700' :
        'bg-blue-100 text-blue-700'
    }`;
    msg.classList.remove('hidden');

    setTimeout(() => {
        msg.classList.add('hidden');
    }, 5000);
}

export function formatDateTime(dateString) {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleString();
}

export function createTableRow(data, columns) {
    const row = document.createElement('tr');
    columns.forEach(col => {
        const cell = document.createElement('td');
        cell.className = 'px-6 py-4 whitespace-nowrap text-sm text-gray-900';
        cell.textContent = data[col] || '';
        row.appendChild(cell);
    });
    return row;
}

export function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}