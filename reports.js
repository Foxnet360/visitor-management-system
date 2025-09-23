const API_BASE = 'http://localhost:3000/api';

document.getElementById('reportForm').addEventListener('submit', generateReport);
document.getElementById('exportCsv').addEventListener('click', exportToCsv);

let reportData = [];

async function generateReport(e) {
    e.preventDefault();
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;

    try {
        const response = await fetch(`${API_BASE}/reports/visits`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ start_date: startDate, end_date: endDate })
        });
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to generate report');
        }
        const data = await response.json();
        reportData = data.report;
        renderReport(data);
        document.getElementById('resultsSection').classList.remove('hidden');
        showMessage('Report generated successfully.', 'success');
    } catch (error) {
        console.error(error);
        showMessage(error.message, 'error');
    }
}

function renderReport(data) {
    const tbody = document.getElementById('reportTable');
    tbody.innerHTML = '';
    data.report.forEach(visit => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${visit.visitor_id}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${visit.name}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${visit.email}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${new Date(visit.check_in_time).toLocaleString()}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${visit.check_out_time ? new Date(visit.check_out_time).toLocaleString() : 'N/A'}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${visit.purpose || ''}</td>
        `;
        tbody.appendChild(row);
    });
    document.getElementById('totalVisits').textContent = `Total Visits: ${data.total_visits}`;
}

function exportToCsv() {
    if (reportData.length === 0) {
        showMessage('No data to export.', 'error');
        return;
    }

    const headers = ['Visitor ID', 'Name', 'Email', 'Check-in Time', 'Check-out Time', 'Purpose'];
    const csvContent = [
        headers.join(','),
        ...reportData.map(row => [
            row.visitor_id,
            `"${row.name}"`,
            `"${row.email}"`,
            `"${new Date(row.check_in_time).toLocaleString()}"`,
            `"${row.check_out_time ? new Date(row.check_out_time).toLocaleString() : 'N/A'}"`,
            `"${row.purpose || ''}"`
        ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'visit_report.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function showMessage(text, type) {
    const msg = document.getElementById('message');
    msg.textContent = text;
    msg.className = `block p-4 rounded-md ${type === 'error' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`;
    setTimeout(() => msg.classList.add('hidden'), 5000);
}