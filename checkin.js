import ApiService from './api.js';
import { parsePDF417, showMessage } from './utils.js';

class CheckInApp {
    constructor() {
        this.init();
    }

    init() {
        document.getElementById('parseBtn').addEventListener('click', this.handleParse.bind(this));
        document.getElementById('checkinForm').addEventListener('submit', this.handleCheckIn.bind(this));
    }

    async handleParse() {
        const scannedData = document.getElementById('scanner').value.trim();
        if (!scannedData) {
            showMessage('message', 'Please enter scanned data.', 'error');
            return;
        }

        const parsedData = parsePDF417(scannedData);
        if (!parsedData) {
            showMessage('message', 'Invalid PDF417 data format.', 'error');
            return;
        }

        try {
            const visitors = await ApiService.getVisitors();
            const existingVisitor = visitors.find(v => v.email === parsedData.email);

            this.populateForm(existingVisitor, parsedData);
            document.getElementById('visitorForm').classList.remove('hidden');
            showMessage('message', 'Data parsed successfully.', 'success');
        } catch (error) {
            showMessage('message', 'Error fetching visitors.', 'error');
        }
    }

    populateForm(existingVisitor, parsedData) {
        const form = document.getElementById('checkinForm');
        const newFields = document.getElementById('newVisitorFields');
        const title = document.getElementById('formTitle');

        if (existingVisitor) {
            title.textContent = 'Returning Visitor';
            newFields.classList.add('hidden');
            this.fillFormFields(existingVisitor);
            form.dataset.visitorId = existingVisitor.id;
        } else {
            title.textContent = 'New Visitor';
            newFields.classList.remove('hidden');
            this.fillFormFields(parsedData);
            form.dataset.visitorId = '';
        }

        document.getElementById('purpose').value = '';
    }

    fillFormFields(data) {
        document.getElementById('name').value = data.name || '';
        document.getElementById('email').value = data.email || '';
        document.getElementById('phone').value = data.phone || '';
        document.getElementById('company').value = data.company || '';
    }

    async handleCheckIn(e) {
        e.preventDefault();

        const form = e.target;
        const visitorId = form.dataset.visitorId;
        const formData = this.getFormData();

        try {
            let finalVisitorId = visitorId;

            if (!visitorId) {
                const visitorData = {
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phone,
                    company: formData.company
                };
                const newVisitor = await ApiService.createVisitor(visitorData);
                finalVisitorId = newVisitor.id;
            }

            await ApiService.checkIn({
                visitor_id: finalVisitorId,
                purpose: formData.purpose
            });

            showMessage('message', 'Check-in successful!', 'success');
            form.reset();
            document.getElementById('visitorForm').classList.add('hidden');
        } catch (error) {
            showMessage('message', error.message, 'error');
        }
    }

    getFormData() {
        return {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            company: document.getElementById('company').value,
            purpose: document.getElementById('purpose').value
        };
    }
}

// Initialize the app
new CheckInApp();