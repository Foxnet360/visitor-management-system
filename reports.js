import ApiService from './api.js';
import { showMessage, formatDateTime } from './utils.js';
import { Table } from './ui.js';

class ReportsApp {
    constructor() {
        this.reportData = [];
        this.table = new Table('reportTable', ['visitor_id', 'name', 'email', 'check_in_time', 'check_out_time', 'purpose']);
        this.init();
    }

    init() {
        document.getElementById('reportForm').addEventListener('submit', this.generateReport.bind(this));
        document.getElementById('exportCsv').addEventListener('click', this.exportToCsv.bind(this));
    }

    async generateReport(e) {
        e.preventDefault();
        const startDate = document.getElementById('startDate').value;
        const endDate = document.getElementById('endDate').value;

        try {
            const data = await ApiService.generateReport({ start_date: startDate, end_date: endDate });
            this.reportData = data.report;
            this.renderReport(data);
            document.getElementById('resultsSection').classList.remove('hidden');
            showMessage('message', 'Report generated successfully.', 'success');
        } catch (error) {
            showMessage('message', error.message, 'error');
        }
    }

    renderReport(data) {
        this.table.clear();
        const fragment = document.createDocumentFragment();

        data.report.forEach(visit => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${visit.visitor_id}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${visit.name}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${visit.email}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${formatDateTime(visit.check_in_time)}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${formatDateTime(visit.check_out_time)}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${visit.purpose || ''}</td>
            `;
            fragment.appendChild(row);
        });

        const tbody = document.getElementById('reportTable');
        tbody.appendChild(fragment);
        document.getElementById('totalVisits').textContent = `Total Visits: ${data.total_visits}`;
    }

    exportToCsv() {
        if (this.reportData.length === 0) {
            showMessage('message', 'No data to export.', 'error');
            return;
        }

        const headers = ['Visitor ID', 'Name', 'Email', 'Check-in Time', 'Check-out Time', 'Purpose'];
        const csvContent = [
            headers.join(','),
            ...this.reportData.map(row => [
                row.visitor_id,
                `"${row.name}"`,
                `"${row.email}"`,
                `"${formatDateTime(row.check_in_time)}"`,
                `"${formatDateTime(row.check_out_time)}"`,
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
}

// Initialize the app
new ReportsApp();